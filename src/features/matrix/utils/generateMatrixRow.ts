import type { Cell, MatrixRow } from '@/features/matrix/types.ts';
import { generateUUID } from '@/shared/utils/generateUUID.ts';
import { getRandomThreeDigitNumber } from '@/shared/utils/getRandomThreeDigitNumber.ts';

export const generateMatrixRow = (columnsCount: number): MatrixRow => {
	const id = generateUUID();
	const cells: Cell[] = [];
	let maxRowValue = 0;
	let rowSum = 0;

	for (let c = 0; c < columnsCount; c++) {
		const value = getRandomThreeDigitNumber();

		rowSum += value;

		if (value > maxRowValue) {
			maxRowValue = value;
		}

		cells.push({
			id: generateUUID(),
			value,
			rowId: id,
		});
	}

	return {
		id,
		cells,
		maxRowValue,
		rowSum,
	};
};
