import { useCallback, useEffect, useRef } from 'react';

import cellStyles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import {
	useMatrix,
	useNearestHighlight,
} from '@/features/matrix/context/hooks.ts';
import { findNearestCells } from '@/features/matrix/utils/findNearestCells.ts';

interface CellPosition {
	row: number;
	col: number;
}

const INSTANT_HIGHLIGHT_THRESHOLD = 1000;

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
			el.classList.remove(cellStyles['cell--highlighted']);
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
					el.classList.remove(cellStyles['cell--highlighted']);
				}
			}
			for (const el of nextEls) {
				if (!prevSet.has(el)) {
					el.classList.add(cellStyles['cell--highlighted']);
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
