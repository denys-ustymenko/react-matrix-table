import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import { type UseHoverOrTapResult } from '@/features/matrix/hooks/useHoverOrTap.ts';
import { cn } from '@/shared/utils/cn.ts';

type Props = Pick<
	UseHoverOrTapResult<HTMLButtonElement>,
	'isActive' | 'isPinned' | 'triggerProps'
> & {
	rowSum: number;
};

const RowSum = ({ rowSum, isActive, isPinned, triggerProps }: Props) => (
	<td className={styles.sum}>
		<button
			data-sum
			className={cn(
				styles.sum__trigger,
				isActive && styles['sum__trigger--active']
			)}
			aria-pressed={isPinned}
			aria-label={`Row sum is ${rowSum}, show percentages`}
			{...triggerProps}>
			{rowSum}
		</button>
	</td>
);

export default RowSum;
