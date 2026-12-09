import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

test('Vite serves the portfolio entry and transforms its React module', async () => {
  const server = await createServer({
    server: {
      host: '127.0.0.1',
      port: 0,
      strictPort: true,
    },
  });

  try {
    await server.listen();
    const address = server.httpServer.address();
    assert.ok(address && typeof address !== 'string');

    const baseUrl = `http://127.0.0.1:${address.port}`;
    const pageResponse = await fetch(`${baseUrl}/`);
    assert.equal(pageResponse.status, 200);
    assert.match(await pageResponse.text(), /src="\/src\/index\.tsx"/);

    const moduleResponse = await fetch(`${baseUrl}/src/index.tsx`);
    assert.equal(moduleResponse.status, 200);
    assert.match(await moduleResponse.text(), /RouterProvider/);

    const appResponse = await fetch(`${baseUrl}/src/App.tsx`);
    assert.equal(appResponse.status, 200);
    assert.match(await appResponse.text(), /new Lenis/);
  } finally {
    await server.close();
  }
});
