import type { PointerEvent } from 'react';

import PercentileRow from '@/components/Table/components/PercentileRow/PercentileRow.tsx';
import TableActions from '@/components/Table/components/TableActions/TableActions.tsx';
import TableHead from '@/components/Table/components/TableHead/TableHead.tsx';
import TableRow from '@/components/Table/components/TableRow/TableRow.tsx';
import { useCellHighlight } from '@/components/Table/hooks/useCellHighlight.ts';
import { useMatrix } from '@/context/MatrixContext/hooks.ts';

import styles from './Table.module.css';

const Table = () => {
	const matrix = useMatrix();
	const {
		tbodyRef,
		isInstantHighlight,
		handleHighlightCell,
		handleClearHighlight,
	} = useCellHighlight();

	if (!matrix) return null;

	const columnsCount = matrix[0].cells.length ?? 0;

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
			<TableActions />

			<div className={styles.wrapper}>
				<table className={styles.table}>
					<TableHead columnsCount={columnsCount} />

					<tbody
						ref={tbodyRef}
						data-instant-highlight={isInstantHighlight || undefined}
						onPointerOver={handlePointerOver}
						onPointerLeave={handleClearHighlight}>
						{matrix.map((row, i) => (
							<TableRow key={row.id} row={row} index={i} />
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

export default Table;
