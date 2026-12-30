import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/exo-2/wght.css';
import '@fontsource-variable/golos-text/wght.css';
import './styles.css';
import { App } from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// После сборки страница уже содержит готовый HTML, при разработке корень пуст.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
