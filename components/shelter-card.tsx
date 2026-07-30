'use client';

import React from 'react';
import { AstraeaCard } from './astraea-card';
import { StatusBadge } from './status-indicator';
import { useLanguage } from './language-provider';
import { MapPin, Users, Phone, Navigation } from 'lucide-react';

interface ShelterCardProps {
  name: string;
  location: string;
  distance: string;
  capacity: string;
  currentCapacity: number;
  maxCapacity: number;
  status: 'open' | 'full' | 'closing';
  phone?: string;
  amenities?: string[];
  onNavigate?: () => void;
}

export function ShelterCard({
  name,
  location,
  distance,
  capacity,
  currentCapacity,
  maxCapacity,
  status,
  phone,
  amenities,
  onNavigate,
}: ShelterCardProps) {
  const { t } = useLanguage();
  const capacityPercentage = (currentCapacity / maxCapacity) * 100;
  const statusColor = status === 'open' ? 'safe' : status === 'full' ? 'warning' : 'info';
  const statusLabel =
    status === 'open'
      ? t('shelterCard.open')
      : status === 'full'
        ? t('shelterCard.full')
        : t('shelterCard.closing');

  return (
    <AstraeaCard variant={statusColor} interactive={true}>
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-astraea-text-primary text-sm">
              {name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="h-4 w-4 text-astraea-text-secondary" />
              <span className="text-xs text-astraea-text-secondary">{distance}</span>
            </div>
          </div>
          <StatusBadge
            status={statusColor}
            label={statusLabel}
          />
        </div>

        {/* Location */}
        <p className="text-xs text-astraea-text-secondary">{location}</p>

        {/* Capacity Bar */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-astraea-text-secondary">
              {t('shelterCard.capacity')}
            </span>
            <span className="text-xs font-bold text-astraea-gold">{capacity}</span>
          </div>
          <div className="w-full h-2 bg-astraea-navy rounded-full overflow-hidden">
            <div
              className={`h-full ${
                capacityPercentage > 80
                  ? 'bg-astraea-emergency'
                  : capacityPercentage > 50
                    ? 'bg-astraea-warning'
                    : 'bg-astraea-safe'
              }`}
              style={{ width: `${capacityPercentage}%` }}
            />
          </div>
        </div>

        {/* Amenities */}
        {amenities && amenities.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {amenities.map((amenity, idx) => (
              <span
                key={idx}
                className="px-2 py-1 text-xs bg-astraea-navy rounded-full text-astraea-text-secondary"
              >
                {amenity}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center gap-2 pt-2 border-t border-astraea-border/30">
          {phone && (
            <a
              href={`tel:${phone}`}
              className="flex-1 flex items-center gap-2 px-2 py-1.5 rounded-lg bg-astraea-navy/50 hover:bg-astraea-navy text-astraea-gold text-xs font-semibold transition-colors touch-target"
            >
              <Phone className="h-3.5 w-3.5" />
              {t('shelterCard.call')}
            </a>
          )}
          {onNavigate && (
            <button
              onClick={onNavigate}
              className="flex-1 flex items-center justify-center gap-2 px-2 py-1.5 rounded-lg bg-astraea-gold/20 hover:bg-astraea-gold/30 text-astraea-gold text-xs font-semibold transition-colors touch-target"
            >
              <Navigation className="h-3.5 w-3.5" />
              {t('shelterCard.navigate')}
            </button>
          )}
        </div>
      </div>
    </AstraeaCard>
  );
}
