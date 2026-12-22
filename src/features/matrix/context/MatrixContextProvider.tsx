import { type ReactNode, useReducer, useState } from 'react';

import {
	MatrixDispatchContext,
	MatrixInitContext,
	MatrixStateContext,
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/features/matrix/context/context.ts';
import { matrixReducer } from '@/features/matrix/context/reducer.ts';
import type { NearestHighlight } from '@/features/matrix/types.ts';

export const MatrixContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [matrix, dispatch] = useReducer(matrixReducer, null);
	const [nearestHighlight, setNearestHighlight] =
		useState<NearestHighlight>(null);

	return (
		<MatrixInitContext value={matrix !== null}>
			<MatrixStateContext value={matrix}>
				<MatrixDispatchContext value={dispatch}>
					<NearestHighlightStateContext value={nearestHighlight}>
						<NearestHighlightDispatchContext value={setNearestHighlight}>
							{children}
						</NearestHighlightDispatchContext>
					</NearestHighlightStateContext>
				</MatrixDispatchContext>
			</MatrixStateContext>
		</MatrixInitContext>
	);
};
