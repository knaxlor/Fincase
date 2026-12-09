import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { PlayerNameProvider } from './context/PlayerNameContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PlayerNameProvider>
      <App />
    </PlayerNameProvider>
  </StrictMode>,
);
