import { useState } from 'react';

import trashIcon from '@/assets/trash.svg';
import TableCell from '@/components/Table/components/TableBody/components/TableCell.tsx';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { MatrixRow } from '@/context/MatrixContext/types.ts';
import Button from '@/ui/Button/Button.tsx';
import { cn } from '@/utils/cn.ts';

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

		setMatrix((m) => {
			if (!m) return null;
			const next = m.filter((_, i) => i !== index);
			return next.length === 0 ? null : next;
		});
	};

	return (
		<tr>
			<th className='row-label'>
				<div className='row-label-wrapper'>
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

			{row.cells.map(({ id, amount }) => (
				<TableCell
					key={id}
					amount={amount}
					isActive={isActive}
					rowSum={rowSum}
					rowMax={row.maxRowValue}
				/>
			))}

			<td
				className={cn('row-sum', isActive && 'is-active')}
				onPointerOver={handleHoverSum}
				onPointerLeave={handleUnHoverSum}>
				{rowSum}
			</td>
		</tr>
	);
};

export default TableRow;
