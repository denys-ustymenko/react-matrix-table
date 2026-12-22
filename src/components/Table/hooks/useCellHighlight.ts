import { useCallback, useEffect, useRef } from 'react';

import cellStyles from '@/components/Table/components/TableRow/components/TableCell.module.css';
import { DEFAULT_CONFIG } from '@/constants.ts';
import { useNearestHighlight } from '@/context/HighlightContext/hooks.ts';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';
import type { Matrix } from '@/context/MatrixContext/types.ts';

interface CellPosition {
	row: number;
	col: number;
}

const INSTANT_HIGHLIGHT_THRESHOLD = 1000;
const MAX_DIFF = DEFAULT_CONFIG.maxAmount - DEFAULT_CONFIG.minAmount;
// A typed array containing 900 numbers, where the index = diff and the value = the number of cells with that difference
const diffCounts = new Int32Array(MAX_DIFF + 1);

export const useCellHighlight = () => {
	const matrix = useMatrix();
	const nearestCount = useNearestHighlight();

	const tbodyRef = useRef<HTMLTableSectionElement | null>(null);
	const highlightedElsRef = useRef<HTMLTableCellElement[]>([]);
	const hoveredPosRef = useRef<CellPosition | null>(null);

	const isInstantHighlight = Boolean(
		nearestCount && nearestCount > INSTANT_HIGHLIGHT_THRESHOLD
	);

	const clearHighlight = useCallback(() => {
		if (highlightedElsRef.current.length === 0) return;

		for (const el of highlightedElsRef.current) {
			el.classList.remove(cellStyles.cell_highlighted);
		}

		highlightedElsRef.current = [];
	}, []);

	const applyHighlight = useCallback(
		(targetRow: number, targetCol: number) => {
			const tbody = tbodyRef.current;
			if (!tbody || !matrix || !nearestCount) {
				clearHighlight();
				return;
			}

			const cols = matrix[0].cells.length;
			const indices = findNearestCells(
				matrix,
				targetRow,
				targetCol,
				nearestCount
			);

			// packed index -> td element
			const nextEls: HTMLTableCellElement[] = [];
			for (const packed of indices) {
				// The first td of the row is label cell, not amount (need + 1)
				const el = tbody.rows[(packed / cols) | 0]?.cells[(packed % cols) + 1];
				if (el) nextEls.push(el);
			}

			// Touch the DOM only for cells whose state changed
			const prevEls = highlightedElsRef.current;
			const prevSet = new Set(prevEls);
			const nextSet = new Set(nextEls);

			for (const el of prevEls) {
				if (!nextSet.has(el)) {
					el.classList.remove(cellStyles.cell_highlighted);
				}
			}
			for (const el of nextEls) {
				if (!prevSet.has(el)) {
					el.classList.add(cellStyles.cell_highlighted);
				}
			}

			highlightedElsRef.current = nextEls;
		},
		[clearHighlight, matrix, nearestCount]
	);

	useEffect(() => {
		if (!matrix) {
			hoveredPosRef.current = null;
			highlightedElsRef.current = [];
			return;
		}

		const pos = hoveredPosRef.current;
		if (!pos) return;

		if (pos.row >= matrix.length || pos.col >= matrix[0].cells.length) {
			hoveredPosRef.current = null;
			clearHighlight();
			return;
		}

		applyHighlight(pos.row, pos.col);
	}, [matrix, applyHighlight, clearHighlight]);

	const handleHighlightCell = useCallback(
		(row: number, col: number) => {
			const prev = hoveredPosRef.current;
			if (prev?.row === row && prev.col === col) return;
			hoveredPosRef.current = { row, col };
			applyHighlight(row, col);
		},
		[applyHighlight]
	);

	const handleClearHighlight = useCallback(() => {
		if (hoveredPosRef.current === null) return;
		hoveredPosRef.current = null;
		clearHighlight();
	}, [clearHighlight]);

	return {
		tbodyRef,
		isInstantHighlight,
		handleHighlightCell,
		handleClearHighlight,
	};
};

function findNearestCells(
	matrix: Matrix,
	targetRow: number,
	targetCol: number,
	nearestCount: number
): number[] {
	const rows = matrix.length;
	const cols = matrix[0].cells.length;
	const targetAmount = matrix[targetRow].cells[targetCol].amount;

	// === 1 ===

	// The array is created once outside the hook, so when the hook is called a second time, it contains the counters from the first call. They must be cleared.
	diffCounts.fill(0);
	// How many cells are there at each diff distance, but not which ones
	for (let r = 0; r < rows; r++) {
		const { cells } = matrix[r];
		for (let c = 0; c < cols; c++) {
			if (r === targetRow && c === targetCol) continue;
			diffCounts[Math.abs(cells[c].amount - targetAmount)]++;
		}
	}

	// === 2 ===

	let total = 0;
	// X is limited when created, but rows can be deleted; cells count decreases, while X remains the same. And it may be necessary to highlight all cells
	let boundaryDiff = -1;
	let remaining = 0;

	for (let diff = 0; diff <= MAX_DIFF; diff++) {
		const count = diffCounts[diff];

		if (total + count >= nearestCount) {
			boundaryDiff = diff;
			remaining = nearestCount - total;
			break;
		}

		total += count;
	}

	// === 3 ===

	// const nextEls: HTMLTableCellElement[] = [];
	const result: number[] = [];
	const boundary: number[] = [];

	for (let r = 0; r < rows; r++) {
		const { cells } = matrix[r];

		for (let c = 0; c < cols; c++) {
			if (r === targetRow && c === targetCol) continue;

			const diff = Math.abs(cells[c].amount - targetAmount);

			if (boundaryDiff === -1 || diff < boundaryDiff) {
				result.push(r * cols + c);
			} else if (diff === boundaryDiff) {
				/* Boundary cells are stored as a single number instead of a { row, col } object, so no objects are allocated inside the hot loop.
				 * Packing (row-major order, as in a flat array):  packed = row * colsCount + col
				 *
				 * cols = 3:  (0,0)=0  (0,1)=1  (0,2)=2
				 *            (1,0)=3  (1,1)=4  (1,2)=5
				 *            (2,0)=6  (2,1)=7  (2,2)=8
				 *
				 * Unpacking:
				 *  row = (packed / cols) | 0   // integer part of the division
				 *  col = packed % cols         // remainder
				 *
				 * Example: 7 -> 7 / 3 = 2.33 -> row 2, 7 % 3 = 1 -> col 1, i.e. (2, 1)
				 * */
				boundary.push(r * cols + c);
			}
		}
	}

	// === 4 ===

	if (boundary.length > remaining) {
		boundary.sort((a, b) => {
			const rA = (a / cols) | 0;
			const cA = a % cols;
			const rB = (b / cols) | 0;
			const cB = b % cols;

			const distA = Math.max(
				Math.abs(rA - targetRow),
				Math.abs(cA - targetCol)
			);
			const distB = Math.max(
				Math.abs(rB - targetRow),
				Math.abs(cB - targetCol)
			);

			/* Order of boundary cells, from nearest to farthest:
			 * 1. Smaller Chebyshev distance first: max(|dRow|, |dCol|), so a full square around the target is equally 'close' (straight lines and diagonals).
			 * 2. On equal distance, the smaller row index first.
			 * 3. On equal row, the smaller col index first.
			 * */
			if (distA !== distB) return distA - distB;
			if (rA !== rB) return rA - rB;
			return cA - cB;
		});
	}

	for (let i = 0; i < remaining; i++) {
		result.push(boundary[i]);
	}

	return result;
}
