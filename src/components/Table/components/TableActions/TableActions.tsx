import { DEFAULT_CONFIG } from '@/constants.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import {
	useSetTableParams,
	useTableParams,
} from '@/context/TableParamsContext/hooks.ts';
import Button from '@/ui/Button/Button.tsx';
import { getRandomThreeDigitNumber } from '@/utils/getRandomThreeDigitNumber.ts';

import styles from './TableActions.module.css';

const TableActions = () => {
	const tableParams = useTableParams();
	const setTableParams = useSetTableParams();
	const { setMatrix } = useMatrixDispatch();

	const handleAddRow = () => {
		if (!tableParams || tableParams.rows >= DEFAULT_CONFIG.maxDimension) return;

		const newRow = Array.from({ length: tableParams.columns }, () => ({
			id: crypto.randomUUID(),
			amount: getRandomThreeDigitNumber(),
		}));

		setMatrix((m) => m && [...m, newRow]);
		setTableParams((tp) => tp && { ...tp, rows: tp.rows + 1 });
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
					tableParams && tableParams.rows >= DEFAULT_CONFIG.maxDimension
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
