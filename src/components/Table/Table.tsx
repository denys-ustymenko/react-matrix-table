import './Table.css';

import PercentileRow from '@/components/Table/components/PercentileRow.tsx';
import TableActions from '@/components/Table/components/TableActions/TableActions.tsx';
import TableHead from '@/components/Table/components/TableHead.tsx';
import TableRow from '@/components/Table/components/TableRow.tsx';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';

import styles from './Table.module.css';

const Table = () => {
	const matrix = useMatrix();

	if (!matrix) return null;

	return (
		<div className={styles.container}>
			<div className={styles.wrapper}>
				<table className='data-table'>
					<TableHead />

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
