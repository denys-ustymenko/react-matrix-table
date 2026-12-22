import Hero from '@/components/Hero.tsx';
import { HighlightContextProvider } from '@/context/HighlightContext/HighlightContextProvider.tsx';
import { MatrixContextProvider } from '@/context/MatrixContext/MatrixContextProvider.tsx';

function App() {
	return (
		<MatrixContextProvider>
			<HighlightContextProvider>
				<div className='app'>
					<Hero />
				</div>
			</HighlightContextProvider>
		</MatrixContextProvider>
	);
}

export default App;
