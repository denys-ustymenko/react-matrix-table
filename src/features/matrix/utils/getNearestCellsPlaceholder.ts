import { getMaxAllowedValue } from '@/features/matrix/utils/getMaxAllowedValue.ts';

const getMaxNearestCells = (
	rows?: number | null,
	columns?: number | null
): number | null => {
	if (!rows || !columns) return null;
	return getMaxAllowedValue(rows, columns);
};

export const getNearestCellsPlaceholder = (
	disabled: boolean,
	rows?: number | null,
	columns?: number | null
): string => {
	const max = getMaxNearestCells(rows, columns);
	if (disabled || !max) return 'Fill valid rows and columns first';
	if (max === 1) return 'Must be 1';
	return `1–${max}, integer`;
};
