'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface EmergencyBannerProps {
  title: string;
  description?: string;
  visible?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmergencyBanner({
  title,
  description,
  visible = true,
  action,
}: EmergencyBannerProps) {
  if (!visible) return null;

  return (
    <div className="w-full bg-astraea-emergency/10 border-b border-astraea-emergency/30 px-4 py-3 sm:px-6">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <AlertTriangle className="h-5 w-5 text-astraea-emergency animate-bounce" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm sm:text-base font-semibold text-astraea-emergency">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-xs sm:text-sm text-astraea-text-secondary">
              {description}
            </p>
          )}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="flex-shrink-0 ml-2 px-3 py-1 bg-astraea-emergency text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-astraea-emergency/90 transition-colors touch-target"
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
