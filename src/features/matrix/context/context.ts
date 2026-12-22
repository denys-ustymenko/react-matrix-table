import { createContext } from 'react';

import type {
	MatrixDispatch,
	MatrixState,
	NearestHighlight,
	NearestHighlightDispatch,
} from '@/features/matrix/types.ts';

export const MatrixStateContext = createContext<MatrixState | undefined>(
	undefined
);

export const MatrixDispatchContext = createContext<MatrixDispatch | undefined>(
	undefined
);

export const MatrixInitContext = createContext<boolean | undefined>(undefined);

export const NearestHighlightStateContext = createContext<
	NearestHighlight | undefined
>(undefined);

export const NearestHighlightDispatchContext = createContext<
	NearestHighlightDispatch | undefined
>(undefined);
