import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';

(window as Window & { __MALI_MOUNTED__?: boolean }).__MALI_MOUNTED__ = true;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);

requestAnimationFrame(() => document.documentElement.classList.remove('mali-js'));
