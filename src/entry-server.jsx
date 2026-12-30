/**
 * @file entry-server.jsx
 * @description SSG / SSR 服务端预渲染入口，由 scripts/prerender.mjs 在构建期调用。
 */

import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { createAppStore } from './store.js';
import App from './App.jsx';
import { ROUTE_META } from './routes.meta.js';
import { matchRouteMeta, normalizePath } from './utils/routeUtils.js';

export function render(url = '/') {
  const normalizedUrl = normalizePath(url);
  const { store } = createAppStore();

  const appHtml = renderToString(
    <StaticRouter location={normalizedUrl}>
      <App store={store} />
    </StaticRouter>
  );

  const meta = matchRouteMeta(normalizedUrl, ROUTE_META) || {
    title: 'ORI HUB — STAN SMITH 互动活动',
    description: 'adidas ORI HUB · ONE STAN FITS ALL 交互式 H5 体验。',
  };

  return {
    appHtml,
    preloadedState: store.getState(),
    meta,
    route: normalizedUrl,
  };
}
