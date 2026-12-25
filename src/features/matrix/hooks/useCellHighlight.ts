import { useCallback, useEffect, useRef } from 'react';

import cellStyles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import {
	useMatrix,
	useNearestHighlight,
} from '@/features/matrix/context/hooks.ts';
import { findNearestCells } from '@/features/matrix/utils/findNearestCells.ts';

type HighlightSource = 'hover' | 'pin';

export type CellHighlightHandler = (
	source: HighlightSource,
	row: number,
	col: number
) => void;

interface CellPosition {
	row: number;
	col: number;
}

export const useCellHighlight = () => {
	const matrix = useMatrix();
	const nearestCount = useNearestHighlight();

	const tbodyRef = useRef<HTMLTableSectionElement | null>(null);
	const highlightedElsRef = useRef<HTMLTableCellElement[]>([]);
	const sourceElRef = useRef<HTMLTableCellElement | null>(null);
	const positionsRef = useRef<Record<HighlightSource, CellPosition | null>>({
		hover: null,
		pin: null,
	});

	const markSource = useCallback((el: HTMLTableCellElement | null) => {
		sourceElRef.current?.classList.remove(cellStyles['cell--source']);
		el?.classList.add(cellStyles['cell--source']);
		sourceElRef.current = el;
	}, []);

	const clearHighlight = useCallback(() => {
		markSource(null);
		for (const el of highlightedElsRef.current) {
			el.classList.remove(cellStyles['cell--highlighted']);
		}
		highlightedElsRef.current = [];
	}, [markSource]);

	const applyHighlight = useCallback(
		({ row, col }: CellPosition) => {
			const tbody = tbodyRef.current;
			if (!tbody || !matrix || !nearestCount) {
				clearHighlight();
				return;
			}

			// The first td of the row is label cell, need + 1
			markSource(tbody.rows[row]?.cells[col + 1] ?? null);

			const cols = matrix[0].cells.length;
			const indices = findNearestCells(matrix, row, col, nearestCount);

			// packed index -> td element
			const nextEls: HTMLTableCellElement[] = [];

			for (const packed of indices) {
				// The first td of the row is label cell, need + 1
				const el = tbody.rows[(packed / cols) | 0]?.cells[(packed % cols) + 1];
				if (el) nextEls.push(el);
			}

			// Touch the DOM only for cells whose state changed
			const prevSet = new Set(highlightedElsRef.current);
			const nextSet = new Set(nextEls);

			for (const el of prevSet) {
				if (!nextSet.has(el)) {
					el.classList.remove(cellStyles['cell--highlighted']);
				}
			}
			for (const el of nextSet) {
				if (!prevSet.has(el)) {
					el.classList.add(cellStyles['cell--highlighted']);
				}
			}

			highlightedElsRef.current = nextEls;
		},
		[clearHighlight, markSource, matrix, nearestCount]
	);

	const refresh = useCallback(() => {
		const { hover, pin } = positionsRef.current;
		const pos = hover ?? pin;

		if (pos && matrix?.[pos.row]?.cells[pos.col]) {
			applyHighlight(pos);
		} else {
			clearHighlight();
		}
	}, [matrix, applyHighlight, clearHighlight]);

	// Stable handlers
	const refreshRef = useRef(refresh);

	useEffect(() => {
		refreshRef.current = refresh;
		refresh();
	}, [refresh]);

	const handleHighlightCell = useCallback<CellHighlightHandler>(
		(source, row, col) => {
			positionsRef.current[source] = { row, col };
			refreshRef.current();
		},
		[]
	);

	const handleReleaseCell = useCallback<CellHighlightHandler>(
		(source, row, col) => {
			const pos = positionsRef.current[source];
			if (pos?.row !== row || pos.col !== col) return;

			positionsRef.current[source] = null;
			refreshRef.current();
		},
		[]
	);

	return {
		tbodyRef,
		handleHighlightCell,
		handleReleaseCell,
	};
};
