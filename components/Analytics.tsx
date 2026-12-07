// Architected and built by Drferdi.
// Privacy-hardened analytics stack (Zero PHI): Vercel Web Analytics, GA4, and optional Microsoft Clarity.
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import Script from 'next/script'

const GA_ID_PATTERN = /^G-[A-Z0-9]{6,20}$/i
const CLARITY_ID_PATTERN = /^[a-z0-9]{6,20}$/i

export function parseGaMeasurementId(raw?: string): string | null {
  const value = raw?.trim()
  if (!value || !GA_ID_PATTERN.test(value)) return null
  return value.toUpperCase()
}

export function parseClarityProjectId(raw?: string): string | null {
  const value = raw?.trim()
  if (!value || !CLARITY_ID_PATTERN.test(value)) return null
  return value
}

export default function SiteAnalytics() {
  const gaId = parseGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)
  const clarityId = parseClarityProjectId(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID)

  return (
    <>
      <VercelAnalytics />

      {gaId ? (
        <>
          <Script
            id="ga4-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-config" strategy="afterInteractive">
            {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', {
  anonymize_ip: true,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  restricted_data_processing: true,
  send_page_view: true
});
            `.trim()}
          </Script>
        </>
      ) : null}

      {clarityId ? (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${clarityId}");
          `.trim()}
        </Script>
      ) : null}
    </>
  )
}
