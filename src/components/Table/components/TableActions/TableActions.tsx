import { useNearestHighlightDispatch } from '@/context/HighlightContext/hooks.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import Button from '@/ui/Button/Button.tsx';

import styles from './TableActions.module.css';

const TableActions = ({ isMaxRowsCount }: { isMaxRowsCount: boolean }) => {
	const dispatch = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();

	const handleAddRow = () => {
		dispatch({ type: 'addRow' });
	};

	const handleDeleteTable = () => {
		if (!confirm('Are you sure you want to delete this table?')) return;
		setNearestHighlight(null);
		dispatch({ type: 'reset' });
	};

	return (
		<div className={styles.actions}>
			<Button
				variant='outline'
				disabled={isMaxRowsCount}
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
