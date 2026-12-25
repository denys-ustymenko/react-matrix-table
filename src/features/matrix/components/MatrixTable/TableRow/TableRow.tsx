import RowLabel from '@/features/matrix/components/MatrixTable/TableRow/components/RowLabel.tsx';
import RowSum from '@/features/matrix/components/MatrixTable/TableRow/components/RowSum.tsx';
import TableCell from '@/features/matrix/components/MatrixTable/TableRow/components/TableCell.tsx';
import type { CellHighlightHandler } from '@/features/matrix/hooks/useCellHighlight.ts';
import { useHoverOrTap } from '@/features/matrix/hooks/useHoverOrTap.ts';
import type { MatrixRow } from '@/features/matrix/types.ts';
import { keepSumPin } from '@/features/matrix/utils/pinRules.ts';

export interface TableRowProps {
	row: MatrixRow;
	rowIndex: number;
	isLastRow: boolean;
	onHighlightCell: CellHighlightHandler;
	onReleaseCell: CellHighlightHandler;
}

const TableRow = ({ row, rowIndex, isLastRow, ...rest }: TableRowProps) => {
	const hoverOrTap = useHoverOrTap<HTMLButtonElement>({
		shouldKeepPinned: keepSumPin,
	});

	const rowSum = row.cells.reduce((sum, cell) => sum + cell.amount, 0);

	return (
		<tr>
			<RowLabel rowId={row.id} rowNumber={rowIndex + 1} isLastRow={isLastRow} />

			{row.cells.map((cell, i) => (
				<TableCell
					key={cell.id}
					cell={cell}
					isSumActive={hoverOrTap.isActive}
					rowSum={rowSum}
					rowMax={row.maxRowValue}
					colIndex={i}
					rowIndex={rowIndex}
					{...rest}
				/>
			))}

			<RowSum rowSum={rowSum} {...hoverOrTap} />
		</tr>
	);
};

export default TableRow;
