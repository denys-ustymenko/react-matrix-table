import RowLabel from '@/features/matrix/components/MatrixTable/TableRow/components/RowLabel.tsx';
import RowSum from '@/features/matrix/components/MatrixTable/TableRow/components/RowSum.tsx';
import TableCell from '@/features/matrix/components/MatrixTable/TableRow/components/TableCell.tsx';
import { useHoverOrTap } from '@/features/matrix/hooks/useHoverOrTap.ts';
import type { MatrixRow } from '@/features/matrix/types.ts';

export interface TableRowProps {
	row: MatrixRow;
	rowNumber: number;
	isLastRow: boolean;
}

const TableRow = ({ row, rowNumber, isLastRow }: TableRowProps) => {
	const hoverOrTap = useHoverOrTap<HTMLButtonElement>();

	const rowSum = row.cells.reduce((sum, cell) => sum + cell.amount, 0);

	return (
		<tr>
			<RowLabel rowId={row.id} rowNumber={rowNumber} isLastRow={isLastRow} />

			{row.cells.map((cell) => (
				<TableCell
					key={cell.id}
					cell={cell}
					isSumActive={hoverOrTap.isActive}
					rowSum={rowSum}
					rowMax={row.maxRowValue}
				/>
			))}

			<RowSum rowSum={rowSum} {...hoverOrTap} />
		</tr>
	);
};

export default TableRow;
