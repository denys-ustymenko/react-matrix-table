import { type ReactNode, useCallback, useState } from 'react';

import {
	MatrixDispatchContext,
	MatrixStateContext,
} from '@/context/MatrixContext/context.ts';
import type { Cell, Matrix } from '@/context/MatrixContext/types.ts';
import { getRandomThreeDigitNumber } from '@/utils/getRandomThreeDigitNumber.ts';

export const MatrixContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [matrix, setMatrix] = useState<Matrix | null>(null);

	const generateMatrix = useCallback((rows: number, columns: number) => {
		const newMatrix: Matrix = [];

		for (let r = 0; r < rows; r++) {
			const row: Cell[] = [];

			for (let c = 0; c < columns; c++) {
				row.push({
					id: crypto.randomUUID(),
					amount: getRandomThreeDigitNumber(),
				});
			}

			newMatrix.push(row);
		}

		setMatrix(newMatrix);
	}, []);

	return (
		<MatrixStateContext value={matrix}>
			<MatrixDispatchContext value={{ setMatrix, generateMatrix }}>
				{children}
			</MatrixDispatchContext>
		</MatrixStateContext>
	);
};
