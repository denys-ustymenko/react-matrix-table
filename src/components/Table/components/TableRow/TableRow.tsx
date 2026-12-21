import { useState } from 'react';

import trashIcon from '@/assets/trash.svg';
import TableCell from '@/components/Table/components/TableRow/components/TableCell.tsx';
import {
	useHighlightBucketsDispatch,
	useNearestHighlightDispatch,
} from '@/context/HighlightContext/hooks.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import { useTableInitDispatch } from '@/context/TableInitContext/hooks.ts';
import type { MatrixRow } from '@/types.ts';
import Button from '@/ui/Button/Button.tsx';

import styles from './TableRow.module.css';

interface Props {
	row: MatrixRow;
	index: number;
}

const TableRow = ({ row, index }: Props) => {
	const { setMatrix } = useMatrixDispatch();
	const setTableInit = useTableInitDispatch();
	const { setHighlightBuckets } = useHighlightBucketsDispatch();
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

		let lastRow = false;

		setMatrix((prev) => {
			if (!prev) return null;
			const next = prev.filter((r) => r.id !== row.id);
			if (next.length === 0) lastRow = true;
			return next.length === 0 ? null : next;
		});

		setHighlightBuckets((prev) => {
			if (!prev) return null;

			const next = { ...prev };

			for (const { id, amount } of row.cells) {
				const bucket = next[amount];
				if (!bucket) continue;

				const updatedBucket = new Set(bucket);
				updatedBucket.delete(id);

				if (updatedBucket.size === 0) {
					delete next[amount];
				} else {
					next[amount] = updatedBucket;
				}
			}

			return Object.keys(next).length === 0 ? null : next;
		});

		if (lastRow) {
			setTableInit(false);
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
