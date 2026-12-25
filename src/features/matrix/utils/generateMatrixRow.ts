import type { MatrixRow } from '@/features/matrix/types.ts';
import { generateUUID } from '@/shared/utils/generateUUID.ts';
import { getRandomThreeDigitNumber } from '@/shared/utils/getRandomThreeDigitNumber.ts';

export const generateMatrixRow = (columnsCount: number): MatrixRow => {
	const row: MatrixRow = {
		id: generateUUID(),
		cells: [],
		maxRowValue: 0,
	};

	for (let c = 0; c < columnsCount; c++) {
		const amount = getRandomThreeDigitNumber();

		if (amount > row.maxRowValue) {
			row.maxRowValue = amount;
		}

		row.cells.push({
			id: generateUUID(),
			amount,
			rowId: row.id,
		});
	}

	return row;
};
