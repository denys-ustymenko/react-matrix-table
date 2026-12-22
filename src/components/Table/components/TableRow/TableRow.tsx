import { useState } from 'react';

import trashIcon from '@/assets/trash.svg';
import TableCell from '@/components/Table/components/TableRow/components/TableCell.tsx';
import { useNearestHighlightDispatch } from '@/context/HighlightContext/hooks.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { MatrixRow } from '@/context/MatrixContext/types.ts';
import Button from '@/ui/Button/Button.tsx';

import styles from './TableRow.module.css';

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
				<div className={styles.wrapper}>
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
