'use client';

import React from 'react';
import { useLanguage } from '@/components/language-provider';
import { AstreaLogo } from '@/components/astrea-logo';

function BrandMark() {
  return (
    <div className="relative h-24 w-24 mx-auto splash-logo-in">
      <AstreaLogo className="h-full w-full drop-shadow-[0_0_24px_rgba(249,115,22,0.35)]" dotColor="#0B1A13" />
    </div>
  );
}

function WalkingLogLoader({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: 160, height: 58 }}>
        {/* Wooden log */}
        <svg
          width="160"
          height="26"
          viewBox="0 0 160 26"
          className="absolute bottom-0 left-0"
        >
          <defs>
            <linearGradient id="splashLogGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B07C46" />
              <stop offset="100%" stopColor="#7A4B26" />
            </linearGradient>
          </defs>
          <rect x="2" y="4" width="156" height="16" rx="8" fill="url(#splashLogGrad)" />
          <ellipse cx="10" cy="12" rx="8" ry="8.5" fill="#8B5A2B" stroke="#5C3A1A" strokeWidth="1" />
          <ellipse cx="150" cy="12" rx="8" ry="8.5" fill="#8B5A2B" stroke="#5C3A1A" strokeWidth="1" />
          <circle cx="10" cy="12" r="2.5" fill="#5C3A1A" opacity="0.6" />
          <circle cx="150" cy="12" r="2.5" fill="#5C3A1A" opacity="0.6" />
          <path d="M20 8 Q80 4 140 8" stroke="#5C3A1A" strokeWidth="1" fill="none" opacity="0.45" />
          <path d="M20 16 Q80 20 140 16" stroke="#5C3A1A" strokeWidth="1" fill="none" opacity="0.45" />
        </svg>

        {/* Walking figure, bounces back and forth along the log */}
        <div
          className="splash-walker absolute bottom-[15px] left-2"
          style={{ width: 20, height: 34 }}
        >
          <svg width="20" height="34" viewBox="0 0 20 34" overflow="visible">
            {/* back arm */}
            <rect
              x="8.2"
              y="10"
              width="2"
              height="9"
              rx="1"
              fill="#CBD5E1"
              className="splash-arm-back"
            />
            {/* back leg */}
            <rect
              x="8.2"
              y="20"
              width="2.2"
              height="11"
              rx="1"
              fill="#F8FAFC"
              className="splash-leg-back"
            />
            {/* torso */}
            <rect x="6.5" y="10" width="7" height="12" rx="2.5" fill="#F97316" />
            {/* head */}
            <circle cx="10" cy="5.5" r="4.2" fill="#F8FAFC" />
            {/* front leg */}
            <rect
              x="9.6"
              y="20"
              width="2.2"
              height="11"
              rx="1"
              fill="#F8FAFC"
              className="splash-leg-front"
            />
            {/* front arm */}
            <rect
              x="10"
              y="10"
              width="2"
              height="9"
              rx="1"
              fill="#F1F5F9"
              className="splash-arm-front"
            />
          </svg>
        </div>
      </div>

      <p className="flex items-baseline gap-1 text-xs text-astraea-text-secondary tracking-wide">
        <span>{label}</span>
        <span className="flex items-end gap-0.5" aria-hidden="true">
          <span className="splash-dot" style={{ animationDelay: '0ms' }} />
          <span className="splash-dot" style={{ animationDelay: '160ms' }} />
          <span className="splash-dot" style={{ animationDelay: '320ms' }} />
        </span>
      </p>
    </div>
  );
}

export function SplashScreen({ fading = false }: { fading?: boolean }) {
  const { t } = useLanguage();

  return (
    <div
      className={`fixed inset-0 z-[999] flex flex-col items-center justify-center gap-10
        bg-gradient-to-b from-astraea-navy to-astraea-navy-light
        ${fading ? 'splash-fade-out' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t('common.loading')}
    >
      <div className="flex flex-col items-center gap-4">
        <BrandMark />
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-wide text-astraea-gold">
            {t('app.name')}
          </h1>
          <p className="text-astraea-text-secondary text-sm mt-1">{t('app.tagline')}</p>
        </div>
      </div>

      <WalkingLogLoader label={t('common.loading')} />
    </div>
  );
}
