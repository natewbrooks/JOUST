import { lazy, Suspense, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './global.css';
import HomePage from './ui/HomePage.jsx';
import { ModalProvider } from './contexts/ModalContext.jsx';

// The game starts as soon as App loads, and browsers block audio until a click,
// so App loads after the player presses Play
const App = lazy(() => import('./App.jsx'));

function Root() {
	const [playing, setPlaying] = useState(false);
	if (!playing) return <HomePage onPlay={() => setPlaying(true)} />;
	return (
		<Suspense fallback={null}>
			<App />
		</Suspense>
	);
}

// We're using React only for UI rendering
// The game logic runs independently of React
createRoot(document.getElementById('root')).render(
	<ModalProvider>
		<Root />
	</ModalProvider>
);
