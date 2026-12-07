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

  assert.match(llms, /144\s+(?:standalone primary-care )?clinical topics/i, 'llms.txt must mention 144 clinical topics')
  assert.ok(llms.includes('https://orcid.org/0009-0003-3788-1307'), 'llms.txt must cite ORCID')
  assert.ok(llms.includes('https://medium.com/@drferdiiskandar'), 'llms.txt must cite Medium')
  assert.ok(llms.includes('https://drferdiiskandar.substack.com'), 'llms.txt must cite Substack')
  assert.ok(llms.includes('drferdiiskandar@sentrahai.com'), 'llms.txt must include contact email')

  // Enforce llmstxt.org v2 hygiene: every H2 section contains only markdown link list items
  const sections = llms.split(/^## /m).slice(1)
  assert.ok(sections.length >= 3, 'llms.txt should contain structured H2 link sections')
  for (const section of sections) {
    const bullets = section
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.startsWith('- '))
    assert.ok(bullets.length > 0, `H2 section in llms.txt must not be empty: ${section.slice(0, 40)}`)
    for (const bullet of bullets) {
      assert.match(
        bullet,
        /^- \[[^\]]+\]\((https?:\/\/|mailto:)[^)]+\)/,
        `Every H2 bullet in llms.txt must be a valid [Name](url) link: ${bullet}`
      )
    }
  }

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
    'buildDiseaseJsonLd',
    'slugifyDiseaseName',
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

