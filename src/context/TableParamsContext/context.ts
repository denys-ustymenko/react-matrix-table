import { createContext } from 'react';

import type {
	TableParams,
	TableParamsDispatch,
} from '@/context/TableParamsContext/types.ts';

export const TableParamsStateContext = createContext<
	TableParams | null | undefined
>(undefined);

export const TableParamsDispatchContext =
	createContext<TableParamsDispatch | null>(null);
