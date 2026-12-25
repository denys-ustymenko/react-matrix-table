import type { Dispatch, SetStateAction } from 'react';

export interface Cell {
	id: string;
	value: number;
	rowId: string;
}

export interface MatrixRow {
	id: string;
	cells: Cell[];
	maxRowValue: number;
	rowSum: number;
}

export type Matrix = MatrixRow[];

export type UpdateCellValueType = 'increment' | 'decrement';

export type MatrixAction =
	| {
			type: 'generate';
			payload: { rows: number; columns: number };
	  }
	| {
			type: 'addRow';
	  }
	| {
			type: 'deleteRow';
			payload: { id: string };
	  }
	| {
			type: 'updateCellValue';
			payload: { updateType: UpdateCellValueType; cell: Cell };
	  }
	| {
			type: 'reset';
	  };

export type MatrixState = Matrix | null;
export type MatrixDispatch = Dispatch<MatrixAction>;

export type NearestHighlight = number | null;
export type NearestHighlightDispatch = Dispatch<
	SetStateAction<NearestHighlight>
>;

export interface FormValues {
	rows: number | null;
	columns: number | null;
	nearestCells: number | null;
}
