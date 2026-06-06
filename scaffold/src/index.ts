// __SITE_ID__ — PWS site Worker
// Built on @pws/sdk. Customize blocks, plugins, and routes below.

import { Hono } from 'hono';
// TODO: import from @pws/sdk once published
// import { SiteDO, SessionDO, serveSitePage, buildAdminRoutes } from '@pws/sdk';

const app = new Hono();

app.get('/healthz', (c) => c.json({ ok: true, site: '__SITE_ID__', ts: Date.now() }));

// TODO: Mount SDK routes (admin, pages, forms, agent, media)
// app.route('/admin', buildAdminRoutes());
// app.get('/*', servePages);

app.get('/*', (c) => c.text('__SITE_ID__ — coming soon. Template: church'));

export default app;
