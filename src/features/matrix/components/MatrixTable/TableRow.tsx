import { useState } from 'react';

import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import TableCell from '@/features/matrix/components/MatrixTable/TableCell.tsx';
import {
	useMatrixDispatch,
	useNearestHighlightDispatch,
} from '@/features/matrix/context/hooks.ts';
import type { MatrixRow } from '@/features/matrix/types.ts';
import trashIcon from '@/shared/assets/trash.svg';
import Button from '@/shared/ui/Button/Button.tsx';

interface Props {
	row: MatrixRow;
	index: number;
	isLastRow: boolean;
}

const TableRow = ({ row, index, isLastRow }: Props) => {
	const dispatch = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();

	const [isActive, setIsActive] = useState(false);

	const handleHoverSum = () => {
		setIsActive(true);
	};

	const handleUnHoverSum = () => {
		setIsActive(false);
	};

	const rowSum = row.cells.reduce((sum, cell) => sum + cell.amount, 0);

	const handleDeleteRow = () => {
		if (!confirm(`Are you sure you want to delete row #${index + 1}?`)) return;

		dispatch({ type: 'deleteRow', payload: { id: row.id } });
		if (isLastRow) {
			setNearestHighlight(null);
		}
	};

	return (
		<tr>
			<th className={styles.label}>
				<div className={styles.label__group}>
					Row {index + 1}
					<Button
						isActionIcon
						onClick={handleDeleteRow}
						variant='destructive'
						aria-label={`Delete row ${index + 1}`}
						title={`Delete row ${index + 1}`}>
						<img src={trashIcon} alt='Trash basket' aria-hidden='true' />
					</Button>
				</div>
			</th>

			{row.cells.map((cell) => (
				<TableCell
					key={cell.id}
					cell={cell}
					isActive={isActive}
					rowSum={rowSum}
					rowMax={row.maxRowValue}
				/>
			))}

			<td
				className={styles.sum}
				onPointerOver={handleHoverSum}
				onPointerLeave={handleUnHoverSum}>
				{rowSum}
			</td>
		</tr>
	);
};

export default TableRow;
