import type { Dispatch, SetStateAction } from 'react';

export interface TableParams {
	nearest_cells: number;
}

export type TableParamsDispatch = Dispatch<SetStateAction<TableParams | null>>;
