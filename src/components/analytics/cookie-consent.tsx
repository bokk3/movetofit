'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const CONSENT_KEY = 'analytics-consent';

export type ConsentStatus = 'pending' | 'accepted' | 'declined';

export function getConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') return 'pending';
  const stored = localStorage.getItem(CONSENT_KEY);
  if (stored === 'accepted' || stored === 'declined') return stored;
  return 'pending';
}

export function setConsentStatus(status: 'accepted' | 'declined'): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CONSENT_KEY, status);
}

interface CookieConsentProps {
  onConsentChange?: (status: ConsentStatus) => void;
}

export function CookieConsent({ onConsentChange }: CookieConsentProps) {
  const [status, setStatus] = useState<ConsentStatus>('pending');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentStatus = getConsentStatus();
    setStatus(currentStatus);
    setIsVisible(currentStatus === 'pending');
  }, []);

  const handleAccept = () => {
    setConsentStatus('accepted');
    setStatus('accepted');
    setIsVisible(false);
    onConsentChange?.('accepted');
  };

  const handleDecline = () => {
    setConsentStatus('declined');
    setStatus('declined');
    setIsVisible(false);
    onConsentChange?.('declined');
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 shadow-lg"
    >
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <h2 id="cookie-consent-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Cookie Consent
          </h2>
          <p id="cookie-consent-description" className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            We use cookies and analytics to understand how visitors interact with our website. 
            This helps us improve your experience. You can accept or decline analytics tracking.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDecline}
            className="text-sm"
          >
            Decline
          </Button>
          <Button
            size="sm"
            onClick={handleAccept}
            className="text-sm bg-rose-500 hover:bg-rose-600 text-white"
          >
            Accept
          </Button>
        </div>
        <button
          onClick={handleDecline}
          className="absolute top-2 right-2 sm:hidden p-1 text-zinc-500 hover:text-zinc-700"
          aria-label="Close cookie consent banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
