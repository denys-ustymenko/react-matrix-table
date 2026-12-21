import type { Dispatch, SetStateAction } from 'react';

import type { Cell, Matrix, UpdateCellValueType } from '@/types.ts';

export interface MatrixDispatch {
	setMatrix: Dispatch<SetStateAction<Matrix | null>>;
	generateMatrix: (rows: number, columns: number) => Matrix;
	updateCellValue: (type: UpdateCellValueType, cell: Cell) => void;
}
