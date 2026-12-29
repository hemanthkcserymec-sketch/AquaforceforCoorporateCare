import type { Request as ExpressRequest, Response as ExpressResponse, RequestHandler } from 'express';

export interface NextResponseInit {
  status?: number;
  headers?: Record<string, string>;
}

export const NextResponse = {
  json(data: unknown, init?: NextResponseInit): Response {
    const headers = new Headers(init?.headers || {});
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    return new Response(JSON.stringify(data), {
      status: init?.status ?? 200,
      headers,
    });
  },
  redirect(url: string | URL, status = 307): Response {
    return Response.redirect(url.toString(), status);
  },
};

export type NextHandler = (
  req: Request,
  context: { params: Promise<Record<string, string>> }
) => Promise<Response> | Response;

export function adaptNextHandler(handler: NextHandler): RequestHandler {
  return async (req: ExpressRequest & { rawBody?: Buffer }, res: ExpressResponse) => {
    try {
      const protocol = req.protocol || 'http';
      const host = req.get('host') || 'localhost:4000';
      const fullUrl = `${protocol}://${host}${req.originalUrl}`;

      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (typeof v === 'string') {
          headers.set(k, v);
        } else if (Array.isArray(v)) {
          headers.set(k, v.join(', '));
        }
      }

      let bodyInit: BodyInit | undefined;
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        if (req.rawBody && req.rawBody.length > 0) {
          bodyInit = new Uint8Array(req.rawBody);
        } else if (req.body !== undefined) {
          bodyInit = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
          if (!headers.has('content-type')) {
            headers.set('content-type', 'application/json');
          }
        }
      }

      const webReq = new Request(fullUrl, {
        method: req.method,
        headers,
        body: bodyInit,
      });

      const paramsCopy: Record<string, string> = {};
      for (const [k, v] of Object.entries(req.params || {})) {
        paramsCopy[k] = String(v);
      }

      const webRes = await handler(webReq, { params: Promise.resolve(paramsCopy) });
      res.status(webRes.status);
      webRes.headers.forEach((value, key) => {
        if (key.toLowerCase() !== 'content-encoding' && key.toLowerCase() !== 'transfer-encoding') {
          res.setHeader(key, value);
        }
      });

      const buf = Buffer.from(await webRes.arrayBuffer());
      res.send(buf);
    } catch (err: any) {
      console.error('[NextAdapter Error]', req.originalUrl, err);
      if (!res.headersSent) {
        res.status(500).json({ error: err?.message || 'Internal Server Error' });
      }
    }
  };
}
