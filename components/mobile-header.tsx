'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bell, MapPin, Wifi, WifiOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/components/language-provider';
import { AstreaLogo } from '@/components/astrea-logo';

interface MobileHeaderProps {
  title?: string;
  showNotifications?: boolean;
  notificationCount?: number;
  onMenuClick?: () => void;
  showBack?: boolean;
  onBackClick?: () => void;
}

export function MobileHeader({
  title = 'ASTREA',
  showNotifications = true,
  notificationCount = 0,
  onMenuClick,
  showBack = false,
  onBackClick,
}: MobileHeaderProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [isOnline, setIsOnline] = useState(true);
  const [locationStatus, setLocationStatus] = useState<'Detected' | 'Not Detected'>('Not Detected');

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Request location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationStatus('Detected');
        },
        (error) => {
          setLocationStatus('Not Detected');
        }
      );
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleBack = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      router.back();
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-astraea-navy-light border-b border-astraea-border">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {showBack ? (
            <>
              <button
                onClick={handleBack}
                className="p-2 -ml-2 rounded-lg hover:bg-astraea-navy transition-colors touch-target flex-shrink-0"
                aria-label={t('common.back')}
              >
                <ArrowLeft className="h-5 w-5 text-astraea-text-primary" />
              </button>
              <h1 className="text-base font-bold text-astraea-text-primary truncate">
                {title}
              </h1>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 flex-shrink-0 flex items-center justify-center">
                <AstreaLogo className="h-full w-full" dotColor="#11261C" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-astraea-text-primary">
                  {title}
                </h1>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Location Status */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-astraea-navy text-xs text-astraea-text-secondary">
            <MapPin className="h-3 w-3" />
            <span className="text-xs">
              {locationStatus === 'Detected'
                ? t('header.locationDetected')
                : t('header.locationNotDetected')}
            </span>
          </div>

          {/* Connectivity Status */}
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-astraea-navy">
            {isOnline ? (
              <>
                <Wifi className="h-3 w-3 text-astraea-safe" />
                <span className="text-xs text-astraea-safe">{t('header.online')}</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3 text-astraea-warning" />
                <span className="text-xs text-astraea-warning">{t('header.offline')}</span>
              </>
            )}
          </div>

          {showNotifications && (
            <Link
              href="/citizen/alerts"
              className="relative p-2 rounded-lg hover:bg-astraea-navy transition-colors touch-target"
            >
              <Bell className="h-5 w-5 text-astraea-text-secondary" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-astraea-emergency text-white text-xs font-bold flex items-center justify-center">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
