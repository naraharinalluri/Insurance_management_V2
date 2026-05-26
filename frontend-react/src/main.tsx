import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initFdc3Agent } from '@/core/fdc3/fdc3-agent.mock';
import App from './App.tsx';
import './styles/tokens.css';
import './styles/index.scss';

initFdc3Agent();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
