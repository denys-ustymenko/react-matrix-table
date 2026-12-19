import { createContext } from 'react';

import type { Matrix, MatrixDispatch } from '@/context/MatrixContext/types.ts';

export const MatrixStateContext = createContext<Matrix | null | undefined>(
	null
);

export const MatrixDispatchContext = createContext<MatrixDispatch | null>(null);
