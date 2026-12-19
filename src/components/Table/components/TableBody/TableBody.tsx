import TableRow from '@/components/Table/components/TableBody/components/TableRow.tsx';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';

const TableBody = () => {
	const matrix = useMatrix();

	if (!matrix) return null;

	return (
		<tbody>
			{matrix.map((row, i) => (
				<TableRow key={row.id} row={row} index={i} />
			))}
		</tbody>
	);
};

export default TableBody;
