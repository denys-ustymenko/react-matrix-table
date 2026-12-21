import { useState } from 'react';

import trashIcon from '@/assets/trash.svg';
import TableCell from '@/components/Table/components/TableRow/components/TableCell.tsx';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { MatrixRow } from '@/types.ts';
import Button from '@/ui/Button/Button.tsx';

import styles from './TableRow.module.css';

interface Props {
	row: MatrixRow;
	index: number;
}

const TableRow = ({ row, index }: Props) => {
	const { setMatrix } = useMatrixDispatch();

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

		setMatrix((prev) => {
			if (!prev) return null;
			const next = prev.filter((r) => r.id !== row.id);
			return next.length === 0 ? null : next;
		});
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
