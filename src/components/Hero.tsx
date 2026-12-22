import InitializationForm from '@/components/InitializationForm/InitializationForm.tsx';
import Table from '@/components/Table/Table.tsx';
import { useIsMatrixInitialized } from '@/context/MatrixContext/hooks.ts';
import Card from '@/ui/Card/Card.tsx';

const Hero = () => {
	const isInitialized = useIsMatrixInitialized();

	return (
		<Card>
			<p>
				Set the matrix dimensions (R × C) and the number of cells (X) with
				values closest to the hovered cell to highlight, then generate a table
				filled with random three-digit numbers (100–999).
			</p>
			<p>
				Once generated, you can add new rows at the bottom, remove any row, and
				change cell value by 1. Hover over a row sum to switch its values to
				percentages with a heatmap.
			</p>

			{isInitialized ? <Table /> : <InitializationForm />}
		</Card>
	);
};

export default Hero;
