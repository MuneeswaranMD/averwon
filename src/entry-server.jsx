// Server entry used only at build time by scripts/prerender.js.
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.jsx';
import { SITE_URL, buildSchemas, formatTitle } from './hooks/useSEO';

export function render(url) {
  globalThis.__SEO__ = null;
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk;
        done();
      },
      final(done) {
        const seo = globalThis.__SEO__;
        resolve({
          html,
          seo: seo && {
            ...seo,
            title: seo.title && formatTitle(seo.title),
            canonical: seo.canonical || `${SITE_URL}${url === '/' ? '' : url}`,
            schemas: buildSchemas(seo.schema, seo.breadcrumbs),
          },
        });
        done();
      },
    });

    const { pipe } = renderToPipeableStream(
      <AppShell Router={StaticRouter} routerProps={{ location: url }} />,
      {
        progressiveChunkSize: Infinity,
        // Wait for lazy pages, so the HTML holds the page and not the spinner.
        onAllReady: () => pipe(sink),
        onShellError: reject,
        onError: reject,
      },
    );
  });
}
