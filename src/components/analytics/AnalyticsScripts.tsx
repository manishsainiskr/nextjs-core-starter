'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { env } from '@/config/env';
import { featureFlags } from '@/config/features';
import { trackPageView } from '@/lib/analytics';
import { getConsentPreferences, subscribeConsent } from '@/lib/analytics/consent';

export function AnalyticsScripts() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedRef = useRef<string>('');
  const [hasAnalyticsConsent, setHasAnalyticsConsent] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      if (!featureFlags.cookieConsent) {
        setHasAnalyticsConsent(true);
        return;
      }
      setHasAnalyticsConsent(Boolean(getConsentPreferences()?.analytics));
    };

    syncConsent();
    return subscribeConsent(syncConsent);
  }, []);

  useEffect(() => {
    if (!featureFlags.analytics || !hasAnalyticsConsent) {
      return;
    }
    const query = searchParams.toString();
    const fullPath = query ? `${pathname}?${query}` : pathname;
    if (lastTrackedRef.current === fullPath) {
      return;
    }
    lastTrackedRef.current = fullPath;
    trackPageView(fullPath, document.title);
  }, [pathname, searchParams, hasAnalyticsConsent]);

  if (!featureFlags.analytics || !hasAnalyticsConsent) {
    return null;
  }

  return (
    <>
      {env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      ) : null}

      {env.NEXT_PUBLIC_GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${env.NEXT_PUBLIC_GTM_ID}');`}
        </Script>
      ) : null}
    </>
  );
}
