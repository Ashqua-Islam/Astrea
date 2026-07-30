'use client';

import React from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { useLanguage } from '@/components/language-provider';
import { Users, Lock } from 'lucide-react';
import Link from 'next/link';

export default function FamilyCheckPage() {
  const { t } = useLanguage();

  return (
    <>
      <MobileHeader title={t('pageTitles.familyCheck')} showBack={true} />

      <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 pb-24">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-astraea-gold/10 border-2 border-astraea-gold/30">
            <Users className="h-10 w-10 text-astraea-gold" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-astraea-gold mb-2">
              {t('common.comingSoon')}
            </h1>
            <p className="text-sm text-astraea-text-secondary mb-1">
              {t('familyCheck.subtitle')}
            </p>
            <p className="text-xs text-astraea-text-secondary">
              {t('familyCheck.desc')}
            </p>
          </div>

          <div className="bg-astraea-navy-light border border-astraea-border rounded-xl p-4 space-y-3 mt-6 text-left">
            <div className="flex items-start gap-3">
              <Lock className="h-5 w-5 text-astraea-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-astraea-text-primary">
                  {t('familyCheck.feature1Title')}
                </p>
                <p className="text-xs text-astraea-text-secondary mt-1">
                  {t('familyCheck.feature1Desc')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-astraea-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-astraea-text-primary">
                  {t('familyCheck.feature2Title')}
                </p>
                <p className="text-xs text-astraea-text-secondary mt-1">
                  {t('familyCheck.feature2Desc')}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/citizen/home"
            className="inline-flex items-center justify-center px-6 py-3 bg-astraea-gold text-astraea-gold-contrast rounded-xl font-semibold hover:bg-astraea-gold-hover transition-colors touch-target mt-6"
          >
            {t('common.backToHome')}
          </Link>
        </div>
      </div>
    </>
  );
}
