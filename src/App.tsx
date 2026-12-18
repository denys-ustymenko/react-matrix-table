import InitializationForm from '@/components/InitializationForm/InitializationForm.tsx';
import { TableParamsContextProvider } from '@/context/TableParamsContext.tsx';
import Card from '@/ui/Card/Card.tsx';

function App() {
	return (
		<TableParamsContextProvider>
			<div className='app'>
				<Card>
					<p>
						Set the matrix dimensions (M × N) and the number of cells (X) with
						values closest to the hovered cell to highlight, then generate a
						table filled with random three-digit numbers (100–999).
					</p>
					<p>
						Once generated, you can add new rows at the bottom, remove any row,
						and click a cell to increase its value by 1. Hover over a row sum to
						switch its values to percentages with a heatmap.
					</p>

					<InitializationForm />
				</Card>
			</div>
		</TableParamsContextProvider>
	);
}

export default App;
