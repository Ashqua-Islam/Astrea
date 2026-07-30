'use client';

import React from 'react';
import { useLanguage } from '@/components/language-provider';

type StatusType = 'emergency' | 'safe' | 'info' | 'warning';

interface StatusIndicatorProps {
  status: StatusType;
  label?: string;
  animated?: boolean;
  className?: string;
}

const statusConfig = {
  emergency: {
    bg: 'bg-astraea-emergency/20',
    text: 'text-astraea-emergency',
    dot: 'bg-astraea-emergency',
    ring: 'ring-astraea-emergency',
    labelKey: 'status.emergency',
  },
  safe: {
    bg: 'bg-astraea-safe/20',
    text: 'text-astraea-safe',
    dot: 'bg-astraea-safe',
    ring: 'ring-astraea-safe',
    labelKey: 'status.safe',
  },
  info: {
    bg: 'bg-astraea-info/20',
    text: 'text-astraea-info',
    dot: 'bg-astraea-info',
    ring: 'ring-astraea-info',
    labelKey: 'status.information',
  },
  warning: {
    bg: 'bg-astraea-warning/20',
    text: 'text-astraea-warning',
    dot: 'bg-astraea-warning',
    ring: 'ring-astraea-warning',
    labelKey: 'status.warning',
  },
};

export function StatusIndicator({
  status,
  label,
  animated = false,
  className = '',
}: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className={`h-3 w-3 rounded-full ${config.dot} ${animated && status === 'emergency' ? 'pulse-emergency' : ''}`}
      />
      <span className={`text-sm font-medium ${config.text}`}>
        {label || config.label}
      </span>
    </div>
  );
}

export function StatusBadge({
  status,
  label,
  className = '',
}: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${config.bg} ${config.text} ${className}`}
    >
      <div className={`h-2 w-2 rounded-full ${config.dot}`} />
      {label || config.label}
    </div>
  );
}
