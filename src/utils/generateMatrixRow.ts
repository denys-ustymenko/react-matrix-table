import type { MatrixRow } from '@/context/MatrixContext/types.ts';
import { getRandomThreeDigitNumber } from '@/utils/getRandomThreeDigitNumber.ts';

export const generateMatrixRow = (columnsCount: number): MatrixRow => {
	const row: MatrixRow = {
		id: crypto.randomUUID(),
		cells: [],
		maxRowValue: 0,
	};

	for (let c = 0; c < columnsCount; c++) {
		const amount = getRandomThreeDigitNumber();

		if (amount > row.maxRowValue) {
			row.maxRowValue = amount;
		}

		row.cells.push({
			id: crypto.randomUUID(),
			amount,
			rowId: row.id,
		});
	}

	return row;
};
