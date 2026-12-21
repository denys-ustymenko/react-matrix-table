import { DEFAULT_CONFIG } from '@/constants.ts';
import {
	useHighlightBucketsDispatch,
	useNearestHighlightDispatch,
} from '@/context/HighlightContext/hooks.ts';
import { useMatrix, useMatrixDispatch } from '@/context/MatrixContext/hooks.ts';
import { useTableInitDispatch } from '@/context/TableInitContext/hooks.ts';
import type { MatrixRow } from '@/types.ts';
import Button from '@/ui/Button/Button.tsx';
import { generateMatrixRow } from '@/utils/generateMatrixRow.ts';

import styles from './TableActions.module.css';

const TableActions = () => {
	const matrix = useMatrix();
	const { setMatrix } = useMatrixDispatch();
	const setNearestHighlight = useNearestHighlightDispatch();
	const { setHighlightBuckets } = useHighlightBucketsDispatch();
	const setTableInit = useTableInitDispatch();

	const handleAddRow = () => {
		if (!matrix) return;
		if (matrix.length >= DEFAULT_CONFIG.maxDimension) return;

		const columnsCount = matrix?.[0].cells.length ?? 0;
		const newRow: MatrixRow = generateMatrixRow(columnsCount);

		setMatrix((m) => m && [...m, newRow]);
		setHighlightBuckets((prev) => {
			if (!prev) return prev;

			const next = { ...prev };

			for (const { id, amount } of newRow.cells) {
				(next[amount] ??= new Set()).add(id);
			}

			return next;
		});
	};

	const handleDeleteTable = () => {
		if (!confirm('Are you sure you want to delete this table?')) return;
		setNearestHighlight(null);
		setHighlightBuckets(null);
		setMatrix(null);
		setTableInit(false);
	};

	return (
		<div className={styles.actions}>
			<Button
				variant='outline'
				disabled={Boolean(
					matrix && matrix.length >= DEFAULT_CONFIG.maxDimension
				)}
				onClick={handleAddRow}>
				Add row to table
			</Button>
			<Button variant='destructive' onClick={handleDeleteTable}>
				Delete table
			</Button>
		</div>
	);
};

export default TableActions;
