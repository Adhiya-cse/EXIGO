import type { Config } from '@netlify/functions'

export default async (request: Request) => {
  const baseUrl = Netlify.env.get('VITE_API_BASE_URL')?.trim()
  if (!baseUrl) {
    return Response.json({ error: 'EXIGO backend is not configured.' }, { status: 503 })
  }

  const { pathname } = new URL(request.url)

  try {
    const upstream = await fetch(`${baseUrl.replace(/\/+$/, '')}${pathname}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: await request.arrayBuffer(),
      redirect: 'error',
      signal: AbortSignal.timeout(55_000)
    })

    return Response.json(await upstream.json(), { status: upstream.status })
  } catch {
    return Response.json({ error: 'Unable to connect to EXIGO backend.' }, { status: 502 })
  }
}

export const config: Config = {
  path: ['/api/analyze', '/api/finalize'],
  method: 'POST'
}
