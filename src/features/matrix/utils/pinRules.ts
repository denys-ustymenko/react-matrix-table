export const keepSumPin = (target: Element) =>
	target.closest('[data-cell], [data-sum]') !== null;

export const keepCellPin = (target: Element) =>
	target.closest('table') !== null &&
	(target.closest('button:not([data-pin-toggle])') !== null ||
		target.closest('[data-cell]') === null);
