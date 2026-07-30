'use client';

import React from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import {
  Cloud,
  Megaphone,
  Newspaper,
  ExternalLink,
  CloudRain,
} from 'lucide-react';

export default function UpdatesPage() {
  const { t, locale } = useLanguage();

  const weatherUpdates = citizenContent[locale].updates.weather;
  const announcements = citizenContent[locale].updates.announcements;
  const disasterNews = citizenContent[locale].updates.news;

  // Icon selection for weather items by index (data is content-only).
  const weatherIcons = [CloudRain, Cloud];

  const UpdateCard = ({ icon: Icon, title, description, meta, time }: any) => (
    <AstraeaCard className="cursor-pointer hover:border-astraea-gold/50">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          {typeof Icon === 'string' ? (
            <span className="text-2xl">{Icon}</span>
          ) : (
            <Icon className="h-5 w-5 text-astraea-gold" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-astraea-text-primary mb-1">{title}</p>
          <p className="text-sm text-astraea-text-secondary mb-2">{description}</p>
          <div className="flex items-center justify-between">
            {meta && (
              <p className="text-xs text-astraea-text-secondary font-semibold">
                {meta}
              </p>
            )}
            <p className="text-xs text-astraea-text-secondary ml-auto">{time}</p>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 text-astraea-text-secondary flex-shrink-0 mt-1" />
      </div>
    </AstraeaCard>
  );

  return (
    <>
      <MobileHeader title={t('pageTitles.updates')} showBack={true} />

      <div className="p-4 pb-24 space-y-6">
        {/* Weather Updates */}
        <section>
          <h2 className="text-sm font-bold text-astraea-text-primary mb-3 flex items-center gap-2">
            <Cloud className="h-5 w-5 text-astraea-info" />
            {t('updates.weather')}
          </h2>
          <div className="space-y-3">
            {weatherUpdates.map((update, idx) => {
              const Icon = weatherIcons[idx] ?? Cloud;
              return (
                <UpdateCard
                  key={update.id}
                  icon={Icon}
                  title={update.title}
                  description={update.description}
                  time={update.time}
                />
              );
            })}
          </div>
        </section>

        {/* Government Announcements */}
        <section>
          <h2 className="text-sm font-bold text-astraea-text-primary mb-3 flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-astraea-gold" />
            {t('updates.announcements')}
          </h2>
          <div className="space-y-3">
            {announcements.map((announcement) => (
              <UpdateCard
                key={announcement.id}
                icon={Megaphone}
                title={announcement.title}
                description={announcement.description}
                meta={announcement.source}
                time={announcement.time}
              />
            ))}
          </div>
        </section>

        {/* Verified Disaster News */}
        <section>
          <h2 className="text-sm font-bold text-astraea-text-primary mb-3 flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-astraea-warning" />
            {t('updates.news')}
          </h2>
          <div className="space-y-3">
            {disasterNews.map((news) => (
              <UpdateCard
                key={news.id}
                icon={news.image}
                title={news.title}
                description={news.description}
                time={news.time}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
