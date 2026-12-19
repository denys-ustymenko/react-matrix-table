import { DEFAULT_CONFIG } from '@/constants.ts';
import { useMatrix, useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { MatrixRow } from '@/context/MatrixContext/types.ts';
import { useSetTableParams } from '@/context/TableParamsContext/hooks.ts';
import Button from '@/ui/Button/Button.tsx';
import { getRandomThreeDigitNumber } from '@/utils/getRandomThreeDigitNumber.ts';

import styles from './TableActions.module.css';

const TableActions = () => {
	const setTableParams = useSetTableParams();
	const matrix = useMatrix();
	const { setMatrix } = useMatrixDispatch();

	const handleAddRow = () => {
		if (!matrix) return;
		if (matrix.length >= DEFAULT_CONFIG.maxDimension) return;

		const columnsCount = matrix?.[0].cells.length ?? 0;

		const newRow: MatrixRow = {
			id: crypto.randomUUID(),
			cells: Array.from({ length: columnsCount }, () => ({
				id: crypto.randomUUID(),
				amount: getRandomThreeDigitNumber(),
			})),
		};

		setMatrix((m) => m && [...m, newRow]);
	};

	const handleDeleteTable = () => {
		if (!confirm('Are you sure you want to delete this table?')) return;
		setTableParams(null);
		setMatrix(null);
	};

	return (
		<div className={styles.actions}>
			<Button
				variant='outline'
				disabled={Boolean(
					matrix && matrix.length >= DEFAULT_CONFIG.maxDimension
				)}
				onClick={handleAddRow}>
				Add row to table
			</Button>
			<Button variant='destructive' onClick={handleDeleteTable}>
				Delete table
			</Button>
		</div>
	);
};

export default TableActions;
