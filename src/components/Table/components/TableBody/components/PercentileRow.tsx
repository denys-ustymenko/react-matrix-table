import { useMemo } from 'react';

import { useMatrix } from '@/context/MatrixContext/hooks.ts';
import { useTableParams } from '@/context/TableParamsContext/hooks.ts';
import { calcPercentile } from '@/utils/calcPercentile.ts';

const PercentileRow = () => {
	const matrix = useMatrix();
	const tableParams = useTableParams();

	const percentiles: number[] = useMemo(() => {
		if (!tableParams?.columns || !matrix) return [];

		const arr: number[] = [];

		for (let c = 0; c < tableParams.columns; c++) {
			const colVals = matrix.map((row) => row[c].amount);
			arr.push(calcPercentile(colVals));
		}

		return arr;
	}, [matrix]);

	return (
		<tr className='percentile-row'>
			<th className='row-label'>P60</th>
			{percentiles.map((p, i) => (
				<td key={i}>{Math.floor(p * 10) / 10}</td>
			))}
			<td></td>
		</tr>
	);
};

export default PercentileRow;
