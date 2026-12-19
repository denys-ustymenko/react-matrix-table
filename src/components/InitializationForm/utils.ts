import type { RegisterOptions } from 'react-hook-form';

import type { FormValues } from '@/components/InitializationForm/types.ts';
import { DEFAULT_CONFIG } from '@/constants.ts';

const getMaxAllovedValue = (rows: number, columns: number) =>
	rows * columns - 1;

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

export const getMaxNearestCells = (
	rows?: number | null,
	columns?: number | null
): number | null => {
	if (!rows || !columns) return null;
	return getMaxAllovedValue(rows, columns);
};

export const getNearestCellsPlaceholder = (
	max: number | null,
	disabled: boolean
) => {
	if (disabled || !max) return 'Fill valid rows and columns first';
	if (max === 1) return 'Must be 1';
	return `1–${max}, integer`;
};

export const getNearestCellsOptions = (): RegisterOptions<
	FormValues,
	'nearest_cells'
> => ({
	valueAsNumber: true,
	required: 'Nearest Cells is required',
	min: { value: 1, message: 'Minimum value is 1' },
	validate: (value, { rows, columns }) => {
		if (!Number.isInteger(value)) return 'Must be an integer';
		if (!rows || !columns) return true;

		const maxValue = getMaxAllovedValue(rows, columns);
		if (!value) return true;
		return value <= maxValue || `Maximum value is ${maxValue}`;
	},
});
