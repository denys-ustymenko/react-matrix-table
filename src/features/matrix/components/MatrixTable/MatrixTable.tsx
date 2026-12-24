import type { PointerEvent } from 'react';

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
	const {
		tbodyRef,
		isInstantHighlight,
		handleHighlightCell,
		handleClearHighlight,
	} = useCellHighlight();

	if (!matrix) return null;

	const columnsCount = matrix[0].cells.length;
	const isMaxRowsCount = matrix.length >= DEFAULT_CONFIG.maxDimension;

	const handlePointerOver = (e: PointerEvent<HTMLTableSectionElement>) => {
		const target = e.target instanceof Element ? e.target : null;
		const cellEl = target?.closest('td');
		const rowEl = cellEl?.parentElement;

		if (
			!cellEl ||
			!(rowEl instanceof HTMLTableRowElement) ||
			rowEl.parentElement !== tbodyRef.current ||
			cellEl.cellIndex === 0 ||
			cellEl.cellIndex > columnsCount
		) {
			handleClearHighlight();
			return;
		}

		handleHighlightCell(rowEl.sectionRowIndex, cellEl.cellIndex - 1);
	};

	return (
		<div className={styles.container}>
			<TableActions isMaxRowsCount={isMaxRowsCount} />

			<div className={styles.wrapper}>
				<table className={styles.table}>
					<TableHead columnsCount={columnsCount} />

					<tbody
						ref={tbodyRef}
						data-instant-highlight={isInstantHighlight || undefined}
						onPointerOver={handlePointerOver}
						onPointerLeave={handleClearHighlight}>
						{matrix.map((row, i) => (
							<TableRow
								key={row.id}
								row={row}
								rowNumber={i + 1}
								isLastRow={matrix.length === 1}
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
