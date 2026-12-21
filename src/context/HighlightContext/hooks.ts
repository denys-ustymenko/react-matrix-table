import { useContext } from 'react';

import {
	HighlightBucketsDispatchContext,
	HighlightBucketsStateContext,
	NearestHighlightDispatchContext,
	NearestHighlightStateContext,
} from '@/context/HighlightContext/context.ts';

// Nearest highlight cells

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

// Buckets

export const useHighlightBucketsState = () => {
	const context = useContext(HighlightBucketsStateContext);
	if (context === undefined)
		throw new Error(
			'useHighlightBucketsState must be used within HighlightContextProvider'
		);
	return context;
};

export const useHighlightBucketsDispatch = () => {
	const dispatch = useContext(HighlightBucketsDispatchContext);
	if (!dispatch)
		throw new Error(
			'useHighlightBucketsDispatch must be used within HighlightContextProvider'
		);
	return dispatch;
};
