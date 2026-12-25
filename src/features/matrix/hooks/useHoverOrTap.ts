import type {
	MouseEvent as ReactMouseEvent,
	PointerEvent as ReactPointerEvent,
	RefObject,
} from 'react';
import { useEffect, useRef, useState } from 'react';

interface TriggerProps<T extends HTMLElement> {
	ref: RefObject<T | null>;
	onPointerEnter: (e: ReactPointerEvent<T>) => void;
	onPointerLeave: (e: ReactPointerEvent<T>) => void;
	onPointerDown: (e: ReactPointerEvent<T>) => void;
	onClick: (e: ReactMouseEvent<T>) => void;
}

export interface UseHoverOrTapResult<T extends HTMLElement> {
	isHovered: boolean;
	isActive: boolean;
	isPinned: boolean;
	triggerProps: TriggerProps<T>;
}

interface Options {
	shouldKeepPinned?: (target: Element) => boolean;
	releaseOnHoverSelector?: string;
}

export const useHoverOrTap = <T extends HTMLElement>({
	shouldKeepPinned,
	releaseOnHoverSelector,
}: Options = {}): UseHoverOrTapResult<T> => {
	const ref = useRef<T>(null);
	const pointerType = useRef<'mouse' | 'pen' | 'touch' | null>(null);
	const [isHovered, setIsHovered] = useState(false);
	const [pinnedBy, setPinnedBy] = useState<'mouse' | 'other' | null>(null);
	const isPinned = pinnedBy !== null;

	useEffect(() => {
		if (!isPinned) return;

		const isOutside = (target: EventTarget | null): target is Element =>
			target instanceof Element && !ref.current?.contains(target);

		const handleUp = ({ target }: PointerEvent) => {
			if (!isOutside(target)) return;
			if (shouldKeepPinned?.(target)) return;
			setPinnedBy(null);
		};

		const handleOver = ({ target, pointerType }: PointerEvent) => {
			if (pointerType !== 'mouse' || !releaseOnHoverSelector) return;
			if (isOutside(target) && target.closest(releaseOnHoverSelector))
				setPinnedBy((prev) => (prev === 'mouse' ? prev : null));
		};

		document.addEventListener('pointerup', handleUp);
		document.addEventListener('pointerover', handleOver);
		return () => {
			document.removeEventListener('pointerup', handleUp);
			document.removeEventListener('pointerover', handleOver);
		};
	}, [isPinned, shouldKeepPinned, releaseOnHoverSelector]);

	return {
		isHovered,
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
			onClick: ({ target, currentTarget }) => {
				const button =
					target instanceof Element ? target.closest('button') : null;
				if (button && !button.isSameNode(currentTarget)) return;

				const source = pointerType.current === 'mouse' ? 'mouse' : 'other';
				setPinnedBy((prev) => (prev ? null : source));
				pointerType.current = null;
			},
		},
	};
};
