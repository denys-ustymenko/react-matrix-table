import type { Dispatch, SetStateAction } from 'react';

export type NearestHighlight = number;

export type NearestHighlightDispatch = Dispatch<
	SetStateAction<NearestHighlight | null>
>;
