import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '..')

const EMOJI_PATTERN = /\p{Extended_Pictographic}/u
const PLACEHOLDER_PATTERN = /\b(TODO|TBD|FIXME|LOREM IPSUM|example\.com)\b/i

test('verification files live in public/ with exact tokens and are removed from app/', () => {
  const googlePublic = path.join(repoRoot, 'public', 'google22238cc24e0d1002.html')
  const tiktokPublic = path.join(
    repoRoot,
    'public',
    'privacy',
    'tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt'
  )
  const googleApp = path.join(repoRoot, 'app', 'google22238cc24e0d1002.html')
  const tiktokApp = path.join(
    repoRoot,
    'app',
    'privacy',
    'tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt'
  )

  assert.ok(fs.existsSync(googlePublic), 'Expected public/google22238cc24e0d1002.html to exist')
  assert.ok(
    fs.existsSync(tiktokPublic),
    'Expected public/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt to exist'
  )
  assert.equal(fs.existsSync(googleApp), false, 'Expected app/google22238cc24e0d1002.html removed')
  assert.equal(
    fs.existsSync(tiktokApp),
    false,
    'Expected app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt removed'
  )

  assert.equal(
    fs.readFileSync(googlePublic, 'utf8').trim(),
    'google-site-verification: google22238cc24e0d1002.html'
  )
  assert.equal(
    fs.readFileSync(tiktokPublic, 'utf8').trim(),
    'tiktok-developers-site-verification=DlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk'
  )
})

test('public/llms.txt and public/llms-full.txt exist and satisfy formatting and content gates', () => {
  const llmsPath = path.join(repoRoot, 'public', 'llms.txt')
  const llmsFullPath = path.join(repoRoot, 'public', 'llms-full.txt')

  assert.ok(fs.existsSync(llmsPath), 'Expected public/llms.txt to exist')
  assert.ok(fs.existsSync(llmsFullPath), 'Expected public/llms-full.txt to exist')

  const llms = fs.readFileSync(llmsPath, 'utf8')
  const llmsFull = fs.readFileSync(llmsFullPath, 'utf8')

  assert.ok(
    llms.startsWith('# Sentra Healthcare AI (Sentraverse)'),
    'llms.txt must start with canonical H1 title'
  )
  assert.match(llms, /^> .+/m, 'llms.txt must contain a blockquote summary')
  assert.equal(EMOJI_PATTERN.test(llms), false, 'llms.txt must not contain emojis')
  assert.equal(EMOJI_PATTERN.test(llmsFull), false, 'llms-full.txt must not contain emojis')
  assert.equal(PLACEHOLDER_PATTERN.test(llms), false, 'llms.txt must not contain placeholders')
  assert.equal(
    PLACEHOLDER_PATTERN.test(llmsFull),
    false,
    'llms-full.txt must not contain placeholders'
  )

  const requiredRoutes = [
    'https://sentrahai.com/',
    'https://sentrahai.com/story',
    'https://sentrahai.com/asisten-medis',
    'https://sentrahai.com/sentrapedia',
    'https://sentrahai.com/ekosistem',
    'https://sentrahai.com/sentrawiki',
    'https://sentrahai.com/insights',
    'https://sentrahai.com/privacy',
    'https://sentrahai.com/terms',
  ]
  for (const route of requiredRoutes) {
    assert.ok(
      llms.includes(`(${route})`),
      `llms.txt must include markdown link to ${route}`
    )
  }

  assert.match(llms, /144\s+.*SKDI/i, 'llms.txt must mention 144 SKDI 4A scope')
  assert.ok(llms.includes('https://orcid.org/0009-0003-3788-1307'), 'llms.txt must cite ORCID')
  assert.ok(llms.includes('https://medium.com/@drferdiiskandar'), 'llms.txt must cite Medium')
  assert.ok(llms.includes('https://drferdiiskandar.substack.com'), 'llms.txt must cite Substack')
  assert.ok(llms.includes('drferdiiskandar@sentrahai.com'), 'llms.txt must include contact email')

  // Verify llms-full.txt covers all 12 FAQ items and key sections
  assert.match(llmsFull, /Q12\./, 'llms-full.txt must include all 12 FAQ entries')
  assert.ok(llmsFull.includes('Zero PHI in Logs'), 'llms-full.txt must document Zero PHI policy')
})

test('app/robots.ts covers AI search bots, disallows /api/, blocks scrapers, and sets sitemap', () => {
  const robotsPath = path.join(repoRoot, 'app', 'robots.ts')
  assert.ok(fs.existsSync(robotsPath), 'Expected app/robots.ts to exist')

  const code = fs.readFileSync(robotsPath, 'utf8')
  for (const bot of [
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Applebot',
    'GPTBot',
    'ClaudeBot',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'Bytespider',
  ]) {
    assert.ok(code.includes(`'${bot}'`), `app/robots.ts must configure ${bot}`)
  }

  assert.equal(code.includes('anthropic-ai'), false, 'Legacy anthropic-ai must be removed')
  assert.ok(code.includes("'/api/'"), 'app/robots.ts must disallow /api/')
  assert.ok(
    code.includes("sitemap: 'https://sentrahai.com/sitemap.xml'"),
    'app/robots.ts must declare canonical sitemap URL'
  )
})

