import type { RegisterOptions } from 'react-hook-form';

import type { FormValues } from '@/components/InitializationForm/types.ts';

const MIN_CELLS_TOTAL = 2;
const MAX_DIMENSION = 100;

export const getDimensionOptions = (name: string, onChange: () => void) => ({
	valueAsNumber: true,
	required: `${name} is required`,
	min: { value: 1, message: 'Minimum value is 1' },
	max: { value: MAX_DIMENSION, message: `Maximum value is ${MAX_DIMENSION}` },
	validate: (value: number | null, { rows, columns }: FormValues) => {
		if (!Number.isInteger(value)) return 'Must be an integer';
		if (!rows || !columns) return true;

		return (
			rows * columns >= MIN_CELLS_TOTAL ||
			`Rows × Columns must be at least ${MIN_CELLS_TOTAL}`
		);
	},

	onChange,
});

export const getMaxNearestCells = (
	rows?: number | null,
	columns?: number | null
): number | null => {
	if (!rows || !columns) return null;
	return rows * columns - 1;
};

export const getNearestCellsPlaceholder = (
	max: number | null,
	disabled: boolean
) => {
	if (disabled || !max) return 'Fill rows and columns first';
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

		const maxValue = rows * columns - 1;
		if (!value) return true;
		return value <= maxValue || `Maximum value is ${maxValue}`;
	},
});
