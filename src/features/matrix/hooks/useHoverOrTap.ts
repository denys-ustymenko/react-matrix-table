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

		const handlePointerUp = ({ target }: PointerEvent) => {
			if (!isOutside(target)) return;
			if (shouldKeepPinned?.(target)) return;
			setPinnedBy(null);
		};

		const handlePointerOver = ({ target, pointerType }: PointerEvent) => {
			if (pointerType !== 'mouse' || !releaseOnHoverSelector) return;
			if (isOutside(target) && target.closest(releaseOnHoverSelector))
				setPinnedBy((prev) => (prev === 'mouse' ? prev : null));
		};

		const handleKeyDown = ({ key }: KeyboardEvent) => {
			if (key !== 'Escape') return;

			if (ref.current?.contains(document.activeElement)) {
				ref.current.querySelector<HTMLElement>('[data-pin-toggle]')?.focus();
			}

			setPinnedBy(null);
		};

		const handleFocusIn = ({ target }: FocusEvent) => {
			if (isOutside(target) && !shouldKeepPinned?.(target)) setPinnedBy(null);
		};

		document.addEventListener('pointerup', handlePointerUp);
		document.addEventListener('pointerover', handlePointerOver);
		document.addEventListener('keydown', handleKeyDown);
		document.addEventListener('focusin', handleFocusIn);
		return () => {
			document.removeEventListener('pointerup', handlePointerUp);
			document.removeEventListener('pointerover', handlePointerOver);
			document.removeEventListener('keydown', handleKeyDown);
			document.removeEventListener('focusin', handleFocusIn);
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
				if (
					button &&
					!button.isSameNode(currentTarget) &&
					!button.hasAttribute('data-pin-toggle')
				) {
					return;
				}

				const source = pointerType.current === 'mouse' ? 'mouse' : 'other';
				setPinnedBy((prev) => (prev ? null : source));
				pointerType.current = null;
			},
		},
	};
};
