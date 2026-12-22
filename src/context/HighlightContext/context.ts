import { createContext } from 'react';

import type {
	NearestHighlight,
	NearestHighlightDispatch,
} from '@/context/HighlightContext/types.ts';

export const NearestHighlightStateContext = createContext<
	NearestHighlight | null | undefined
>(undefined);

export const NearestHighlightDispatchContext =
	createContext<NearestHighlightDispatch | null>(null);
