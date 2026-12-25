import styles from '@/features/matrix/components/MatrixTable/MatrixTable.module.css';
import PercentileRow from '@/features/matrix/components/MatrixTable/PercentileRow.tsx';
import TableActions from '@/features/matrix/components/MatrixTable/TableActions.tsx';
import TableHead from '@/features/matrix/components/MatrixTable/TableHead.tsx';
import TableRow from '@/features/matrix/components/MatrixTable/TableRow/TableRow.tsx';
import { DEFAULT_CONFIG } from '@/features/matrix/constants.ts';
import { useMatrix } from '@/features/matrix/context/hooks.ts';
import { useCellHighlight } from '@/features/matrix/hooks/useCellHighlight.ts';

const MatrixTable = () => {
	const matrix = useMatrix();
	const { tbodyRef, handleHighlightCell, handleReleaseCell } =
		useCellHighlight();

	if (!matrix) return null;

	const columnsCount = matrix[0].cells.length;
	const isMaxRowsCount = matrix.length >= DEFAULT_CONFIG.maxDimension;

	return (
		<div className={styles.container}>
			<TableActions isMaxRowsCount={isMaxRowsCount} />

			<div className={styles.wrapper}>
				<table className={styles.table}>
					<TableHead columnsCount={columnsCount} />

					<tbody ref={tbodyRef}>
						{matrix.map((row, i) => (
							<TableRow
								key={row.id}
								row={row}
								rowIndex={i}
								isLastRow={matrix.length === 1}
								onHighlightCell={handleHighlightCell}
								onReleaseCell={handleReleaseCell}
							/>
						))}
					</tbody>

					<tfoot>
						<PercentileRow />
					</tfoot>
				</table>
			</div>
		</div>
	);
};

export default MatrixTable;
