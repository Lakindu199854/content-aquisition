import { type NextRequest } from 'next/server';
import crypto from 'node:crypto';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function HEAD(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

export async function OPTIONS(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  return handler(req, params);
}

async function handler(req: NextRequest, reqParams: Promise<{ path: string[] }>) {
  if (process.env.NODE_ENV === 'production') {
    return new Response(null, { status: 404 });
  }

  try {
    const requestId = crypto.randomBytes(8).toString('hex');
    const apiUrl = await makeServiceUrl(req, reqParams);
    const headers = makeHeaders(req);

    console.log(`Proxy Req: ${requestId} ${req.method} ${apiUrl.toString()}`);

    const body = req.body ? await req.text() : undefined;

    const res = await fetch(apiUrl, {
      headers: headers,
      method: req.method,
      body: body,
      cache: 'no-store',
      mode: req.mode as RequestMode,
      credentials: req.credentials as RequestCredentials,
    });

    console.log(`Proxy Res: ${requestId} ${res.status} ${apiUrl.toString()}`);

    return new Response(await res.text(), {
      status: res.status,
      headers: {
        'Content-Type': res.headers.get('content-type') || 'application/json',
      },
    });
  } catch (e: any) {
    console.error(e.message);
    return new Response(e.message, { status: 500 });
  }
}

function makeCookie(cookies: Record<string, string | undefined>) {
  return (
    Object.entries(cookies)
      // eslint-disable-next-line no-unused-vars
      .filter(([_, value]) => value)
      .map(([key, value]) => `${key}=${value}`)
      .join('; ')
  );
}

async function makeServiceUrl(req: NextRequest, reqParams: Promise<{ path: string[] }>) {
  // Decide what goes here.
  const url = new URL('http://localhost:5001/');
  url.pathname = (await reqParams).path.join('/');
  url.search = req.nextUrl.searchParams.toString();
  return url;
}

function makeHeaders(req: NextRequest) {
  const cookies = makeCookie({
    '__Secure-next-auth.session-token': req.cookies.get('next-auth.session-token')?.value,
    '__Secure-next-auth.next-auth.callback-url': req.cookies.get('next-auth.next-auth.callback-url')?.value,
    '__Secure-next-auth.csrf-token': req.cookies.get('next-auth.csrf-token')?.value,
  });
  const headers = new Headers({
    'Content-Type': req.headers.get('content-type') || 'application/json',
    Cookie: cookies,
    Agent: 'PrimeAGAppFrontendProxy/1.0',
    Authorization: 'Bearer ' + req.cookies.get('_token')?.value || '',
  });

  console.log(headers);

  return headers;
}
