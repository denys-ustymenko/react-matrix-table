import type { Dispatch, SetStateAction } from 'react';

import type { Cell, Matrix, UpdateCellValueType } from '@/types.ts';

export type NearestHighlight = number;

export type HighlightBuckets = Record<number, Set<string>>;

export type NearestHighlightDispatch = Dispatch<
	SetStateAction<NearestHighlight | null>
>;

export interface HighlightBucketsDispatch {
	setHighlightBuckets: Dispatch<SetStateAction<HighlightBuckets | null>>;
	fillBuckets: (matrix: Matrix) => void;
	moveCellInBuckets: (type: UpdateCellValueType, cell: Cell) => void;
}
