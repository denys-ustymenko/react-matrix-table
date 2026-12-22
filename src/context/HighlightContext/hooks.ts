import { useContext } from 'react';

import {
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/context/HighlightContext/context.ts';

export const useNearestHighlight = () => {
	const context = useContext(NearestHighlightStateContext);
	if (context === undefined)
		throw new Error(
			'useNearestHighlight must be used within HighlightContextProvider'
		);
	return context;
};

export const useNearestHighlightDispatch = () => {
	const dispatch = useContext(NearestHighlightDispatchContext);
	if (!dispatch)
		throw new Error(
			'useNearestHighlightDispatch must be used within HighlightContextProvider'
		);
	return dispatch;
};
