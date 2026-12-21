import cellStyles from '@/components/Table/components/TableRow/components/TableCell.module.css';
import { DEFAULT_CONFIG } from '@/constants.ts';
import {
	useHighlightBucketsState,
	useNearestHighlight,
} from '@/context/HighlightContext/hooks.ts';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';
import type { Cell } from '@/types.ts';
import { useCallback, useEffect, useMemo, useRef } from 'react';

interface CellPosition {
	row: number;
	col: number;
}

const EMPTY_SET = new Set<string>();

export const useCellHighlight = () => {
	const matrix = useMatrix();
	const buckets = useHighlightBucketsState();
	const nearestCount = useNearestHighlight();

	const tbodyRef = useRef<HTMLTableSectionElement | null>(null);
	const cellElementsRef = useRef<Map<string, HTMLTableCellElement>>(new Map());
	const highlightedElsRef = useRef<HTMLTableCellElement[]>([]);
	const hoveredCellIdRef = useRef<string | null>(null);

	const rowIdsKey = useMemo(
		() => matrix?.map((row) => row.id).join(',') ?? '',
		[matrix]
	);

	const cellPositions = useMemo(() => {
		const map = new Map<string, CellPosition>();
		if (!matrix) return map;

		for (let row = 0; row < matrix.length; row++) {
			const { cells } = matrix[row];
			for (let col = 0; col < cells.length; col++) {
				map.set(cells[col].id, { row, col });
			}
		}

		return map;
	}, [matrix]);

	const compareEdgeValues = useCallback(
		(aId: string, bId: string, targetPos: CellPosition): number => {
			const a = cellPositions.get(aId);
			const b = cellPositions.get(bId);

			if (!a && !b) return 0;
			if (!a) return 1;
			if (!b) return -1;

			const distA = Math.max(
				Math.abs(a.row - targetPos.row),
				Math.abs(a.col - targetPos.col)
			);
			const distB = Math.max(
				Math.abs(b.row - targetPos.row),
				Math.abs(b.col - targetPos.col)
			);

			if (distA !== distB) return distA - distB;
			if (a.row !== b.row) return a.row - b.row;
			return a.col - b.col;
		},
		[cellPositions]
	);

	const findNearestIds = useCallback(
		(target: Cell): Set<string> => {
			if (!buckets || !nearestCount) return EMPTY_SET;

			const targetPos = cellPositions.get(target.id);
			if (!targetPos) return EMPTY_SET;

			const result = new Set<string>();
			const maxDiff = Math.max(
				target.amount - DEFAULT_CONFIG.minAmount,
				DEFAULT_CONFIG.maxAmount - target.amount
			);

			for (
				let diff = 0;
				diff <= maxDiff && result.size < nearestCount;
				diff++
			) {
				const arr: string[] = [];

				if (diff === 0) {
					for (const id of buckets[target.amount] ?? []) {
						if (id !== target.id) arr.push(id);
					}
				} else {
					for (const id of buckets[target.amount - diff] ?? []) arr.push(id);
					for (const id of buckets[target.amount + diff] ?? []) arr.push(id);
				}

				const remaining = nearestCount - result.size;
				if (arr.length <= remaining) {
					for (const id of arr) result.add(id);
				} else {
					arr.sort((aId, bId) => compareEdgeValues(aId, bId, targetPos));
					for (let i = 0; i < remaining; i++) result.add(arr[i]);
				}
			}

			return result;
		},
		[buckets, cellPositions, compareEdgeValues]
	);

	const clearHighlight = useCallback(() => {
		if (highlightedElsRef.current.length === 0) return;
		for (const el of highlightedElsRef.current) {
			el.classList.remove(cellStyles.cell_highlighted);
		}
		highlightedElsRef.current = [];
	}, []);

	const applyHighlight = useCallback(
		(cellId: string | null) => {
			clearHighlight();
			if (!cellId || !matrix) return;

			const pos = cellPositions.get(cellId);
			if (!pos) return;

			const target = matrix[pos.row]?.cells[pos.col];
			if (!target) return;

			const nearestIds = findNearestIds(target);
			const nextEls: HTMLTableCellElement[] = [];

			for (const id of nearestIds) {
				const el = cellElementsRef.current.get(id);
				if (!el) continue;
				el.classList.add(cellStyles.cell_highlighted);
				nextEls.push(el);
			}

			highlightedElsRef.current = nextEls;
		},
		[clearHighlight, matrix, nearestCount, cellPositions, findNearestIds]
	);

	useEffect(() => {
		const map = new Map<string, HTMLTableCellElement>();
		const tbody = tbodyRef.current;

		if (tbody && rowIdsKey) {
			const cells =
				tbody.querySelectorAll<HTMLTableCellElement>('td[data-cell-id]');
			for (const cell of cells) {
				const id = cell.dataset.cellId;
				if (id) map.set(id, cell);
			}
		} else {
			hoveredCellIdRef.current = null;
			highlightedElsRef.current = [];
		}

		cellElementsRef.current = map;
	}, [rowIdsKey]);

	useEffect(() => {
		if (hoveredCellIdRef.current) {
			applyHighlight(hoveredCellIdRef.current);
		}
	}, [applyHighlight, rowIdsKey]);

	const handleHighlightCell = useCallback(
		(cellId: string | null) => {
			if (hoveredCellIdRef.current === cellId) return;
			hoveredCellIdRef.current = cellId;
			applyHighlight(cellId);
		},
		[applyHighlight]
	);

	const handleClearHighlight = useCallback(() => {
		if (hoveredCellIdRef.current === null) return;
		hoveredCellIdRef.current = null;
		clearHighlight();
	}, [clearHighlight]);

	return { tbodyRef, handleHighlightCell, handleClearHighlight };
};
