import type { RegisterOptions } from 'react-hook-form';

import type { FormValues } from '@/components/InitializationForm/types.ts';
import { DEFAULT_CONFIG } from '@/constants.ts';

// Table dimension

export const getDimensionOptions = (name: string, onChange: () => void) => ({
	valueAsNumber: true,
	required: `${name} is required`,
	min: { value: 1, message: 'Minimum value is 1' },
	max: {
		value: DEFAULT_CONFIG.maxDimension,
		message: `Maximum value is ${DEFAULT_CONFIG.maxDimension}`,
	},
	validate: (value: number | null, { rows, columns }: FormValues) => {
		if (!Number.isInteger(value)) return 'Must be an integer';
		if (!rows || !columns) return true;

		return (
			rows * columns >= DEFAULT_CONFIG.minTotalCells ||
			`Rows × Columns must be at least ${DEFAULT_CONFIG.minTotalCells}`
		);
	},

	onChange,
});

// Nearest highlighted cells

const getMaxAllowedValue = (rows: number, columns: number) =>
	rows * columns - 1;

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
) => {
	const max = getMaxNearestCells(rows, columns);
	if (disabled || !max) return 'Fill valid rows and columns first';
	if (max === 1) return 'Must be 1';
	return `1–${max}, integer`;
};

export const getNearestCellsOptions = (): RegisterOptions<
	FormValues,
	'nearestCells'
> => ({
	valueAsNumber: true,
	required: 'Nearest Cells is required',
	min: { value: 1, message: 'Minimum value is 1' },
	validate: (value, { rows, columns }) => {
		if (!Number.isInteger(value)) return 'Must be an integer';
		if (!rows || !columns) return true;

		const maxValue = getMaxAllowedValue(rows, columns);
		if (!value) return true;
		return value <= maxValue || `Maximum value is ${maxValue}`;
	},
});
