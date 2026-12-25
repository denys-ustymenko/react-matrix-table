import { useEffect } from 'react';

import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import type { TableRowProps } from '@/features/matrix/components/MatrixTable/TableRow/TableRow.tsx';
import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import { useMatrixDispatch } from '@/features/matrix/context/hooks.ts';
import { useHoverOrTap } from '@/features/matrix/hooks/useHoverOrTap.ts';
import type { Cell, UpdateCellValueType } from '@/features/matrix/types.ts';
import { keepCellPin } from '@/features/matrix/utils/pinRules.ts';
import minusIcon from '@/shared/assets/minus.svg';
import plusIcon from '@/shared/assets/plus.svg';
import Button from '@/shared/ui/Button/Button.tsx';
import { cn } from '@/shared/utils/cn.ts';

type Props = Pick<
	TableRowProps,
	'rowIndex' | 'onHighlightCell' | 'onReleaseCell'
> & {
	cell: Cell;
	isSumActive: boolean;
	rowSum: number;
	rowMax: number;
	colIndex: number;
};

const TableCell = ({
	cell,
	isSumActive,
	rowSum,
	rowMax,
	rowIndex,
	colIndex,
	onHighlightCell,
	onReleaseCell,
}: Props) => {
	const { isActive, isHovered, isPinned, triggerProps } =
		useHoverOrTap<HTMLTableCellElement>({
			shouldKeepPinned: keepCellPin,
			releaseOnHoverSelector: '[data-cell]',
		});

	useEffect(() => {
		if (!isHovered) return;
		onHighlightCell('hover', rowIndex, colIndex);
		return () => onReleaseCell('hover', rowIndex, colIndex);
	}, [isHovered, rowIndex, colIndex, onHighlightCell, onReleaseCell]);

	useEffect(() => {
		if (!isPinned) return;
		onHighlightCell('pin', rowIndex, colIndex);
		return () => onReleaseCell('pin', rowIndex, colIndex);
	}, [isPinned, rowIndex, colIndex, onHighlightCell, onReleaseCell]);

	const dispatch = useMatrixDispatch();

	const { amount } = cell;
	const heatPercent = Math.round((amount / rowMax) * 100);
	const percent = ((amount / rowSum) * 100).toFixed(1);

	const handleChangeCellValue = (type: UpdateCellValueType) => {
		dispatch({ type: 'updateCellValue', payload: { updateType: type, cell } });
	};

	return (
		<td
			{...triggerProps}
			data-cell
			className={styles.cell}
			style={{
				backgroundImage: isSumActive
					? `linear-gradient(to top, rgba(120, 120, 120,0.3) ${heatPercent}%, transparent ${heatPercent}%)`
					: undefined,
			}}>
			<div className={styles.cell__wrapper}>
				{isActive && (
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

				<button
					data-pin-toggle
					className={styles.cell__value}
					aria-pressed={isPinned}
					aria-label={`Row ${rowIndex + 1}, column ${colIndex + 1}: ${isSumActive ? `${percent}%` : amount}`}>
					{isSumActive ? `${percent}%` : amount}
				</button>

				{isActive && (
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
