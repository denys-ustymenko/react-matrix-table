import { useState } from 'react';

import { DEFAULT_CONFIG } from '@/constants.ts';
import { useHighlightBucketsDispatch } from '@/context/HighlightContext/hooks.ts';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { Cell, UpdateCellValueType } from '@/types.ts';
import Button from '@/ui/Button/Button.tsx';
import { cn } from '@/utils/cn.ts';

import styles from './TableCell.module.css';

interface Props {
	cell: Cell;
	isActive: boolean;
	rowSum: number;
	rowMax: number;
}

const TableCell = ({ cell, isActive, rowSum, rowMax }: Props) => {
	const [isHovered, setIsHovered] = useState(false);

	const { updateCellValue } = useMatrixDispatch();
	const { moveCellInBuckets } = useHighlightBucketsDispatch();

	const { amount } = cell;
	const heatPct = Math.round((amount / rowMax) * 100);

	const handleChangeCellValue = (type: UpdateCellValueType) => {
		updateCellValue(type, cell);
		moveCellInBuckets(type, cell);
	};

	return (
		<td
			data-cell-id={cell.id}
			onPointerEnter={() => setIsHovered(true)}
			onPointerLeave={() => setIsHovered(false)}
			className={styles.cell}
			style={{
				backgroundImage: isActive
					? `linear-gradient(to top, rgba(120, 120, 120,0.3) ${heatPct}%, transparent ${heatPct}%)`
					: undefined,
			}}>
			<div className={styles.wrapper}>
				{isHovered && (
					<Button
						className={cn(styles.button, styles.button_left)}
						isActionIcon
						variant='outline'
						disabled={amount <= DEFAULT_CONFIG.minAmount}
						onClick={() => handleChangeCellValue('decrement')}
						aria-label='Decrement value by 1'
						title='Decrement value by 1'>
						–
					</Button>
				)}

				{isActive ? `${((amount / rowSum) * 100).toFixed(1)}%` : amount}

				{isHovered && (
					<Button
						className={cn(styles.button, styles.button_right)}
						isActionIcon
						variant='outline'
						disabled={amount >= DEFAULT_CONFIG.maxAmount}
						onClick={() => handleChangeCellValue('increment')}
						aria-label='Increment value by 1'
						title='Increment value by 1'>
						+
					</Button>
				)}
			</div>
		</td>
	);
};

export default TableCell;
