import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import { KvkCmsProvider } from './context/KvkCmsContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <KvkCmsProvider>
        <App />
      </KvkCmsProvider>
    </ErrorBoundary>
  </StrictMode>
);
