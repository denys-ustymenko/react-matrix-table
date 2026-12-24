import { useMemo } from 'react';

import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import { useMatrix } from '@/features/matrix/context/hooks.ts';
import { calcPercentile } from '@/features/matrix/utils/calcPercentile.ts';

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
		<tr className={styles['edge-row']}>
			<th className={styles.label}>P60</th>
			{percentiles.map((p, i) => (
				<td key={i} className={styles['percentile-cell']}>
					{Math.round(p * 10) / 10}
				</td>
			))}
			<td></td>
		</tr>
	);
};

export default PercentileRow;
