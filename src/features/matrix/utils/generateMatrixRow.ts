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
		const value = getRandomThreeDigitNumber();

		if (value > row.maxRowValue) {
			row.maxRowValue = value;
		}

		row.cells.push({
			id: generateUUID(),
			value,
			rowId: row.id,
		});
	}

	return row;
};
