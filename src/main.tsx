import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/black-ops-one/400.css';
import '@fontsource/changa/600.css';
import '@fontsource/changa/700.css';
import App from './App';
import { GameProvider } from './context/GameContext';
import './styles.css';
createRoot(document.getElementById('root')!).render(<StrictMode><GameProvider><App /></GameProvider></StrictMode>);
