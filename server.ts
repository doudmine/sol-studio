import { createRequestHandler, RouterContextProvider } from 'react-router';
import * as serverBuild from 'virtual:react-router/server-build';
import { envContext } from './app/lib/storefront';

/**
 * Runtime-agnostic Web fetch entry. The same handler can be hosted on Oxygen,
 * Cloudflare Workers, or a Node adapter — no deployment-specific imports.
 */
export default {
  async fetch(request: Request, env: Env, executionContext: ExecutionContext): Promise<Response> {
    const routerContext = new RouterContextProvider();
    routerContext.cache = await caches.open('sol-storefront-v1');
    routerContext.env = env;
    routerContext.set(envContext, env);
    routerContext.waitUntil = executionContext.waitUntil.bind(executionContext);

    const handleRequest = createRequestHandler(serverBuild, import.meta.env.MODE);
    return handleRequest(request, routerContext as never);
  },
};
