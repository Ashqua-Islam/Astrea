'use client';

import React from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import { MapPin, AlertTriangle, Home, Search } from 'lucide-react';
import dynamic from "next/dynamic";
const EmergencyMap = dynamic(
  () => import("@/components/EmergencyMap"),
  { ssr: false }
);

export default function MapsPage() {
  const { t, locale } = useLanguage();
  const [selectedType, setSelectedType] = React.useState<'all' | 'incidents' | 'shelters'>('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const incidents = citizenContent[locale].mapIncidents;
  const shelters = citizenContent[locale].mapShelters;

  const typeLabels: Record<typeof selectedType, string> = {
    all: t('maps.filterAll'),
    incidents: t('maps.incidents'),
    shelters: t('maps.shelters'),
  };

  return (
    <>
      <MobileHeader title={t('pageTitles.maps')} showBack={true} />

      <div className="p-4 pb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-astraea-text-secondary" />
          <input
            type="text"
            placeholder={t('maps.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder:text-astraea-text-secondary focus:border-astraea-gold focus:outline-none transition-colors touch-target"
          />
        </div>

        {/* Map Placeholder */}
        <EmergencyMap />
        
        {/* Filter */}
        <div className="flex gap-2">
          {(['all', 'incidents', 'shelters'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors touch-target ${
                selectedType === type
                  ? 'bg-astraea-gold text-astraea-gold-contrast'
                  : 'bg-astraea-navy-light border border-astraea-border text-astraea-text-secondary'
              }`}
            >
              {typeLabels[type]}
            </button>
          ))}
        </div>

        {/* Incidents */}
        {(selectedType === 'all' || selectedType === 'incidents') && (
          <section>
            <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-2">
              {t('maps.activeIncidents')}
            </h3>
            <div className="space-y-2">
              {incidents.map((incident) => (
                <AstraeaCard
                  key={incident.id}
                  variant={incident.severity === 'emergency' ? 'emergency' : 'warning'}
                  interactive={true}
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-astraea-text-primary">
                        {incident.name}
                      </p>
                      <p className="text-xs text-astraea-text-secondary">
                        📍 {incident.location}
                      </p>
                    </div>
                  </div>
                </AstraeaCard>
              ))}
            </div>
          </section>
        )}

        {/* Shelters */}
        {(selectedType === 'all' || selectedType === 'shelters') && (
          <section>
            <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-2">
              {t('maps.nearbyShelters')}
            </h3>
            <div className="space-y-2">
              {shelters.map((shelter) => (
                <AstraeaCard key={shelter.id} variant="safe" interactive={true}>
                  <div className="flex items-center gap-2">
                    <Home className="h-5 w-5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-astraea-text-primary truncate">
                        {shelter.name}
                      </p>
                      <p className="text-xs text-astraea-text-secondary">
                        📍 {shelter.distance} • 👥 {shelter.capacity}
                      </p>
                    </div>
                  </div>
                </AstraeaCard>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
