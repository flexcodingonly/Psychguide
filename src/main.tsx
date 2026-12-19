import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

if (typeof document !== 'undefined') {
  const activateDeferredFonts = () => {
    document.querySelectorAll<HTMLLinkElement>('link[data-async-font="true"]').forEach((link) => {
      if (link.media !== 'all') {
        link.media = 'all';
      }
    });
  };
  queueMicrotask(activateDeferredFonts);

  const registerWebMcp = () => {
    void import('./utils/webMcp.ts').then((m) => m.initWebMcpTools()).catch(() => {});
  };
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => setTimeout(registerWebMcp, 0));
  } else {
    setTimeout(registerWebMcp, 0);
  }
}
