import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import { App } from './App';
import { initAnalytics } from './lib/analytics';
import { preloadCurrentRoute } from './routes/preloadRoute';

initAnalytics();

async function mountApp() {
  await preloadCurrentRoute(window.location.pathname);

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
}

mountApp();
