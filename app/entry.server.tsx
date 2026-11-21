import { renderToReadableStream } from 'react-dom/server';
import { ServerRouter, type EntryContext } from 'react-router';
import { isbot } from 'isbot';

/** Web-standard SSR entry — works in Workerd/Oxygen, Cloudflare Workers or a Node adapter. */
export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
): Promise<Response> {
  if (request.method.toUpperCase() === 'HEAD') {
    return new Response(null, { status: responseStatusCode, headers: responseHeaders });
  }

  const userAgent = request.headers.get('user-agent');
  const waitForAll = Boolean(userAgent && isbot(userAgent)) || routerContext.isSpaMode;

  const stream = await renderToReadableStream(
    <ServerRouter context={routerContext} url={request.url} />,
    {
      onError(error: unknown) {
        responseStatusCode = 500;
        console.error(error);
      },
    },
  );
  if (waitForAll) await stream.allReady;

  responseHeaders.set('Content-Type', 'text/html');
  return new Response(stream, { status: responseStatusCode, headers: responseHeaders });
}
