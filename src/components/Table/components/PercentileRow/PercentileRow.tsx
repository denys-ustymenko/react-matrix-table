import { useMemo } from 'react';

import { useMatrix } from '@/context/MatrixContext/hooks.ts';
import { calcPercentile } from '@/utils/calcPercentile.ts';

import styles from './PercentileRow.module.css';

const PercentileRow = () => {
	const matrix = useMatrix();

	const percentiles: number[] = useMemo(() => {
		if (!matrix) return [];

		const arr: number[] = [];

		for (let c = 0; c < matrix[0].cells.length; c++) {
			const colVals = matrix.map((row) => row.cells[c].amount);
			arr.push(calcPercentile(colVals));
		}

		return arr;
	}, [matrix]);

	return (
		<tr className={styles.row}>
			<th className={styles.label}>P60</th>
			{percentiles.map((p, i) => (
				<td key={i} className={styles.cell}>
					{Math.round(p * 10) / 10}
				</td>
			))}
			<td></td>
		</tr>
	);
};

export default PercentileRow;
