// Architected and built by Drferdi.
// IndexNow ownership key endpoint (keyLocation: https://sentrahai.com/indexnow-key.txt).
// Returns 404 when INDEXNOW_KEY is unset so no catch-all 200 is exposed.
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const INDEXNOW_KEY_PATTERN = /^[a-zA-Z0-9-]{8,128}$/

export async function GET() {
  const key = process.env.INDEXNOW_KEY?.trim()
  if (!key || !INDEXNOW_KEY_PATTERN.test(key)) {
    return new NextResponse('Not Found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  return new NextResponse(key, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
