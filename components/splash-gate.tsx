'use client';

import React, { useEffect, useState } from 'react';
import { SplashScreen } from '@/components/splash-screen';

const SPLASH_VISIBLE_MS = 2200;
const SPLASH_FADE_MS = 500;

export function SplashGate({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), SPLASH_VISIBLE_MS);
    const removeTimer = setTimeout(
      () => setShowSplash(false),
      SPLASH_VISIBLE_MS + SPLASH_FADE_MS
    );
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {children}
      {showSplash && <SplashScreen fading={fading} />}
    </>
  );
}
