'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { SOSHoldButton } from '@/components/sos-hold-button';
import { useLanguage } from '@/components/language-provider';
import {
  AlertTriangle,
  Phone,
  Ambulance,
  Flame,
  HelpCircle,
  FileText,
  Users,
  BookOpen,
  Bell,
  CheckCircle,
  MapPin,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';

export default function CitizenHome() {
  const { t } = useLanguage();

  const [activeAlert, setActiveAlert] = useState({
    id: 1,
    severity: 'emergency',
  });

  const [carouselIndex, setCarouselIndex] = useState(0);

  const carouselItems = [
    {
      id: 1,
      type: 'weather',
      title: t('home.carousel1Title'),
      description: t('home.carousel1Desc'),
      icon: '🌧️',
    },
    {
      id: 2,
      type: 'announcement',
      title: t('home.carousel2Title'),
      description: t('home.carousel2Desc'),
      icon: '📢',
    },
    {
      id: 3,
      type: 'news',
      title: t('home.carousel3Title'),
      description: t('home.carousel3Desc'),
      icon: '📰',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselItems.length]);

  const emergencyNumbers = [
    { icon: Phone, label: t('home.police'), number: '100', color: 'text-astraea-info' },
    {
      icon: Ambulance,
      label: t('home.ambulance'),
      number: '102',
      color: 'text-astraea-emergency',
    },
    { icon: Flame, label: t('home.fire'), number: '101', color: 'text-astraea-warning' },
    {
      icon: HelpCircle,
      label: t('home.helpline'),
      number: '1070',
      color: 'text-astraea-gold',
    },
  ];

  const quickActions = [
    {
      id: 1,
      icon: AlertTriangle,
      label: t('home.reportIncident'),
      href: '/citizen/report',
      color: 'bg-astraea-warning/10 border-astraea-warning/30 text-astraea-warning',
    },
    {
      id: 2,
      icon: CheckCircle,
      label: t('home.checkIn'),
      href: '/citizen/check-in',
      color: 'bg-astraea-safe/10 border-astraea-safe/30 text-astraea-safe',
    },
    {
      id: 3,
      icon: BookOpen,
      label: t('home.survivalToolkit'),
      href: '/citizen/toolkit',
      color: 'bg-astraea-info/10 border-astraea-info/30 text-astraea-info',
    },
    {
      id: 4,
      icon: RefreshCw,
      label: t('home.updates'),
      href: '/citizen/updates',
      color: 'bg-astraea-gold/10 border-astraea-gold/30 text-astraea-gold',
    },
    {
      id: 5,
      icon: Bell,
      label: t('home.alerts'),
      href: '/citizen/alerts',
      color: 'bg-astraea-emergency/10 border-astraea-emergency/30 text-astraea-emergency',
    },
    {
      id: 6,
      icon: Users,
      label: t('home.familyCheck'),
      href: '/citizen/family-check',
      color: 'bg-astraea-text-secondary/10 border-astraea-text-secondary/30 text-astraea-text-secondary opacity-50 cursor-not-allowed',
    },
  ];

  return (
    <>
      <MobileHeader title="ASTREA" notificationCount={3} />

      <div className="pb-24 px-4 pt-4">
        {/* Emergency Alert Card - Only show if active alert exists */}
        {activeAlert && (
          <Link href="/citizen/alerts" className="block mb-6">
            <AstraeaCard variant="emergency">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-astraea-emergency flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold text-astraea-text-primary mb-1">
                    {t('home.floodWarning')}
                  </p>
                  <p className="text-sm text-astraea-text-secondary mb-2">
                    {t('home.northDistrict')} • {t('home.minutesAgo')}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-astraea-emergency font-semibold">
                    {t('home.viewDetails')} <ChevronRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </AstraeaCard>
          </Link>
        )}

        {/* Circular Hold-to-Activate SOS Button */}
        <SOSHoldButton
          idleLabel={t('home.emergencySOS')}
          holdingLabel={t('home.sosKeepHolding')}
          activatingLabel={t('home.sosActivating')}
          instructions={t('home.sosInstructions')}
          sendingText={t('home.sosSending')}
          activateHref="/citizen/sos"
        />

        {/* Emergency Numbers Card */}
        <AstraeaCard variant="info" className="mb-6">
          <div className="space-y-3">
            <h3 className="font-bold text-astraea-text-primary flex items-center gap-2">
              <Phone className="h-5 w-5" />
              {t('home.emergencyNumbers')}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {emergencyNumbers.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="flex items-center gap-2 p-3 rounded-xl bg-astraea-navy-light border border-astraea-border"
                  >
                    <Icon className={`h-5 w-5 ${item.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-astraea-text-secondary font-medium">
                        {item.label}
                      </p>
                      <p className="font-bold text-astraea-text-primary text-sm">
                        {item.number}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AstraeaCard>

        {/* Quick Actions Grid */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('home.quickActions')}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              const isDisabled = action.id === 6;
              return (
                <Link
                  key={action.id}
                  href={isDisabled ? '#' : action.href}
                  className={`flex flex-col items-center p-4 rounded-xl border touch-target
transition-all duration-300 ease-out
hover:-translate-y-1
hover:scale-[1.02]
hover:shadow-md
hover:border-primary/20
${action.color}`}
                  onClick={(e) => isDisabled && e.preventDefault()}
                >
                  <Icon className="h-6 w-6 mb-2" />
                  <span className="text-xs font-semibold text-center leading-tight">
                    {action.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Rotating Information Carousel */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('home.latestUpdates')}
          </p>
          <div className="relative">
            {carouselItems.map((item, idx) => (
              <div
                key={item.id}
                className={`transition-opacity duration-500 ${idx === carouselIndex ? 'opacity-100' : 'opacity-0 absolute'
                  }`}
              >
                <AstraeaCard variant="info" className="cursor-pointer">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{item.icon}</span>
                    <div className="flex-1">
                      <p className="font-bold text-astraea-text-primary mb-1">
                        {item.title}
                      </p>
                      <p className="text-sm text-astraea-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AstraeaCard>
              </div>
            ))}
            <div className="flex justify-center gap-2 mt-3">
              {carouselItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`h-2 rounded-full transition-all ${idx === carouselIndex
                      ? 'w-6 bg-astraea-gold'
                      : 'w-2 bg-astraea-border'
                    }`}
                  aria-label={`Go to update ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Nearby Shelters Preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider">
              {t('home.nearbyShelters')}
            </p>
            <Link
              href="/citizen/maps"
              className="text-xs text-astraea-gold hover:text-astraea-gold-hover font-semibold"
            >
              {t('home.viewOnMap')}
            </Link>
          </div>
          <AstraeaCard variant="safe">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-astraea-text-primary mb-1">
                  {t('home.shelterName')}
                </p>
                <p className="text-sm text-astraea-text-secondary">
                  {t('home.shelterInfo')}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-astraea-text-secondary" />
            </div>
          </AstraeaCard>
        </div>
      </div>
    </>
  );
}
