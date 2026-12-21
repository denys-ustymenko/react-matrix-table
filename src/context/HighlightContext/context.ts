import { createContext } from 'react';

import type {
	HighlightBuckets,
	HighlightBucketsDispatch,
	NearestHighlight,
	NearestHighlightDispatch,
} from '@/context/HighlightContext/types.ts';

export const NearestHighlightStateContext = createContext<
	NearestHighlight | null | undefined
>(undefined);

export const NearestHighlightDispatchContext =
	createContext<NearestHighlightDispatch | null>(null);

export const HighlightBucketsStateContext = createContext<
	HighlightBuckets | null | undefined
>(undefined);

export const HighlightBucketsDispatchContext =
	createContext<HighlightBucketsDispatch | null>(null);
