import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import type {
	Matrix,
	MatrixAction,
	MatrixRow,
	MatrixState,
} from '@/features/matrix/types.ts';
import { generateMatrixRow } from '@/features/matrix/utils/generateMatrixRow.ts';

export const matrixReducer = (
	state: MatrixState,
	action: MatrixAction
): MatrixState => {
	switch (action.type) {
		case 'generate': {
			const { rows, columns } = action.payload;
			const newMatrix: Matrix = [];

			for (let r = 0; r < rows; r++) {
				const row: MatrixRow = generateMatrixRow(columns);
				newMatrix.push(row);
			}

			return newMatrix;
		}

		case 'addRow': {
			if (!state) return state;
			if (state.length >= DEFAULT_CONFIG.maxDimension) return state;

			const columns = state[0].cells.length;
			const newRow: MatrixRow = generateMatrixRow(columns);

			return [...state, newRow];
		}

		case 'deleteRow': {
			if (!state) return state;

			const next = state.filter((r) => r.id !== action.payload.id);
			// Protection against new array from .find()
			if (next.length === state.length) return state;

			return next.length === 0 ? null : next;
		}

		case 'updateCellValue': {
			if (!state) return state;

			const { updateType, cell } = action.payload;
			const delta =
				updateType === 'increment' ? 1 : updateType === 'decrement' ? -1 : null;
			if (delta === null) {
				throw new Error('Unknown update type');
			}

			const rowIndex = state.findIndex((r) => r.id === cell.rowId);
			if (rowIndex === -1) return state;
			const targetRow = state[rowIndex];

			const cellIndex = targetRow.cells.findIndex((c) => c.id === cell.id);
			if (cellIndex === -1) return state;
			const targetCell = targetRow.cells[cellIndex];

			const nextValue = targetCell.value + delta;

			if (
				nextValue > DEFAULT_CONFIG.maxCellValue ||
				nextValue < DEFAULT_CONFIG.minCellValue
			) {
				return state;
			}

			const cells = targetRow.cells.map((c, i) =>
				i === cellIndex ? { ...c, value: nextValue } : c
			);

			let maxRowValue = targetRow.maxRowValue;
			if (updateType === 'increment') {
				maxRowValue = Math.max(maxRowValue, nextValue);
			} else if (targetCell.value === targetRow.maxRowValue) {
				maxRowValue = cells.reduce((max, c) => Math.max(max, c.value), 0);
			}

			return state.map((row, i) =>
				i === rowIndex
					? {
							...row,
							cells,
							maxRowValue,
							rowSum: row.rowSum + delta,
						}
					: row
			);
		}

		case 'reset':
			return null;
	}
};
