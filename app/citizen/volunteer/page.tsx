'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import {
  Heart,
  Search,
  Truck,
  Package,
  Zap,
  Wrench,
  UtensilsCrossed,
  Baby,
  Users,
  PawPrint,
  Brain,
  Check,
  Send,
  Clock,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';

// Skill icons keyed by id (visual metadata, not translatable). The swimming
// entry uses an emoji, matching the original design.
const skillIcons: Record<string, LucideIcon | string> = {
  medical: Heart,
  rescue: Search,
  swimming: '🏊',
  transportation: Truck,
  distribution: Package,
  logistics: Briefcase,
  electrical: Zap,
  mechanical: Wrench,
  cooking: UtensilsCrossed,
  childcare: Baby,
  elderly: Users,
  animal: PawPrint,
  psychological: Brain,
  general: Heart,
};

export default function VolunteerPage() {
  const { t, locale } = useLanguage();
  const content = citizenContent[locale].volunteer;

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const availabilityOptions = [
    { id: 'now', label: t('volunteer.availability.now') },
    { id: '1-2h', label: t('volunteer.availability.soon') },
    { id: 'today', label: t('volunteer.availability.today') },
    { id: 'weekends', label: t('volunteer.availability.weekends') },
  ];

  const toggleSelection = (
    item: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSubmit = () => {
    console.log('[v0] Volunteer registration:', {
      skills: selectedSkills,
      languages: selectedLanguages,
      resources: selectedResources,
      availability,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedSkills([]);
      setSelectedLanguages([]);
      setSelectedResources([]);
      setAvailability(null);
    }, 2000);
  };

  if (submitted) {
    return (
      <>
        <MobileHeader title={t('pageTitles.volunteer')} showBack={true} />
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 pb-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-astraea-safe/20 border-2 border-astraea-safe mb-4">
              <Check className="h-8 w-8 text-astraea-safe" />
            </div>
            <h2 className="text-2xl font-bold text-astraea-safe mb-2">
              {t('volunteer.registeredTitle')}
            </h2>
            <p className="text-sm text-astraea-text-secondary">
              {t('volunteer.registeredDesc')}
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title={t('pageTitles.volunteer')} showBack={true} />

      <div className="p-4 pb-24 space-y-5">
        {/* Skills */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('volunteer.skillsTitle')}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {content.skills.map((skill) => {
              const iconEntry = skillIcons[skill.id];
              const Icon = typeof iconEntry === 'string' ? null : iconEntry;
              return (
                <button
                  key={skill.id}
                  onClick={() => toggleSelection(skill.id, selectedSkills, setSelectedSkills)}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all touch-target ${
                    selectedSkills.includes(skill.id)
                      ? 'border-astraea-gold bg-astraea-gold/10'
                      : 'border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary'
                  }`}
                >
                  {Icon ? (
                    <Icon className="h-4 w-4 flex-shrink-0" />
                  ) : (
                    <span className="text-lg">{iconEntry as string}</span>
                  )}
                  <span className="text-xs font-semibold text-left leading-tight">
                    {skill.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Languages */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('volunteer.languagesTitle')}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {content.languages.map((language) => (
              <button
                key={language}
                onClick={() =>
                  toggleSelection(language, selectedLanguages, setSelectedLanguages)
                }
                className={`px-3 py-2 rounded-lg border-2 text-sm font-semibold transition-all touch-target ${
                  selectedLanguages.includes(language)
                    ? 'border-astraea-gold bg-astraea-gold/10 text-astraea-gold'
                    : 'border-astraea-border bg-astraea-navy-light text-astraea-text-primary hover:border-astraea-text-secondary'
                }`}
              >
                {language}
              </button>
            ))}
          </div>
        </section>

        {/* Resources Available */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('volunteer.resourcesTitle')}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {content.resources.map((resource) => (
              <button
                key={resource.id}
                onClick={() =>
                  toggleSelection(resource.id, selectedResources, setSelectedResources)
                }
                className={`px-3 py-2 rounded-lg border-2 text-sm font-semibold transition-all touch-target ${
                  selectedResources.includes(resource.id)
                    ? 'border-astraea-gold bg-astraea-gold/10 text-astraea-gold'
                    : 'border-astraea-border bg-astraea-navy-light text-astraea-text-primary hover:border-astraea-text-secondary'
                }`}
              >
                {resource.label}
              </button>
            ))}
          </div>
        </section>

        {/* Availability */}
        <section>
          <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
            {t('volunteer.availabilityTitle')}
          </h3>
          <div className="space-y-2">
            {availabilityOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setAvailability(option.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all touch-target text-left ${
                  availability === option.id
                    ? 'border-astraea-gold bg-astraea-gold/10'
                    : 'border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary'
                }`}
              >
                <div
                  className={`h-5 w-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                    availability === option.id
                      ? 'border-astraea-gold bg-astraea-gold'
                      : 'border-astraea-border'
                  }`}
                >
                  {availability === option.id && (
                    <Check className="h-3 w-3 text-astraea-gold-contrast" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-astraea-text-secondary" />
                  <p className="text-sm font-semibold text-astraea-text-primary">
                    {option.label}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={selectedSkills.length === 0 || !availability}
          className="w-full py-4 bg-astraea-gold text-astraea-gold-contrast rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-astraea-gold-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-target"
        >
          <Send className="h-5 w-5" />
          {t('volunteer.submit')}
        </button>
      </div>
    </>
  );
}
