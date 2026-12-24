import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import { type UseHoverOrTapResult } from '@/features/matrix/hooks/useHoverOrTap.ts';

type Props = Pick<
	UseHoverOrTapResult<HTMLButtonElement>,
	'isActive' | 'isPinned' | 'triggerProps'
> & {
	rowSum: number;
};

const RowSum = ({ rowSum, isActive, isPinned, triggerProps }: Props) => (
	<td className={styles.sum}>
		<button
			className={styles.sum__trigger}
			aria-pressed={isPinned}
			data-is-active={isActive}
			aria-label={`Row sum is ${rowSum}, show percentages`}
			{...triggerProps}>
			{rowSum}
		</button>
	</td>
);

export default RowSum;
