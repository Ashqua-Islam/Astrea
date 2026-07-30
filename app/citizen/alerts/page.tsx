'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';

export default function AlertsPage() {
  const { t, locale } = useLanguage();
  const alerts = citizenContent[locale].alerts;

  const [filter, setFilter] = useState<'all' | 'emergency' | 'warning' | 'info'>(
    'all'
  );

  const filteredAlerts = alerts.filter(
    (alert) => filter === 'all' || alert.severity === filter
  );

  const filterLabels: Record<typeof filter, string> = {
    all: t('alerts.filterAll'),
    emergency: t('alerts.filterEmergency'),
    warning: t('alerts.filterWarning'),
    info: t('alerts.filterInfo'),
  };

  const getIcon = (severity: string) => {
    switch (severity) {
      case 'emergency':
        return <AlertTriangle className="h-5 w-5" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5" />;
      case 'info':
        return <Info className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <>
      <MobileHeader title={t('pageTitles.alerts')} showBack={true} />

      <div className="p-4 pb-8">
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {(['all', 'emergency', 'warning', 'info'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors touch-target ${
                filter === f
                  ? 'bg-astraea-gold text-astraea-gold-contrast'
                  : 'bg-astraea-navy-light border border-astraea-border text-astraea-text-secondary hover:text-astraea-text-primary'
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => (
              <AstraeaCard
                key={alert.id}
                variant={alert.severity}
                className={!alert.read ? 'border-opacity-50' : ''}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1 text-astraea-gold">
                    {getIcon(alert.severity)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div>
                      <p
                        className={`font-semibold text-sm ${
                          !alert.read
                            ? 'text-astraea-text-primary'
                            : 'text-astraea-text-secondary'
                        }`}
                      >
                        {alert.title}
                      </p>
                      <p className="text-xs text-astraea-text-secondary mt-1">
                        {alert.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-astraea-border/30">
                      <span className="text-xs text-astraea-text-secondary">
                        📍 {alert.location}
                      </span>
                      <span className="text-xs text-astraea-text-secondary">
                        {alert.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </AstraeaCard>
            ))
          ) : (
            <div className="text-center py-12">
              <Info className="h-12 w-12 text-astraea-text-secondary mx-auto mb-3 opacity-50" />
              <p className="text-astraea-text-secondary">{t('alerts.noMatch')}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
