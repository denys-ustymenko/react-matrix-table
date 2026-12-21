import type { Dispatch, SetStateAction } from 'react';

import type { Matrix } from '@/context/MatrixContext/types.ts';

export type NearestHighlight = number;

export type NearestHighlightDispatch = Dispatch<
	SetStateAction<NearestHighlight | null>
>;

export type HighlightBuckets = Record<number, Set<string>>;

export interface HighlightBucketsDispatch {
	setHighlightBuckets: Dispatch<SetStateAction<HighlightBuckets | null>>;

	fillBuckets: (matrix: Matrix) => void;
}
