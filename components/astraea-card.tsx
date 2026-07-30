'use client';

import React from 'react';

type CardVariant = 'default' | 'emergency' | 'safe' | 'info' | 'warning';

interface AstraeaCardProps {
  variant?: CardVariant;
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

interface KPICardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
  variant?: CardVariant;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-astraea-navy-light border border-astraea-border',
  emergency: 'bg-astraea-emergency/5 border border-astraea-emergency/30',
  safe: 'bg-astraea-safe/5 border border-astraea-safe/30',
  info: 'bg-astraea-info/5 border border-astraea-info/30',
  warning: 'bg-astraea-warning/5 border border-astraea-warning/30',
};

export function AstraeaCard({
  variant = 'default',
  children,
  className = '',
  interactive = false,
  onClick,
}: AstraeaCardProps) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl px-4 sm:px-6 py-4 sm:py-5 shadow-soft ${variantStyles[variant]} ${
        interactive
          ? 'cursor-pointer hover:shadow-soft-md transition-all duration-200'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function KPICard({
  label,
  value,
  unit,
  trend,
  trendValue,
  icon,
  variant = 'default',
}: KPICardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-astraea-emergency'
      : trend === 'down'
        ? 'text-astraea-safe'
        : 'text-astraea-text-secondary';

  return (
    <AstraeaCard variant={variant}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-medium text-astraea-text-secondary mb-2">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-astraea-text-primary">
              {value}
            </span>
            {unit && (
              <span className="text-sm text-astraea-text-secondary">{unit}</span>
            )}
          </div>
          {trendValue && (
            <p className={`text-xs mt-2 font-semibold ${trendColor}`}>
              {trend === 'up'
                ? '↑'
                : trend === 'down'
                  ? '↓'
                  : '→'}{' '}
              {trendValue}
            </p>
          )}
        </div>
        {icon && (
          <div className="ml-3 p-3 rounded-lg bg-astraea-navy text-astraea-gold">
            {icon}
          </div>
        )}
      </div>
    </AstraeaCard>
  );
}

export function StatCard({
  label,
  value,
  sublabel,
}: {
  label: string;
  value: string | number;
  sublabel?: string;
}) {
  return (
    <AstraeaCard>
      <div className="text-center">
        <p className="text-xs sm:text-sm font-medium text-astraea-text-secondary mb-1">
          {label}
        </p>
        <p className="text-xl sm:text-2xl font-bold text-astraea-gold">
          {value}
        </p>
        {sublabel && (
          <p className="text-xs text-astraea-text-secondary mt-1">{sublabel}</p>
        )}
      </div>
    </AstraeaCard>
  );
}
