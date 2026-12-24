import { useState } from 'react';

import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import { useMatrixDispatch } from '@/features/matrix/context/hooks.ts';
import type { Cell, UpdateCellValueType } from '@/features/matrix/types.ts';
import minusIcon from '@/shared/assets/minus.svg';
import plusIcon from '@/shared/assets/plus.svg';
import Button from '@/shared/ui/Button/Button.tsx';
import { cn } from '@/shared/utils/cn.ts';

interface Props {
	cell: Cell;
	isSumActive: boolean;
	rowSum: number;
	rowMax: number;
}

const TableCell = ({ cell, isSumActive, rowSum, rowMax }: Props) => {
	const [isHovered, setIsHovered] = useState(false);

	const dispatch = useMatrixDispatch();

	const { amount } = cell;
	const heatPercent = Math.round((amount / rowMax) * 100);
	const percent = ((amount / rowSum) * 100).toFixed(1);

	const handleChangeCellValue = (type: UpdateCellValueType) => {
		dispatch({ type: 'updateCellValue', payload: { updateType: type, cell } });
	};

	return (
		<td
			onPointerEnter={() => setIsHovered(true)}
			onPointerLeave={() => setIsHovered(false)}
			className={styles.cell}
			style={{
				backgroundImage: isSumActive
					? `linear-gradient(to top, rgba(120, 120, 120,0.3) ${heatPercent}%, transparent ${heatPercent}%)`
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
						<img src={minusIcon} alt='Minus' aria-hidden='true' />
					</Button>
				)}

				{isSumActive ? `${percent}%` : amount}

				{isHovered && (
					<Button
						className={cn(styles.cell__button, styles['cell__button--right'])}
						isActionIcon
						variant='outline'
						disabled={amount >= DEFAULT_CONFIG.maxAmount}
						onClick={() => handleChangeCellValue('increment')}
						aria-label='Increment value by 1'
						title='Increment value by 1'>
						<img src={plusIcon} alt='Plus' aria-hidden='true' />
					</Button>
				)}
			</div>
		</td>
	);
};

export default TableCell;
