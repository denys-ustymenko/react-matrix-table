import { cn } from '@/utils/cn.ts';

interface Props {
	amount: number;
	isActive: boolean;
	rowSum: number;
	rowMax: number;
}

const TableCell = ({ amount, isActive, rowSum, rowMax }: Props) => {
	const heatPct = Math.round((amount / rowMax) * 100);

	return (
		<td
			className={cn('matrix-cell', amount < 999 ? 'cursor-pointer' : undefined)}
			style={{
				backgroundImage: isActive
					? `linear-gradient(to top, rgba(120, 120, 120,0.3) ${heatPct}%, transparent ${heatPct}%)`
					: undefined,
			}}>
			{isActive ? `${((amount / rowSum) * 100).toFixed(1)}%` : amount}
		</td>
	);
};

export default TableCell;
