const TableHead = ({ columns }: { columns: number }) => (
	<thead>
		<tr>
			<th aria-label='Row'></th>
			{Array.from({ length: columns }).map((_, i) => (
				<th key={i}>Column {i + 1}</th>
			))}
			<th>Sum</th>
		</tr>
	</thead>
);

export default TableHead;
