import type { FormValues } from '@/features/matrix/types.ts';

export const DEFAULT_CONFIG = {
	minTotalCells: 2,
	maxDimension: 100,

	minCellValue: 100,
	maxCellValue: 999,
} as const;

export const MAX_DIFF =
	DEFAULT_CONFIG.maxCellValue - DEFAULT_CONFIG.minCellValue;

export const DEFAULT_FORM_VALUES: FormValues = {
	rows: null,
	columns: null,
	nearestCells: null,
};
