import type { Dispatch, SetStateAction } from 'react';

export interface Cell {
	id: string;
	amount: number;
	rowId: string;
}
export interface MatrixRow {
	id: string;
	cells: Cell[];
	maxRowValue: number;
}
export type Matrix = MatrixRow[];

export interface MatrixDispatch {
	setMatrix: Dispatch<SetStateAction<Matrix | null>>;
	generateMatrix: (rows: number, columns: number) => Matrix;
}
