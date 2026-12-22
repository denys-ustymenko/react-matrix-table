import { type ReactNode, useReducer } from 'react';

import {
	MatrixDispatchContext,
	MatrixInitContext,
	MatrixStateContext,
} from '@/context/MatrixContext/context.ts';
import { matrixReducer } from '@/context/MatrixContext/reducer.ts';

export const MatrixContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [matrix, dispatch] = useReducer(matrixReducer, null);

	return (
		<MatrixInitContext value={matrix !== null}>
			<MatrixStateContext value={matrix}>
				<MatrixDispatchContext value={dispatch}>
					{children}
				</MatrixDispatchContext>
			</MatrixStateContext>
		</MatrixInitContext>
	);
};
