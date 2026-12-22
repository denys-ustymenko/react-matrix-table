import Hero from '@/features/matrix/components/Hero.tsx';
import { MatrixContextProvider } from '@/features/matrix/context/MatrixContextProvider.tsx';

function App() {
	return (
		<MatrixContextProvider>
			<div className='app'>
				<Hero />
			</div>
		</MatrixContextProvider>
	);
}

export default App;
