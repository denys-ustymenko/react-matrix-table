import './Table.css';

import TableActions from '@/components/Table/components/TableActions/TableActions.tsx';
import TableBody from '@/components/Table/components/TableBody/TableBody.tsx';
import TableHead from '@/components/Table/components/TableHead.tsx';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';
import { useTableParams } from '@/context/TableParamsContext/hooks.ts';

import styles from './Table.module.css';

const Table = () => {
	const tableParams = useTableParams();
	const matrix = useMatrix();

	if (!tableParams || !matrix) return null;

	return (
		<div className={styles.container}>
			<div className={styles.wrapper}>
				<table className='data-table'>
					<TableHead columns={tableParams.columns} />
					<TableBody />
				</table>
			</div>
			<TableActions rows={tableParams.rows} />
		</div>
	);
};

export default Table;
