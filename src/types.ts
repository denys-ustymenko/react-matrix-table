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

export type UpdateCellValueType = 'increment' | 'decrement';
