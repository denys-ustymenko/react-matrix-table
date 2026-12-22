import { useContext } from 'react';

import {
	MatrixDispatchContext,
	MatrixInitContext,
	MatrixStateContext,
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/features/matrix/context/context.ts';

export const useMatrix = () => {
	const context = useContext(MatrixStateContext);
	if (context === undefined)
		throw new Error('useMatrix must be used within MatrixContextProvider');
	return context;
};

export const useMatrixDispatch = () => {
	const dispatch = useContext(MatrixDispatchContext);
	if (dispatch === undefined)
		throw new Error(
			'useMatrixDispatch must be used within MatrixContextProvider'
		);
	return dispatch;
};

export const useIsMatrixInitialized = () => {
	const context = useContext(MatrixInitContext);
	if (context === undefined)
		throw new Error(
			'useIsMatrixInitialized must be used within MatrixContextProvider'
		);
	return context;
};

export const useNearestHighlight = () => {
	const context = useContext(NearestHighlightStateContext);
	if (context === undefined)
		throw new Error(
			'useNearestHighlight must be used within MatrixContextProvider'
		);
	return context;
};

export const useNearestHighlightDispatch = () => {
	const dispatch = useContext(NearestHighlightDispatchContext);
	if (dispatch === undefined)
		throw new Error(
			'useNearestHighlightDispatch must be used within MatrixContextProvider'
		);
	return dispatch;
};
