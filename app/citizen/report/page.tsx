'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { AlertTriangle, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function ReportIncidentPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    type: '',
    location: '',
    description: '',
    severity: 'warning',
  });
  const [submitted, setSubmitted] = useState(false);

  const incidentTypes = [
    { value: 'Fallen Tree', label: t('Fallen Tree') },
    { value: 'Fallen Power Line', label: t('Fallen Power Line') },
    { value: 'Water Logging', label: t('Water Logging') },
    { value: 'Small Fire', label: t('Small Fire') },
    { value: 'Animal Obstruction', label: t('Animal Obstruction') },
    { value: 'Other', label: t('Other') },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Incident reported:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ type: '', location: '', description: '', severity: 'warning' });
    }, 3000);
  };

  if (submitted) {
    return (
      <>
        <MobileHeader title={t('pageTitles.report')} showBack={true} />
        <div className="p-4 pb-8 flex flex-col items-center justify-center min-h-screen">
          <div className="h-16 w-16 rounded-full bg-astraea-safe/20 flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-astraea-safe" />
          </div>
          <h2 className="text-lg font-bold text-astraea-text-primary mb-2">
            {t('report.submittedTitle')}
          </h2>
          <p className="text-sm text-astraea-text-secondary text-center">
            {t('report.submittedDesc')}
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title={t('pageTitles.report')} showBack={true} />

      <div className="p-4 pb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Warning Banner */}
          <AstraeaCard variant="emergency">
            <div className="flex gap-3">
              <AlertTriangle className="h-5 w-5 text-astraea-emergency flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-astraea-emergency">
                  {t('report.bannerTitle')}
                </p>
                <p className="text-xs text-astraea-text-secondary mt-1">
                  {t('report.bannerDesc')}
                </p>
              </div>
            </div>
          </AstraeaCard>

          {/* Incident Type */}
          <div>
            <label className="block text-sm font-semibold text-astraea-text-primary mb-2">
              {t('report.typeLabel')}
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              required
              className="w-full px-4 py-3 rounded-lg bg-astraea-navy-light border border-astraea-border text-astraea-text-primary focus:border-astraea-gold focus:outline-none transition-colors touch-target"
            >
              <option value="">{t('report.typePlaceholder')}</option>
              {incidentTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-astraea-text-primary mb-2">
              {t('report.locationLabel')}
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              placeholder={t('report.locationPlaceholder')}
              required
              className="w-full px-4 py-3 rounded-lg bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder:text-astraea-text-secondary focus:border-astraea-gold focus:outline-none transition-colors touch-target"
            />
          </div>

          {/* Severity */}
          <div>
            <label className="block text-sm font-semibold text-astraea-text-primary mb-2">
              {t('report.severityLabel')}
            </label>
            <div className="flex gap-2">
              {['warning', 'emergency'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, severity: level })
                  }
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors touch-target ${
                    formData.severity === level
                      ? level === 'emergency'
                        ? 'bg-astraea-emergency text-white'
                        : 'bg-astraea-warning text-white'
                      : 'bg-astraea-navy-light border border-astraea-border text-astraea-text-secondary'
                  }`}
                >
                  {level === 'emergency' ? `🚨 ${t('report.critical')}` : `⚠️ ${t('report.warning')}`}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-astraea-text-primary mb-2">
              {t('report.descriptionLabel')}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder={t('report.descriptionPlaceholder')}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder:text-astraea-text-secondary focus:border-astraea-gold focus:outline-none transition-colors resize-none touch-target"
            />
            <p className="text-xs text-astraea-text-secondary mt-1">
              {formData.description.length}/500 {t('report.charCount')}
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!formData.type || !formData.location || !formData.description}
            className="w-full px-4 py-3 bg-astraea-gold text-astraea-gold-contrast rounded-lg font-semibold hover:bg-astraea-gold-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-target flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" />
            {t('report.submit')}
          </button>

          <p className="text-xs text-center text-astraea-text-secondary">
            {t('report.footer')}
          </p>
        </form>
      </div>
    </>
  );
}
