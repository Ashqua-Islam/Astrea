'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle, ShieldAlert, MapPin, Users } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export default function CitizenSplash() {
  const router = useRouter();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const hasSession = localStorage.getItem('citizen_session');
    if (hasSession) {
      setIsLoggedIn(true);
      // Auto-redirect to home after 1s
      setTimeout(() => {
        router.push('/citizen/home');
      }, 1000);
    }
  }, [router]);

  const handleGetStarted = () => {
    setIsLoading(true);
    localStorage.setItem('citizen_session', 'active');
    setTimeout(() => {
      router.push('/citizen/home');
    }, 500);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert className="h-12 w-12 text-astraea-gold mx-auto mb-4 animate-pulse" />
          <p className="text-astraea-text-secondary">{t('common.loading')} ASTREA...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-astraea-navy to-astraea-navy-light flex flex-col justify-between p-4">
      {/* Top Section - Logo & Branding */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="mb-8 text-center">
          <div className="h-24 w-24 rounded-2xl bg-astraea-gold/10 border border-astraea-gold/30 flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="h-12 w-12 text-astraea-gold" />
          </div>
          <h1 className="text-4xl font-bold text-astraea-gold mb-2">ASTREA</h1>
          <p className="text-astraea-text-secondary text-sm">
            {t('app.tagline')}
          </p>
        </div>

        {/* Key Features */}
        <div className="w-full max-w-sm space-y-4 mb-8">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-astraea-emergency/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-astraea-emergency" />
            </div>
            <div>
              <p className="font-semibold text-astraea-text-primary text-sm">
                {t('splash.feature1Title')}
              </p>
              <p className="text-xs text-astraea-text-secondary">
                {t('splash.feature1Desc')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-astraea-safe/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="h-5 w-5 text-astraea-safe" />
            </div>
            <div>
              <p className="font-semibold text-astraea-text-primary text-sm">
                {t('splash.feature2Title')}
              </p>
              <p className="text-xs text-astraea-text-secondary">
                {t('splash.feature2Desc')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-astraea-info/20 flex items-center justify-center flex-shrink-0">
              <Users className="h-5 w-5 text-astraea-info" />
            </div>
            <div>
              <p className="font-semibold text-astraea-text-primary text-sm">
                {t('splash.feature3Title')}
              </p>
              <p className="text-xs text-astraea-text-secondary">
                {t('splash.feature3Desc')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - CTA */}
      <div className="space-y-3">
        <button
          onClick={handleGetStarted}
          disabled={isLoading}
          className="w-full px-6 py-3 bg-astraea-gold text-astraea-gold-contrast rounded-xl font-semibold touch-target hover:bg-astraea-gold-hover transition-colors disabled:opacity-50"
        >
          {isLoading ? t('common.starting') : t('common.getStarted')}
        </button>
        <p className="text-xs text-center text-astraea-text-secondary">
          {t('splash.terms')}{' '}
          <Link href="#" className="text-astraea-gold hover:underline">
            {t('splash.termsLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
