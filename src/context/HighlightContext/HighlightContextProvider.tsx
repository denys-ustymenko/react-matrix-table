import { type ReactNode, useState } from 'react';

import {
	HighlightBucketsDispatchContext,
	HighlightBucketsStateContext,
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/context/HighlightContext/context.ts';
import type {
	HighlightBuckets,
	NearestHighlight,
} from '@/context/HighlightContext/types.ts';
import type { Matrix } from '@/context/MatrixContext/types.ts';

export const HighlightContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [nearestHighlight, setNearestHighlight] =
		useState<NearestHighlight | null>(null);

	const [highlightBuckets, setHighlightBuckets] =
		useState<HighlightBuckets | null>(null);

	const fillBuckets = (matrix: Matrix) => {
		const buckets: HighlightBuckets = {};

		for (const row of matrix) {
			for (const { id, amount } of row.cells) {
				(buckets[amount] ??= new Set()).add(id);
			}
		}

		setHighlightBuckets(buckets);
	};

	return (
		<NearestHighlightStateContext value={nearestHighlight}>
			<NearestHighlightDispatchContext value={setNearestHighlight}>
				<HighlightBucketsStateContext value={highlightBuckets}>
					<HighlightBucketsDispatchContext
						value={{ setHighlightBuckets, fillBuckets }}>
						{children}
					</HighlightBucketsDispatchContext>
				</HighlightBucketsStateContext>
			</NearestHighlightDispatchContext>
		</NearestHighlightStateContext>
	);
};
