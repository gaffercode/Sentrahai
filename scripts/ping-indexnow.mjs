#!/usr/bin/env node
/**
 * Submits all URLs from sentrahai.com/sitemap.xml to IndexNow (Bing, ChatGPT Search, Yandex).
 * Usage:
 *   INDEXNOW_KEY=<your-key> node scripts/ping-indexnow.mjs [--dry-run] [--host sentrahai.com]
 */
const key = process.env.INDEXNOW_KEY?.trim()
const dryRun = process.argv.includes('--dry-run')
const hostIdx = process.argv.indexOf('--host')
const host = hostIdx !== -1 && process.argv[hostIdx + 1] ? process.argv[hostIdx + 1] : 'sentrahai.com'

if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
  console.error('Missing or invalid INDEXNOW_KEY env var (expected 8-128 alphanumeric/hyphen chars).')
  process.exit(1)
}

const sitemapUrl = `https://${host}/sitemap.xml`
const sitemapRes = await fetch(sitemapUrl)
if (!sitemapRes.ok) {
  console.error(`Failed to fetch ${sitemapUrl}: HTTP ${sitemapRes.status}`)
  process.exit(1)
}

const xml = await sitemapRes.text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
if (urlList.length === 0) {
  console.error(`No <loc> entries found in ${sitemapUrl}`)
  process.exit(1)
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/indexnow-key.txt`,
  urlList,
}

if (dryRun) {
  console.log(JSON.stringify({ dryRun: true, host, urlCount: urlList.length, keyLocation: payload.keyLocation }, null, 2))
  process.exit(0)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted for ${host})`)
if (!res.ok) {
  console.error(await res.text())
  process.exit(1)
}