test('all 144 Sentrapedia diseases produce unique slugs and valid MedicalCondition JSON-LD', async () => {
  const { DISEASES } = await import('../components/sentrapedia/diseases-data.ts')
  const seoMod = await import('../lib/seo.ts')

  assert.equal(DISEASES.length, 144, 'Expected exactly 144 clinical topics')

  const seen = new Set()
  for (const disease of DISEASES) {
    const slug = seoMod.slugifyDiseaseName(disease.nama)
    assert.ok(slug.length > 0, `Empty slug for disease #${disease.id}`)
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid URL slug: ${slug}`)
    assert.equal(seen.has(slug), false, `Duplicate slug detected: ${slug}`)
    seen.add(slug)
  }

  const sample = DISEASES[0]
  const sampleSlug = seoMod.slugifyDiseaseName(sample.nama)
  const graph = seoMod.buildDiseaseJsonLd({
    disease: sample,
    slug: sampleSlug,
    categoryName: sample.kategori,
  })

  const webPage = graph['@graph'].find((n) => n['@type'] === 'MedicalWebPage')
  const condition = graph['@graph'].find((n) => n['@type'] === 'MedicalCondition')
  const breadcrumb = graph['@graph'].find((n) => n['@type'] === 'BreadcrumbList')

  assert.ok(webPage, 'Missing MedicalWebPage node')
  assert.ok(condition, 'Missing MedicalCondition node')
  assert.ok(breadcrumb, 'Missing BreadcrumbList node')
  assert.equal(condition.code.codingSystem, 'ICD-10')
  assert.equal(condition.code.codeValue, sample.kode)
  assert.ok(Array.isArray(condition.signOrSymptom) && condition.signOrSymptom.length > 0)
  assert.equal(webPage.author['@id'], seoMod.FOUNDER_ID)
  assert.equal(webPage.publisher['@id'], seoMod.ORG_ID)
  assert.equal(Object.hasOwn(webPage, 'lastReviewed'), false, 'Do not infer a clinical review date')
  assert.equal(Object.hasOwn(webPage, 'dateModified'), false, 'Do not infer an editorial change date')

  const withDates = seoMod.buildDiseaseJsonLd({
    disease: sample,
    slug: sampleSlug,
    categoryName: sample.kategori,
    lastReviewed: '2025-01-01',
    dateModified: '2025-02-01',
  })['@graph'].find((n) => n['@type'] === 'MedicalWebPage')
  assert.equal(withDates.lastReviewed, '2025-01-01')
  assert.equal(withDates.dateModified, '2025-02-01')
  assert.equal(breadcrumb.itemListElement.length, 3)
})

test('app/sentrapedia/[slug]/page.tsx exports SSG hooks and sitemap includes all 144 disease URLs', async () => {
  const pagePath = path.join(repoRoot, 'app', 'sentrapedia', '[slug]', 'page.tsx')
  assert.ok(fs.existsSync(pagePath), 'Expected app/sentrapedia/[slug]/page.tsx to exist')

  const pageCode = fs.readFileSync(pagePath, 'utf8')
  assert.match(pageCode, /export\s+const\s+dynamicParams\s*=\s*false/, 'dynamicParams must be false for real 404s')
  assert.match(pageCode, /export\s+async\s+function\s+generateStaticParams/, 'Must export generateStaticParams')
  assert.match(pageCode, /export\s+async\s+function\s+generateMetadata/, 'Must export generateMetadata')

  const sitemapCode = fs.readFileSync(path.join(repoRoot, 'app', 'sitemap.ts'), 'utf8')
  assert.match(sitemapCode, /DISEASES\.map/, 'app/sitemap.ts must expand all DISEASES into sitemap entries')
  assert.match(sitemapCode, /\/sentrapedia\/\$\{getDiseaseSlug/, 'app/sitemap.ts must build /sentrapedia/<slug> URLs')
})

test('analytics stack enforces Zero-PHI GA4 settings, strict ID validation, and scoped OWASP CSP', () => {
  const analyticsCode = fs.readFileSync(path.join(repoRoot, 'components', 'Analytics.tsx'), 'utf8')
  assert.match(analyticsCode, /@vercel\/analytics\/next/, 'Must mount Vercel Web Analytics')
  assert.match(analyticsCode, /allow_google_signals:\s*false/, 'GA4 must disable Google Signals for healthcare privacy')
  assert.match(
    analyticsCode,
    /allow_ad_personalization_signals:\s*false/,
    'GA4 must disable ad personalization'
  )
  assert.match(analyticsCode, /restricted_data_processing:\s*true/, 'GA4 must enable restricted data processing')
  assert.match(analyticsCode, /anonymize_ip:\s*true/, 'GA4 must anonymize IPs')
  assert.match(analyticsCode, /NEXT_PUBLIC_GA_MEASUREMENT_ID/, 'GA4 must read ID from env var')
  assert.match(analyticsCode, /NEXT_PUBLIC_CLARITY_PROJECT_ID/, 'Clarity must read ID from env var')

  const nextConfigCode = fs.readFileSync(path.join(repoRoot, 'next.config.mjs'), 'utf8')
  assert.ok(nextConfigCode.includes('https://www.googletagmanager.com'), 'CSP must allow GTM/GA4 script origin')
  assert.ok(nextConfigCode.includes('https://www.google-analytics.com'), 'CSP must allow GA4 collect origin')
  assert.ok(nextConfigCode.includes('https://www.clarity.ms'), 'CSP must allow Clarity origin')
  assert.ok(nextConfigCode.includes("value: 'DENY'"), 'OWASP X-Frame-Options DENY must remain intact')
  assert.ok(nextConfigCode.includes("frame-ancestors 'none'"), 'CSP frame-ancestors none must remain intact')

  const indexNowPath = path.join(repoRoot, 'app', 'indexnow-key.txt', 'route.ts')
  assert.ok(fs.existsSync(indexNowPath), 'Expected app/indexnow-key.txt/route.ts to exist')
  const indexNowCode = fs.readFileSync(indexNowPath, 'utf8')
  assert.match(indexNowCode, /status:\s*404/, 'IndexNow key route must return 404 when INDEXNOW_KEY is unset')
  assert.match(indexNowCode, /INDEXNOW_KEY/, 'IndexNow key route must read INDEXNOW_KEY from env')
})

test('Sentrapedia scope copy does not assign blanket FKTP competency', () => {
  for (const file of [
    'app/sentrapedia/page.tsx',
    'app/sentrapedia/[slug]/page.tsx',
    'app/sentrapedia/opengraph-image.tsx',
    'components/sentrapedia/data.ts',
    'components/sentra-agent-node-graph.tsx',
    'lib/seo.ts',
    'public/llms.txt',
    'public/llms-full.txt',
  ]) {
    const code = fs.readFileSync(path.join(repoRoot, file), 'utf8')
    assert.doesNotMatch(code, /SKDI[^\n]{0,32}\b4A\b|Tuntas di FKTP/i, file)
  }
})
