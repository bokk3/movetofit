'use client';

import { useEffect, useState, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CookieConsent, getConsentStatus, type ConsentStatus } from './cookie-consent';

// Custom event tracking function
export function trackEvent(eventName: string, properties?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  
  const consent = getConsentStatus();
  if (consent !== 'accepted') return;

  // Vercel Analytics track function
  if (typeof window !== 'undefined' && (window as unknown as { va?: (event: string, props?: Record<string, unknown>) => void }).va) {
    (window as unknown as { va: (event: string, props?: Record<string, unknown>) => void }).va('event', { name: eventName, ...properties });
  }
}

// Pre-defined event trackers for common interactions
export const analyticsEvents = {
  ctaClick: (ctaName: string, location: string) => {
    trackEvent('cta_click', { cta_name: ctaName, location });
  },
  formSubmission: (formName: string, success: boolean) => {
    trackEvent('form_submission', { form_name: formName, success });
  },
  navigationClick: (destination: string) => {
    trackEvent('navigation_click', { destination });
  },
  galleryImageView: (imageId: string) => {
    trackEvent('gallery_image_view', { image_id: imageId });
  },
  classCardExpand: (className: string) => {
    trackEvent('class_card_expand', { class_name: className });
  },
};

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>('pending');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setConsentStatus(getConsentStatus());
  }, []);

  const handleConsentChange = useCallback((status: ConsentStatus) => {
    setConsentStatus(status);
  }, []);

  // Only render analytics if consent is accepted
  const shouldTrack = isClient && consentStatus === 'accepted';

  return (
    <>
      {children}
      {shouldTrack && <Analytics />}
      {isClient && <CookieConsent onConsentChange={handleConsentChange} />}
    </>
  );
}
