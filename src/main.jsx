import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';

const FUTURE = { v7_startTransition: true, v7_relativeSplatPath: true };
const app = (
  <StrictMode>
    <BrowserRouter future={FUTURE}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const root = document.getElementById('root');
// Pre-rendered pages hydrate; in `npm run dev` the root is empty and renders normally.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
