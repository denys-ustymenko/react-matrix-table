import trashIcon from '@/assets/trash.svg';
import { useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import type { Cell } from '@/context/MatrixContext/types.ts';
import {
	useSetTableParams,
	useTableParams,
} from '@/context/TableParamsContext/hooks.ts';
import Button from '@/ui/Button/Button.tsx';

interface Props {
	row: Cell[];
	index: number;
}

const TableRow = ({ row, index }: Props) => {
	const tableParams = useTableParams();
	const setTableParams = useSetTableParams();
	const { setMatrix } = useMatrixDispatch();

	const rowSum = row.reduce((sum, cell) => sum + cell.amount, 0);

	const handleDeleteRow = () => {
		if (!confirm(`Are you sure you want to delete row #${index + 1}?`)) return;

		if (tableParams?.rows === 1) {
			setTableParams(null);
			setMatrix(null);
			return;
		}

		setMatrix((m) => m?.filter((_, i) => i !== index) ?? null);
		setTableParams((tp) => tp && { ...tp, rows: tp.rows - 1 });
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

			{row.map((cell) => (
				<td key={cell.id} className='matrix-cell'>
					{cell.amount}
				</td>
			))}

			<td className='row-sum'>{rowSum}</td>
		</tr>
	);
};

export default TableRow;
