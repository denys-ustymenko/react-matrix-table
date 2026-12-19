import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import { useSetTableParams } from '@/context/TableParamsContext/hooks.ts';
import Button from '@/ui/Button/Button.tsx';

import styles from './TableActions.module.css';

const TableActions = ({ rows }: { rows: number }) => {
	const setTableParams = useSetTableParams();
	const { setMatrix } = useMatrixDispatch();

	const handleDeleteTable = () => {
		if (!confirm('Are you sure you want to delete this table?')) return;
		setTableParams(null);
		setMatrix(null);
	};

	return (
		<div className={styles.actions}>
			<Button variant='outline' disabled={rows >= 100}>
				Add row to table
			</Button>
			<Button variant='destructive' onClick={handleDeleteTable}>
				Delete table
			</Button>
		</div>
	);
};

export default TableActions;
