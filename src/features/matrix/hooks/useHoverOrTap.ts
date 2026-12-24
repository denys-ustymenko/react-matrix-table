import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

interface TriggerProps<T extends HTMLElement> {
	ref: RefObject<T | null>;
	onPointerEnter: (e: ReactPointerEvent<T>) => void;
	onPointerLeave: (e: ReactPointerEvent<T>) => void;
	onPointerDown: (e: ReactPointerEvent<T>) => void;
	onClick: () => void;
}

export interface UseHoverOrTapResult<T extends HTMLElement> {
	isActive: boolean;
	isPinned: boolean;
	triggerProps: TriggerProps<T>;
}

export const useHoverOrTap = <
	T extends HTMLElement,
>(): UseHoverOrTapResult<T> => {
	const ref = useRef<T>(null);
	const pointerType = useRef<'mouse' | 'pen' | 'touch' | null>(null);
	const [isHovered, setIsHovered] = useState(false);
	const [pinnedBy, setPinnedBy] = useState<'mouse' | 'other' | null>(null);
	const isPinned = pinnedBy !== null;

	useEffect(() => {
		if (!isPinned) return;

		const unpinOutside = ({ target }: PointerEvent) => {
			if (target instanceof Node && !ref.current?.contains(target))
				setPinnedBy(null);
		};

		document.addEventListener('pointerup', unpinOutside);
		return () => document.removeEventListener('pointerup', unpinOutside);
	}, [isPinned]);

	return {
		isActive: isHovered || isPinned,
		isPinned,
		triggerProps: {
			ref,
			onPointerEnter: (e: ReactPointerEvent) => {
				if (e.pointerType !== 'mouse') return;
				setPinnedBy((prev) => (prev === 'mouse' ? prev : null));
				setIsHovered(true);
			},
			onPointerLeave: (e: ReactPointerEvent) => {
				if (e.pointerType === 'mouse') setIsHovered(false);
			},
			onPointerDown: (e: ReactPointerEvent) => {
				pointerType.current = e.pointerType;
			},
			onClick: () => {
				const source = pointerType.current === 'mouse' ? 'mouse' : 'other';
				setPinnedBy((prev) => (prev ? null : source));
				pointerType.current = null;
			},
		},
	};
};
