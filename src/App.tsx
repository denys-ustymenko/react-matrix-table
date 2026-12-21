import Hero from '@/components/Hero.tsx';
import { HighlightContextProvider } from '@/context/HighlightContext/HighlightContextProvider.tsx';
import { MatrixContextProvider } from '@/context/MatrixContext/MatrixContextProvider.tsx';
import { TableInitContextProvider } from '@/context/TableInitContext/TableInitContextProvider.tsx';

function App() {
	return (
		<TableInitContextProvider>
			<MatrixContextProvider>
				<HighlightContextProvider>
					<div className='app'>
						<Hero />
					</div>
				</HighlightContextProvider>
			</MatrixContextProvider>
		</TableInitContextProvider>
	);
}

export default App;
