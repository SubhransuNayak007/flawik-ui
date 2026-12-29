#!/usr/bin/env node
/**
 * Flawik unified MCP server entry point.
 * Serves stdio by default; set TRANSPORT=http for stateless Streamable HTTP on 127.0.0.1.
 * Logs go strictly to stderr so stdout remains clean JSON-RPC in stdio mode.
 */
import { createMcpExpressApp } from '@modelcontextprotocol/express';
import { toNodeHandler } from '@modelcontextprotocol/node';
import { createMcpHandler } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer, SERVER_NAME, SERVER_VERSION } from './server.js';

export { createServer, SERVER_NAME, SERVER_VERSION } from './server.js';

if (process.env.TRANSPORT === 'http') {
  const host = process.env.HOST ?? '127.0.0.1';
  const allowedHosts = process.env.ALLOWED_HOSTS
    ? process.env.ALLOWED_HOSTS.split(',').map((h) => h.trim()).filter(Boolean)
    : undefined;
  const app = createMcpExpressApp(allowedHosts ? { host, allowedHosts } : { host });
  const handler = createMcpHandler(createServer);
  const nodeHandler = toNodeHandler(handler);

  app.all('/mcp', (req, res) => {
    void nodeHandler(req, res, req.body);
  });

  const port = Number(process.env.PORT ?? 3100);
  app.listen(port, host, () => {
    console.error(`${SERVER_NAME} v${SERVER_VERSION} listening on http://${host}:${port}/mcp`);
  });
} else {
  serveStdio(createServer);
  console.error(`${SERVER_NAME} v${SERVER_VERSION} running on stdio`);
}
