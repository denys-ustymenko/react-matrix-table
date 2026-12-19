import { useMatrix } from '@/context/MatrixContext/hooks.ts';

const TableHead = () => {
	const matrix = useMatrix();
	const columnsCount = matrix?.[0].cells.length ?? 0;

	return (
		<thead>
			<tr>
				<th aria-label='Row'></th>
				{Array.from({ length: columnsCount }, (_, i) => (
					<th key={i}>Column {i + 1}</th>
				))}
				<th>Sum</th>
			</tr>
		</thead>
	);
};

export default TableHead;
