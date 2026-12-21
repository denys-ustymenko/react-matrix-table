import { createContext } from 'react';

import type {
	TableInitDispatch,
	TableInitState,
} from '@/context/TableInitContext/types.ts';

export const TableInitStateContext = createContext<TableInitState | undefined>(
	undefined
);

export const TableInitDispatchContext = createContext<TableInitDispatch | null>(
	null
);
