import { type ReactNode, useState } from 'react';

import {
	MatrixDispatchContext,
	MatrixStateContext,
} from '@/context/MatrixContext/context.ts';
import type { Matrix, MatrixRow } from '@/context/MatrixContext/types.ts';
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

	return (
		<MatrixStateContext value={matrix}>
			<MatrixDispatchContext value={{ setMatrix, generateMatrix }}>
				{children}
			</MatrixDispatchContext>
		</MatrixStateContext>
	);
};
