'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard, StatCard } from '@/components/astraea-card';
import { ShelterCard } from '@/components/shelter-card';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import { MapPin, AlertCircle } from 'lucide-react';

export default function SheltersPage() {
  const { t, locale } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'open' | 'full'>('all');

  const shelters = citizenContent[locale].shelters;

  const filteredShelters = shelters.filter(
    (shelter) => filter === 'all' || shelter.status === filter
  );

  const stats = {
    totalCapacity: shelters.reduce((sum, s) => sum + s.maxCapacity, 0),
    currentOccupancy: shelters.reduce((sum, s) => sum + s.currentCapacity, 0),
    openShelters: shelters.filter((s) => s.status === 'open').length,
    fullShelters: shelters.filter((s) => s.status === 'full').length,
  };

  const occupancyPercentage = (stats.currentOccupancy / stats.totalCapacity) * 100;

  const filterLabels: Record<typeof filter, string> = {
    all: t('shelters.filterAll'),
    open: t('shelters.filterOpen'),
    full: t('shelters.filterFull'),
  };

  return (
    <>
      <MobileHeader title={t('pageTitles.shelters')} showBack={true} />

      <div className="p-4 pb-8 space-y-6">
        {/* Stats Cards */}
        <section>
          <div className="grid grid-cols-2 gap-3">
            <StatCard label={t('shelters.openShelters')} value={stats.openShelters} />
            <StatCard label={t('shelters.occupancy')} value={occupancyPercentage.toFixed(0)} sublabel="%" />
          </div>
        </section>

        {/* Overall Capacity */}
        <section>
          <AstraeaCard>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-astraea-text-secondary">
                  {t('shelters.totalCapacity')}
                </p>
                <p className="text-lg font-bold text-astraea-gold">
                  {stats.currentOccupancy}/{stats.totalCapacity}
                </p>
              </div>
              <div className="w-full h-2 bg-astraea-navy rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-astraea-safe to-astraea-warning"
                  style={{ width: `${occupancyPercentage}%` }}
                />
              </div>
              <p className="text-xs text-astraea-text-secondary mt-2">
                {occupancyPercentage.toFixed(1)}% {t('shelters.capacityAcross')}
              </p>
            </div>
          </AstraeaCard>
        </section>

        {/* Alerts */}
        {stats.fullShelters > 0 && (
          <section>
            <AstraeaCard variant="warning">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-astraea-warning flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-astraea-warning">
                    {t('shelters.someFull')}
                  </p>
                  <p className="text-xs text-astraea-text-secondary mt-1">
                    {stats.fullShelters}{' '}
                    {stats.fullShelters !== 1
                      ? t('shelters.atMaxMany')
                      : t('shelters.atMaxOne')}
                  </p>
                </div>
              </div>
            </AstraeaCard>
          </section>
        )}

        {/* Filter */}
        <section>
          <div className="flex gap-2">
            {(['all', 'open', 'full'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors touch-target ${
                  filter === f
                    ? 'bg-astraea-gold text-astraea-gold-contrast'
                    : 'bg-astraea-navy-light border border-astraea-border text-astraea-text-secondary'
                }`}
              >
                {filterLabels[f]}
              </button>
            ))}
          </div>
        </section>

        {/* Shelters List */}
        <section>
          <h2 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('shelters.availableShelters')}
          </h2>
          <div className="space-y-3">
            {filteredShelters.length > 0 ? (
              filteredShelters.map((shelter) => (
                <ShelterCard
                  key={shelter.id}
                  {...shelter}
                  onNavigate={() => console.log('Navigate to', shelter.name)}
                />
              ))
            ) : (
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 text-astraea-text-secondary mx-auto mb-2 opacity-50" />
                <p className="text-sm text-astraea-text-secondary">
                  {t('shelters.noMatch')}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Tips */}
        <section className="bg-astraea-navy-light rounded-2xl p-4 border border-astraea-info/30">
          <p className="text-xs text-astraea-text-secondary">
            <span className="font-semibold text-astraea-info">💡 {t('shelters.tipLabel')}</span> {t('shelters.tip')}
          </p>
        </section>
      </div>
    </>
  );
}
