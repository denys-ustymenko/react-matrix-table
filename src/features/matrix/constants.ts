import type { FormValues } from '@/features/matrix/types.ts';

export const DEFAULT_CONFIG = {
	minTotalCells: 2,
	maxDimension: 100,

	minAmount: 100,
	maxAmount: 999,
} as const;

export const MAX_DIFF = DEFAULT_CONFIG.maxAmount - DEFAULT_CONFIG.minAmount;

export const DEFAULT_FORM_VALUES: FormValues = {
	rows: null,
	columns: null,
	nearestCells: null,
};
