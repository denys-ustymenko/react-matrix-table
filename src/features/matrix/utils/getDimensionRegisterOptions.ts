import type { RegisterOptions } from 'react-hook-form';

import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import type { FormValues } from '@/features/matrix/types.ts';

export const getDimensionOptions = (
	name: string,
	onChange: () => void
): RegisterOptions<FormValues, 'rows' | 'columns'> => ({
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
