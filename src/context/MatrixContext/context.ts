import { createContext } from 'react';

import type {
	MatrixDispatch,
	MatrixState,
} from '@/context/MatrixContext/types.ts';

export const MatrixStateContext = createContext<MatrixState | undefined>(
	undefined
);

export const MatrixDispatchContext = createContext<MatrixDispatch | undefined>(
	undefined
);

export const MatrixInitContext = createContext<boolean | undefined>(undefined);
