import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import {
	useMatrixDispatch,
	useNearestHighlightDispatch,
} from '@/features/matrix/context/hooks.ts';
import Button from '@/shared/ui/Button/Button.tsx';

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
