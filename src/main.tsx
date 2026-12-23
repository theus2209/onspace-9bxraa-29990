import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Não foi encontrado o elemento de inicialização da Clara.');

createRoot(root).render(<StrictMode><App /></StrictMode>);
