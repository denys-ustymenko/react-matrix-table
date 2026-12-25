import { ErrorBoundary, getErrorMessage } from 'react-error-boundary';

import Hero from '@/features/matrix/components/Hero.tsx';
import { MatrixContextProvider } from '@/features/matrix/context/MatrixContextProvider.tsx';
import Button from '@/shared/ui/Button/Button.tsx';
import Card from '@/shared/ui/Card/Card.tsx';

function App() {
	return (
		<ErrorBoundary
			fallbackRender={({ error, resetErrorBoundary }) => (
				<div className='error-boundary'>
					<Card role='alert' className='error-boundary__card'>
						<div className='error-boundary__message'>
							<p>Something went wrong:</p>
							<pre>{getErrorMessage(error)}</pre>
						</div>
						<Button onClick={resetErrorBoundary}>Try again</Button>
					</Card>
				</div>
			)}>
			<MatrixContextProvider>
				<div className='app'>
					<Hero />
				</div>
			</MatrixContextProvider>
		</ErrorBoundary>
	);
}

export default App;
