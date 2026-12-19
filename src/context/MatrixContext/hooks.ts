import { useContext } from 'react';

import {
	MatrixDispatchContext,
	MatrixStateContext,
} from '@/context/MatrixContext/context.ts';

export const useMatrix = () => {
	const context = useContext(MatrixStateContext);
	if (context === undefined)
		throw new Error('useMatrix must be used within MatrixContextProvider');
	return context;
};

export const useMatrixDispatch = () => {
	const dispatch = useContext(MatrixDispatchContext);
	if (!dispatch)
		throw new Error(
			'useMatrixDispatch must be used within MatrixContextProvider'
		);
	return dispatch;
};
