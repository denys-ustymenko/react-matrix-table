import { type ReactNode, useState } from 'react';

import { DEFAULT_CONFIG } from '@/constants.ts';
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
import type { Cell, Matrix, UpdateCellValueType } from '@/types.ts';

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

	const moveCellInBuckets = (type: UpdateCellValueType, cell: Cell) => {
		if (!highlightBuckets) return;

		const delta = type === 'increment' ? 1 : type === 'decrement' ? -1 : null;
		if (delta === null) {
			throw new Error('Unknown update type');
		}

		const nextAmount = cell.amount + delta;

		if (
			nextAmount <= DEFAULT_CONFIG.minAmount ||
			nextAmount >= DEFAULT_CONFIG.maxAmount
		) {
			return;
		}

		setHighlightBuckets((prev) => {
			if (!prev) return prev;

			const next: HighlightBuckets = { ...prev };
			const prevBucket = prev[cell.amount];

			if (prevBucket) {
				const updatedPrev = new Set(prevBucket);
				updatedPrev.delete(cell.id);

				if (updatedPrev.size === 0) {
					delete next[cell.amount];
				} else {
					next[cell.amount] = updatedPrev;
				}
			}

			const nextBucket = new Set(next[nextAmount] ?? prev[nextAmount]);
			nextBucket.add(cell.id);
			next[nextAmount] = nextBucket;

			return next;
		});
	};

	return (
		<NearestHighlightStateContext value={nearestHighlight}>
			<NearestHighlightDispatchContext value={setNearestHighlight}>
				<HighlightBucketsStateContext value={highlightBuckets}>
					<HighlightBucketsDispatchContext
						value={{ setHighlightBuckets, fillBuckets, moveCellInBuckets }}>
						{children}
					</HighlightBucketsDispatchContext>
				</HighlightBucketsStateContext>
			</NearestHighlightDispatchContext>
		</NearestHighlightStateContext>
	);
};
