import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';

export { pages, notFound } from './seo';

export const base = import.meta.env.BASE_URL;

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
