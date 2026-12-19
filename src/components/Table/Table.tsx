import './Table.css';

import PercentileRow from '@/components/Table/components/PercentileRow.tsx';
import TableActions from '@/components/Table/components/TableActions/TableActions.tsx';
import TableBody from '@/components/Table/components/TableBody/TableBody.tsx';
import TableHead from '@/components/Table/components/TableHead.tsx';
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
					<TableBody />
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
