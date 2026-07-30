'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import {
  AlertTriangle,
  Zap,
  Waves,
  Mountain,
  Building2,
  Ambulance,
  Flame,
  Truck,
  Wind,
  HelpCircle,
  Plus,
  Minus,
  MapPin,
  MessageSquare,
  Upload,
  Mic,
  Send,
} from 'lucide-react';

export default function SOSPage() {
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [peopleCount, setPeopleCount] = useState(1);
  const [injured, setInjured] = useState<string | null>(null);
  const [isTrapped, setIsTrapped] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const emergencyTypes = [
    { id: 'medical', label: t('sos.types.medical'), icon: Ambulance, color: 'text-astraea-emergency' },
    { id: 'fire', label: t('sos.types.fire'), icon: Flame, color: 'text-astraea-warning' },
    { id: 'flood', label: t('sos.types.flood'), icon: Waves, color: 'text-astraea-info' },
    {
      id: 'earthquake',
      label: t('sos.types.earthquake'),
      icon: AlertTriangle,
      color: 'text-astraea-warning',
    },
    { id: 'landslide', label: t('sos.types.landslide'), icon: Mountain, color: 'text-astraea-warning' },
    { id: 'collapse', label: t('sos.types.collapse'), icon: Building2, color: 'text-astraea-emergency' },
    { id: 'accident', label: t('sos.types.accident'), icon: Truck, color: 'text-astraea-emergency' },
    { id: 'cyclone', label: t('sos.types.cyclone'), icon: Wind, color: 'text-astraea-warning' },
    { id: 'other', label: t('sos.types.other'), icon: HelpCircle, color: 'text-astraea-gold' },
  ];

  const injuryOptions = [
    { value: 'Yes', label: t('common.yes') },
    { value: 'No', label: t('common.no') },
    { value: 'Not Sure', label: t('common.notSure') },
  ];

  const trappedOptions = [
    { value: 'Yes', label: t('common.yes') },
    { value: 'No', label: t('common.no') },
    { value: 'Partially', label: t('common.partially') },
  ];

  const handleSubmitSOS = () => {
    if (selectedType) {
      setSubmitted(true);
      console.log('[v0] SOS submitted:', {
        type: selectedType,
        description,
        peopleCount,
        injured,
        isTrapped,
      });
      setTimeout(() => {
        setSelectedType(null);
        setDescription('');
        setPeopleCount(1);
        setInjured(null);
        setIsTrapped(null);
        setSubmitted(false);
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <>
        <MobileHeader title={t('pageTitles.sos')} showBack={true} />
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 pb-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-astraea-emergency/20 border-2 border-astraea-emergency mb-4 animate-pulse">
              <Zap className="h-8 w-8 text-astraea-emergency" />
            </div>
            <h2 className="text-2xl font-bold text-astraea-emergency mb-2">{t('sos.sent')}</h2>
            <p className="text-sm text-astraea-text-secondary mb-4">
              {t('sos.sentDesc')}
            </p>
            <p className="text-xs text-astraea-text-secondary">
              {t('sos.sentCalm')}
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title={t('pageTitles.sos')} showBack={true} />

      <div className="p-4 pb-24 space-y-5">
        {/* Emergency Type Selection */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('sos.emergencyType')}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {emergencyTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all touch-target ${
                    selectedType === type.id
                      ? 'border-astraea-gold bg-astraea-gold/10'
                      : 'border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary'
                  }`}
                >
                  <Icon className={`h-6 w-6 mb-1 ${type.color}`} />
                  <span className="text-xs font-semibold text-center text-astraea-text-primary leading-tight">
                    {type.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Location (Auto-detected) */}
        <AstraeaCard variant="info">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-astraea-info flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-astraea-text-secondary">
                {t('common.location')}
              </p>
              <p className="text-sm font-bold text-astraea-text-primary">
                12.97°N, 77.59°E
              </p>
            </div>
          </div>
        </AstraeaCard>

        {/* Description */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-2">
            {t('sos.descriptionOptional')}
          </h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t('sos.describePlaceholder')}
            className="w-full px-4 py-3 rounded-xl bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder-astraea-text-secondary/50 focus:outline-none focus:border-astraea-gold text-sm resize-none"
            rows={3}
          />
        </section>

        {/* People Needing Help */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('sos.peopleNeedingHelp')}
          </h3>
          <div className="flex items-center justify-between bg-astraea-navy-light border border-astraea-border rounded-xl p-4">
            <button
              onClick={() => setPeopleCount(Math.max(1, peopleCount - 1))}
              className="p-2 hover:bg-astraea-border rounded-lg transition-colors touch-target"
            >
              <Minus className="h-5 w-5" />
            </button>
            <span className="text-2xl font-bold text-astraea-gold">{peopleCount}</span>
            <button
              onClick={() => setPeopleCount(Math.min(10, peopleCount + 1))}
              className="p-2 hover:bg-astraea-border rounded-lg transition-colors touch-target"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* Injury Status */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-2">
            {t('sos.seriouslyInjured')}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {injuryOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setInjured(option.value)}
                className={`py-3 rounded-xl border-2 font-semibold transition-all touch-target ${
                  injured === option.value
                    ? 'border-astraea-gold bg-astraea-gold/10 text-astraea-gold'
                    : 'border-astraea-border bg-astraea-navy-light text-astraea-text-primary hover:border-astraea-text-secondary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        {/* Trapped Status */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-2">
            {t('sos.areYouTrapped')}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {trappedOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setIsTrapped(option.value)}
                className={`py-3 rounded-xl border-2 font-semibold transition-all touch-target ${
                  isTrapped === option.value
                    ? 'border-astraea-gold bg-astraea-gold/10 text-astraea-gold'
                    : 'border-astraea-border bg-astraea-navy-light text-astraea-text-primary hover:border-astraea-text-secondary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        {/* Media Upload Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary transition-colors touch-target">
            <Upload className="h-5 w-5 text-astraea-info" />
            <span className="text-sm font-semibold">{t('sos.photosVideos')}</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary transition-colors touch-target">
            <Mic className="h-5 w-5 text-astraea-warning" />
            <span className="text-sm font-semibold">{t('sos.voiceNote')}</span>
          </button>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmitSOS}
          disabled={!selectedType}
          className="w-full py-4 bg-astraea-emergency text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-astraea-emergency/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-target mt-4"
        >
          <Send className="h-5 w-5" />
          {t('sos.submit')}
        </button>
      </div>
    </>
  );
}
