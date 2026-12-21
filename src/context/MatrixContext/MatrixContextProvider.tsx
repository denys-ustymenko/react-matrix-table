import { type ReactNode, useState } from 'react';

import { DEFAULT_CONFIG } from '@/constants.ts';
import {
	MatrixDispatchContext,
	MatrixStateContext,
} from '@/context/MatrixContext/context.ts';
import type { Cell, Matrix, MatrixRow, UpdateCellValueType } from '@/types.ts';
import { generateMatrixRow } from '@/utils/generateMatrixRow.ts';

export const MatrixContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [matrix, setMatrix] = useState<Matrix | null>(null);

	const generateMatrix = (rows: number, columns: number): Matrix => {
		const newMatrix: Matrix = [];

		for (let r = 0; r < rows; r++) {
			const row: MatrixRow = generateMatrixRow(columns);
			newMatrix.push(row);
		}

		setMatrix(newMatrix);

		return newMatrix;
	};

	const updateCellValue = (type: UpdateCellValueType, cell: Cell) => {
		if (!matrix) return;

		const targetRow = matrix.find((r) => r.id === cell.rowId);
		if (!targetRow) return;
		const targetCell = targetRow.cells.find((c) => c.id === cell.id);
		if (!targetCell) return;

		if (
			(type === 'increment' && targetCell.amount >= DEFAULT_CONFIG.maxAmount) ||
			(type === 'decrement' && targetCell.amount <= DEFAULT_CONFIG.minAmount)
		) {
			return;
		}

		const delta = type === 'increment' ? 1 : type === 'decrement' ? -1 : null;
		if (delta === null) {
			throw new Error('Unknown update type');
		}

		const nextAmount = targetCell.amount + delta;

		setMatrix((prev) => {
			if (!prev) return prev;

			return prev.map((row) => {
				if (row.id !== cell.rowId) return row;

				return {
					...row,
					cells: row.cells.map((c) =>
						c.id === cell.id ? { ...c, amount: nextAmount } : c
					),
				};
			});
		});
	};

	return (
		<MatrixStateContext value={matrix}>
			<MatrixDispatchContext
				value={{ setMatrix, generateMatrix, updateCellValue }}>
				{children}
			</MatrixDispatchContext>
		</MatrixStateContext>
	);
};
