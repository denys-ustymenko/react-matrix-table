import { useContext } from 'react';

import {
	TableInitDispatchContext,
	TableInitStateContext,
} from '@/context/TableInitContext/context.ts';

export const useTableInitState = () => {
	const context = useContext(TableInitStateContext);
	if (context === undefined)
		throw new Error(
			'useTableInitState must be used within TableInitContextProvider'
		);
	return context;
};

export const useTableInitDispatch = () => {
	const dispatch = useContext(TableInitDispatchContext);
	if (!dispatch)
		throw new Error(
			'useTableInitDispatch must be used within TableInitContextProvider'
		);
	return dispatch;
};
