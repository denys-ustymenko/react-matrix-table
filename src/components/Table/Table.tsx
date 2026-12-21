import PercentileRow from '@/components/Table/components/PercentileRow/PercentileRow.tsx';
import TableActions from '@/components/Table/components/TableActions/TableActions.tsx';
import TableHead from '@/components/Table/components/TableHead/TableHead.tsx';
import TableRow from '@/components/Table/components/TableRow/TableRow.tsx';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';

import styles from './Table.module.css';

const Table = () => {
	const matrix = useMatrix();

	if (!matrix) return null;

	const columnsCount = matrix?.[0].cells.length ?? 0;

	return (
		<div className={styles.container}>
			<div className={styles.wrapper}>
				<table className={styles.table}>
					<TableHead columnsCount={columnsCount} />

					<tbody>
						{matrix.map((row, i) => (
							<TableRow key={row.id} row={row} index={i} />
						))}
					</tbody>

					<tfoot>
						<PercentileRow />
					</tfoot>
				</table>
			</div>
			<TableActions />
		</div>
	);
};

export default Table;
