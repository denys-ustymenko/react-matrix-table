import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import type { TableRowProps } from '@/features/matrix/components/MatrixTable/TableRow/TableRow.tsx';
import {
	useMatrixDispatch,
	useNearestHighlightDispatch,
} from '@/features/matrix/context/hooks.ts';
import trashIcon from '@/shared/assets/trash.svg';
import Button from '@/shared/ui/Button/Button.tsx';

type Props = Pick<TableRowProps, 'isLastRow'> & {
	rowNumber: number;
	rowId: string;
};

const RowLabel = ({ rowId, rowNumber, isLastRow }: Props) => {
	const dispatch = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();

	const handleDeleteRow = () => {
		if (!confirm(`Are you sure you want to delete row #${rowNumber}?`)) return;

		dispatch({ type: 'deleteRow', payload: { id: rowId } });
		if (isLastRow) {
			setNearestHighlight(null);
		}
	};

	return (
		<th className={styles.label}>
			<div className={styles.label__group}>
				Row {rowNumber}
				<Button
					isActionIcon
					onClick={handleDeleteRow}
					variant='destructive'
					aria-label={`Delete row ${rowNumber}`}
					title={`Delete row ${rowNumber}`}>
					<img src={trashIcon} alt='Trash basket' aria-hidden='true' />
				</Button>
			</div>
		</th>
	);
};

export default RowLabel;
