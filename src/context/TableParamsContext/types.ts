import type { Dispatch, SetStateAction } from 'react';

export interface TableParams {
	rows: number;
	columns: number;
	nearest_cells: number;
}

export type TableParamsDispatch = Dispatch<SetStateAction<TableParams | null>>;
