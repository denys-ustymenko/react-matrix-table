import styles from './TableHead.module.css';

const TableHead = ({ columnsCount }: { columnsCount: number }) => (
	<thead className={styles.thead}>
		<tr>
			<th aria-label='Row'></th>
			{Array.from({ length: columnsCount }, (_, i) => (
				<th key={i}>Column {i + 1}</th>
			))}
			<th>Sum</th>
		</tr>
	</thead>
);

export default TableHead;
