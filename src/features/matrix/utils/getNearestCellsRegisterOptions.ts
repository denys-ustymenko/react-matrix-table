import type { RegisterOptions } from 'react-hook-form';

import type { FormValues } from '@/features/matrix/types.ts';
import { getMaxAllowedValue } from '@/features/matrix/utils/getMaxAllowedValue.ts';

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
