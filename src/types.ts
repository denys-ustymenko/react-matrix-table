export type Cell = {
	id: string;
	amount: number;
	rowId: string;
};

export type MatrixRow = {
	id: string;
	cells: Cell[];
	maxRowValue: number;
};

export type Matrix = MatrixRow[];

export type UpdateCellValueType = 'increment' | 'decrement';
