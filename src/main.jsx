import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { initLanguage } from './i18n';

// Avval til yuklanadi, keyin sayt: shunda barcha matnlar birdaniga to'g'ri tilda chiqadi
initLanguage()
  .then(() => import('./App.jsx'))
  .then(({ default: App }) => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
