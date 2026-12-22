import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import { useMatrixDispatch } from '@/features/matrix/context/hooks.ts';
import type { Cell, UpdateCellValueType } from '@/features/matrix/types.ts';
import Button from '@/shared/ui/Button/Button.tsx';
import { cn } from '@/shared/utils/cn.ts';
import { useState } from 'react';

interface Props {
	cell: Cell;
	isActive: boolean;
	rowSum: number;
	rowMax: number;
}

const TableCell = ({ cell, isActive, rowSum, rowMax }: Props) => {
	const [isHovered, setIsHovered] = useState(false);

	const dispatch = useMatrixDispatch();

	const { amount } = cell;
	const heatPct = Math.round((amount / rowMax) * 100);

	const handleChangeCellValue = (type: UpdateCellValueType) => {
		dispatch({ type: 'updateCellValue', payload: { updateType: type, cell } });
	};

	return (
		<td
			onPointerEnter={() => setIsHovered(true)}
			onPointerLeave={() => setIsHovered(false)}
			className={styles.cell}
			style={{
				backgroundImage: isActive
					? `linear-gradient(to top, rgba(120, 120, 120,0.3) ${heatPct}%, transparent ${heatPct}%)`
					: undefined,
			}}>
			<div className={styles.cell__wrapper}>
				{isHovered && (
					<Button
						className={cn(styles.cell__button, styles['cell__button--left'])}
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
						className={cn(styles.cell__button, styles['cell__button--right'])}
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
