import type { Dispatch, SetStateAction } from 'react';

export interface Cell {
	id: string;
	amount: number;
}
export interface MatrixRow {
	id: string;
	cells: Cell[];
}
export type Matrix = MatrixRow[];

export interface MatrixDispatch {
	setMatrix: Dispatch<SetStateAction<Matrix | null>>;
	generateMatrix: (rows: number, columns: number) => void;
}
