import { type ReactNode, useState } from 'react';

import {
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/context/HighlightContext/context.ts';
import type { NearestHighlight } from '@/context/HighlightContext/types.ts';

export const HighlightContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [nearestHighlight, setNearestHighlight] =
		useState<NearestHighlight | null>(null);

	return (
		<NearestHighlightStateContext value={nearestHighlight}>
			<NearestHighlightDispatchContext value={setNearestHighlight}>
				{children}
			</NearestHighlightDispatchContext>
		</NearestHighlightStateContext>
	);
};
