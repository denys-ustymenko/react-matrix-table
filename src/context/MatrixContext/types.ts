import type { Dispatch, SetStateAction } from 'react';

export interface Cell {
	id: string;
	amount: number;
}
export type Matrix = Cell[][];

export interface MatrixDispatch {
	setMatrix: Dispatch<SetStateAction<Matrix | null>>;
	generateMatrix: (rows: number, columns: number) => void;
}
