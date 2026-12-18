import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { headHtml } from './seo';

export function render(url) {
  return renderToString(
    <StaticRouter location={url} future={{ v7_relativeSplatPath: true }}>
      <App />
    </StaticRouter>
  );
}
export { headHtml };
