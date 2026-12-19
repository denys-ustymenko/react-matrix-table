import { useContext } from 'react';

import {
	TableParamsDispatchContext,
	TableParamsStateContext,
} from '@/context/TableParamsContext/context.ts';

export const useTableParams = () => {
	const context = useContext(TableParamsStateContext);
	if (context === undefined)
		throw new Error(
			'useTableParams must be used within TableParamsContextProvider'
		);
	return context;
};

export const useSetTableParams = () => {
	const dispatch = useContext(TableParamsDispatchContext);
	if (!dispatch)
		throw new Error(
			'useSetTableParams must be used within TableParamsContextProvider'
		);
	return dispatch;
};
