import type { Cell } from '@/context/MatrixContext/types.ts';

interface Props {
	row: Cell[];
	index: number;
}

const TableRow = ({ row, index }: Props) => {
	const rowSum = row.reduce((sum, cell) => sum + cell.amount, 0);

	return (
		<tr>
			<th className='row-label'>Row {index + 1}</th>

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