test('lib/seo.ts exports exact symbols and enforces clean #founder / #organization graph', async () => {
  const seoMod = await import('../lib/seo.ts')

  const expectedExports = [
    'SITE_URL',
    'SITE_NAME',
    'ORG_ID',
    'FOUNDER_ID',
    'WEBSITE_ID',
    'SOFTWARE_ID',
    'buildPageMetadata',
    'buildOrganizationGraph',
    'buildBreadcrumbJsonLd',
    'buildWebPageJsonLd',
    'buildAboutPageJsonLd',
    'buildSentrapediaJsonLd',
    'buildSentraWikiJsonLd',
    'buildEkosistemJsonLd',
    'buildInsightsJsonLd',
  ].sort()

  assert.deepEqual(Object.keys(seoMod).sort(), expectedExports)

  const orgGraph = seoMod.buildOrganizationGraph()
  assert.equal(orgGraph['@context'], 'https://schema.org')
  assert.ok(Array.isArray(orgGraph['@graph']), 'Organization graph must have @graph array')

  const orgNode = orgGraph['@graph'].find((n) => n['@id'] === seoMod.ORG_ID)
  const founderNode = orgGraph['@graph'].find((n) => n['@id'] === seoMod.FOUNDER_ID)
  const softwareNode = orgGraph['@graph'].find((n) => n['@id'] === seoMod.SOFTWARE_ID)

  assert.ok(orgNode, 'Expected #organization node')
  assert.ok(founderNode, 'Expected #founder node')
  assert.ok(softwareNode, 'Expected #software node')

  assert.ok(
    orgNode.sameAs.includes('https://linkedin.com/company/sentra-ai'),
    '#organization sameAs must include company LinkedIn'
  )
  assert.ok(
    orgNode.sameAs.includes('https://github.com/gaffercode/Sentrahai'),
    '#organization sameAs must include Sentrahai GitHub repo'
  )
  assert.equal(
    founderNode.sameAs.includes('https://linkedin.com/company/sentra-ai'),
    false,
    '#founder must NOT include company LinkedIn URL'
  )
  assert.ok(
    founderNode.sameAs.includes('https://orcid.org/0009-0003-3788-1307'),
    '#founder must include ORCID profile'
  )
  assert.equal(softwareNode.offers.price, '0')
  assert.equal(softwareNode.offers.priceCurrency, 'IDR')

  const meta = seoMod.buildPageMetadata({
    title: 'Test Page',
    description: 'Test description',
    path: '/test',
  })
  assert.equal(meta.alternates?.canonical, '/test')
  assert.equal(meta.openGraph?.locale, 'id_ID')
  assert.equal(meta.twitter?.card, 'summary_large_image')

  const aboutGraph = seoMod.buildAboutPageJsonLd()
  assert.equal(
    aboutGraph['@graph'].some((n) => n['@type'] === 'Person'),
    false,
    'AboutPage graph must reference #founder via @id without duplicating Person'
  )

  const sentrapediaGraph = seoMod.buildSentrapediaJsonLd({ diseaseCount: 144, categoryCount: 14 })
  assert.ok(sentrapediaGraph['@graph'].some((n) => n['@type'] === 'Dataset'))

  const wikiGraph = seoMod.buildSentraWikiJsonLd()
  assert.ok(wikiGraph['@graph'].some((n) => n['@type'] === 'TechArticle'))

  const ekosistemGraph = seoMod.buildEkosistemJsonLd([
    { name: 'AADI', domain: 'Diagnostics', desc: 'Diagnostic engine' },
  ])
  assert.ok(ekosistemGraph['@graph'].some((n) => n['@type'] === 'ItemList'))

  const insightsGraph = seoMod.buildInsightsJsonLd([
    {
      title: 'Sample',
      description: 'Desc',
      date: '2026-06-11',
      href: 'https://medium.com/@drferdiiskandar/sample',
      image: 'https://sentrahai.com/opengraph-image',
      category: 'Clinical Trajectory',
    },
  ])
  assert.ok(insightsGraph['@graph'].some((n) => n['@type'] === 'ItemList'))
})

test('app/not-found.tsx exists and contains primary recovery links', () => {
  const notFoundPath = path.join(repoRoot, 'app', 'not-found.tsx')
  assert.ok(fs.existsSync(notFoundPath), 'Expected app/not-found.tsx to exist')

  const code = fs.readFileSync(notFoundPath, 'utf8')
  for (const href of ['/', '/sentrapedia', '/ekosistem', '/story', '/insights']) {
    assert.ok(code.includes(`'${href}'`) || code.includes(`"${href}"`), `Missing recovery link ${href}`)
  }
  assert.match(code, /<h1[\s>]/, 'app/not-found.tsx must render an h1 heading')
})
