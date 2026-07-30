'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { useTheme } from '@/components/theme-provider';
import {
  Phone,
  MapPin,
  Bell,
  LogOut,
  Edit2,
  Heart,
  Users,
  Moon,
  Sun,
  Globe,
  HelpCircle,
  Info,
} from 'lucide-react';

export default function ProfilePage() {
  const { t, locale, setLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();

  const isDarkMode = resolvedTheme === 'dark';

  const [profile] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, City, ST 12345',
    avatar: 'SJ',
  });

  const emergencyContacts = [
    { name: 'John Johnson', relationship: t('profile.spouse'), phone: '+1 (555) 123-4568' },
    { name: 'Maria Johnson', relationship: t('profile.sister'), phone: '+1 (555) 123-4569' },
  ];

  const toggleTheme = () => {
    setTheme(isDarkMode ? 'light' : 'dark');
  };

  return (
    <>
      <MobileHeader title={t('pageTitles.profile')} showBack={true} />

      <div className="p-4 pb-8 space-y-6">
        {/* Profile Header */}
        <div className="text-center">
          <div className="h-16 w-16 rounded-full bg-astraea-gold flex items-center justify-center text-astraea-gold-contrast font-bold text-2xl mx-auto mb-3">
            {profile.avatar}
          </div>
          <h2 className="text-lg font-bold text-astraea-text-primary">
            {profile.name}
          </h2>
          <p className="text-sm text-astraea-text-secondary">{profile.email}</p>
          <button className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-astraea-gold/10 border border-astraea-gold/30 rounded-lg text-xs font-semibold text-astraea-gold hover:bg-astraea-gold/20 transition-colors touch-target">
            <Edit2 className="h-3.5 w-3.5" />
            {t('profile.editProfile')}
          </button>
        </div>

        {/* Contact Information */}
        <section>
          <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('profile.contactInfo')}
          </h3>
          <div className="space-y-2">
            <AstraeaCard>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-astraea-gold flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-astraea-text-secondary">{t('profile.phone')}</p>
                  <p className="text-sm font-medium text-astraea-text-primary truncate">
                    {profile.phone}
                  </p>
                </div>
              </div>
            </AstraeaCard>

            <AstraeaCard>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-astraea-gold flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-astraea-text-secondary">{t('profile.address')}</p>
                  <p className="text-sm font-medium text-astraea-text-primary truncate">
                    {profile.address}
                  </p>
                </div>
              </div>
            </AstraeaCard>
          </div>
        </section>

        {/* Emergency Contacts */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider">
              {t('profile.emergencyContacts')}
            </h3>
            <button className="text-xs text-astraea-gold hover:text-astraea-gold-hover font-semibold">
              {t('profile.add')}
            </button>
          </div>
          <div className="space-y-2">
            {emergencyContacts.map((contact, idx) => (
              <AstraeaCard key={idx}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-astraea-text-primary">
                      {contact.name}
                    </p>
                    <p className="text-xs text-astraea-text-secondary mt-1">
                      {contact.relationship}
                    </p>
                    <p className="text-xs text-astraea-gold font-mono mt-1">
                      {contact.phone}
                    </p>
                  </div>
                  <button className="text-astraea-text-secondary hover:text-astraea-text-primary">
                    ✎
                  </button>
                </div>
              </AstraeaCard>
            ))}
          </div>
        </section>

        {/* Notifications */}
        <section>
          <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('profile.notifications')}
          </h3>
          <div className="space-y-2">
            <AstraeaCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-astraea-gold flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.emergencyAlerts')}
                    </p>
                    <p className="text-xs text-astraea-text-secondary">
                      {t('profile.emergencyAlertsDesc')}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 rounded accent-astraea-gold cursor-pointer"
                />
              </div>
            </AstraeaCard>
            <AstraeaCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-astraea-gold flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.volunteerCalls')}
                    </p>
                    <p className="text-xs text-astraea-text-secondary">
                      {t('profile.volunteerCallsDesc')}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 rounded accent-astraea-gold cursor-pointer"
                />
              </div>
            </AstraeaCard>
            <AstraeaCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-astraea-gold flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.familyUpdates')}
                    </p>
                    <p className="text-xs text-astraea-text-secondary">
                      {t('profile.familyUpdatesDesc')}
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 rounded accent-astraea-gold cursor-pointer"
                />
              </div>
            </AstraeaCard>
          </div>
        </section>

        {/* Application Settings */}
        <section>
          <h3 className="text-xs font-semibold text-astraea-text-secondary uppercase tracking-wider mb-3">
            {t('profile.appSettings')}
          </h3>
          <div className="space-y-3">
            {/* Theme Toggle */}
            <AstraeaCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isDarkMode ? (
                    <Moon className="h-5 w-5 text-astraea-gold" />
                  ) : (
                    <Sun className="h-5 w-5 text-astraea-gold" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.theme')}
                    </p>
                    <p className="text-xs text-astraea-text-secondary">
                      {isDarkMode ? t('profile.darkMode') : t('profile.lightMode')}
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleTheme}
                  role="switch"
                  aria-checked={isDarkMode}
                  aria-label={t('profile.theme')}
                  className="relative inline-flex h-6 w-11 rounded-full border border-astraea-border transition-colors"
                  style={{ backgroundColor: isDarkMode ? '#F5B841' : '#9CA3AF' }}
                >
                  <span
                    className="inline-block h-5 w-5 rounded-full bg-astraea-navy-light transition-transform"
                    style={{ transform: isDarkMode ? 'translateX(0.25rem)' : 'translateX(1.75rem)' }}
                  />
                </button>
              </div>
            </AstraeaCard>

            {/* Language Selector */}
            <AstraeaCard>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-astraea-gold" />
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.language')}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(['en', 'hi'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLocale(lang)}
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                        locale === lang
                          ? 'bg-astraea-gold text-astraea-gold-contrast'
                          : 'bg-astraea-navy-light border border-astraea-border text-astraea-text-primary hover:border-astraea-gold'
                      }`}
                    >
                      {lang === 'en' ? t('profile.english') : t('profile.hindi')}
                    </button>
                  ))}
                </div>
              </div>
            </AstraeaCard>

            {/* Help & Support */}
            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-astraea-navy-light border border-astraea-border hover:bg-astraea-navy-lighter transition-colors touch-target">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-astraea-gold" />
                <span className="text-sm font-medium text-astraea-text-primary">
                  {t('profile.helpSupport')}
                </span>
              </div>
              <span className="text-astraea-text-secondary">→</span>
            </button>

            {/* About ASTREA */}
            <AstraeaCard>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Info className="h-5 w-5 text-astraea-gold" />
                  <div>
                    <p className="text-sm font-medium text-astraea-text-primary">
                      {t('profile.about')}
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-astraea-border space-y-2 text-xs text-astraea-text-secondary">
                  <div className="flex justify-between">
                    <span>{t('profile.version')}</span>
                    <span className="font-mono text-astraea-gold">1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('profile.build')}</span>
                    <span className="font-mono text-astraea-gold">2024.1</span>
                  </div>
                  <p className="pt-1 leading-relaxed">
                    {t('profile.aboutDesc')}
                  </p>
                </div>
              </div>
            </AstraeaCard>
          </div>
        </section>

        {/* Logout */}
        <button className="w-full px-4 py-3 bg-astraea-navy-light border border-astraea-border/50 text-astraea-emergency rounded-xl font-semibold hover:bg-astraea-emergency/5 transition-colors touch-target flex items-center justify-center gap-2">
          <LogOut className="h-5 w-5" />
          {t('profile.logout')}
        </button>
      </div>
    </>
  );
}
