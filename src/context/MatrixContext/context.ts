import { createContext } from 'react';

import type { MatrixDispatch } from '@/context/MatrixContext/types.ts';
import type { Matrix } from '@/types.ts';

export const MatrixStateContext = createContext<Matrix | null | undefined>(
	null
);

export const MatrixDispatchContext = createContext<MatrixDispatch | null>(null);
