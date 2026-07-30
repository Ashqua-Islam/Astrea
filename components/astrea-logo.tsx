import React from 'react';

interface AstreaLogoProps {
  className?: string;
  /** Fill for the punched-out center dot — should match whatever surface the logo sits on. */
  dotColor?: string;
}

/**
 * The ASTREA compass/star mark: an orange ring with a four-point compass
 * star inside and a small "punched-through" dot at the center.
 */
export function AstreaLogo({ className, dotColor = '#0B1A13' }: AstreaLogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="ASTREA">
      <circle cx="50" cy="50" r="41" fill="none" stroke="#F97316" strokeWidth="8" />
      <path
        d="M50,8 L56.5,44 L79,50 L56.5,56 L50,92 L43.5,56 L21,50 L43.5,44 Z"
        fill="#F97316"
      />
      <circle cx="50" cy="50" r="5.5" fill={dotColor} />
    </svg>
  );
}
