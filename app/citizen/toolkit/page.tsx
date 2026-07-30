'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import { citizenContent } from '@/lib/citizen-content';
import {
  Waves,
  Flame,
  AlertTriangle,
  Wind,
  Mountain,
  Building2,
  Truck,
  Heart,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Phone,
  BookOpen,
  CheckCircle,
  Backpack,
  X,
  type LucideIcon,
} from 'lucide-react';

// Visual metadata keyed by category id (icons/colors are not translatable).
const categoryMeta: Record<string, { icon: LucideIcon; color: string }> = {
  flood: { icon: Waves, color: 'text-astraea-info' },
  fire: { icon: Flame, color: 'text-astraea-warning' },
  earthquake: { icon: AlertTriangle, color: 'text-astraea-emergency' },
  cyclone: { icon: Wind, color: 'text-astraea-warning' },
  landslide: { icon: Mountain, color: 'text-astraea-warning' },
  collapse: { icon: Building2, color: 'text-astraea-emergency' },
  accident: { icon: Truck, color: 'text-astraea-emergency' },
  medical: { icon: Heart, color: 'text-astraea-emergency' },
};

// Article icons are assigned by position within each category.
const articleIcons: LucideIcon[] = [Clock, CheckCircle, Phone, MapPin, BookOpen];

export default function SurvivalToolkitPage() {
  const { t, locale } = useLanguage();
  const content = citizenContent[locale].toolkit;

  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [showGoBag, setShowGoBag] = useState(false);
  const [goBagItems, setGoBagItems] = useState<Record<string, boolean>>({});

  const packedCount = Object.values(goBagItems).filter(Boolean).length;
  const totalGoBag = content.goBag.length;

  const CategoryButton = ({
    category,
  }: {
    category: { id: string; label: string };
  }) => {
    const meta = categoryMeta[category.id] ?? { icon: AlertTriangle, color: 'text-astraea-gold' };
    const Icon = meta.icon;
    const isExpanded = expandedCategory === category.id;
    const articles = content.articles[category.id] ?? [];

    return (
      <div key={category.id}>
        <button
          onClick={() => setExpandedCategory(isExpanded ? null : category.id)}
          className="w-full flex items-center justify-between p-4 rounded-xl border border-astraea-border bg-astraea-navy-light hover:border-astraea-gold/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <Icon className={`h-6 w-6 ${meta.color}`} />
            <span className="font-bold text-astraea-text-primary">
              {category.label}
            </span>
          </div>
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-astraea-text-secondary" />
          ) : (
            <ChevronDown className="h-5 w-5 text-astraea-text-secondary" />
          )}
        </button>

        {isExpanded && (
          <div className="mt-2 space-y-2">
            {articles.map((article, idx) => {
              const ArticleIcon = articleIcons[idx] ?? BookOpen;
              return (
                <AstraeaCard key={idx} className="cursor-pointer">
                  <div className="flex items-start gap-3">
                    <ArticleIcon className="h-5 w-5 text-astraea-gold flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="font-bold text-astraea-text-primary mb-1">
                        {article.title}
                      </p>
                      <p className="text-sm text-astraea-text-secondary mb-3">
                        {article.description}
                      </p>
                      <ul className="space-y-1">
                        {article.tips.map((tip, tipIdx) => (
                          <li
                            key={tipIdx}
                            className="text-xs text-astraea-text-secondary flex items-start gap-2"
                          >
                            <span className="text-astraea-gold mt-1">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AstraeaCard>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <MobileHeader title={t('pageTitles.toolkit')} showBack={true} />

      <div className="p-4 pb-24 space-y-3">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-astraea-text-secondary">
            {t('toolkit.instruction')}
          </p>
          <button
            onClick={() => setShowGoBag(true)}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-astraea-gold/10 border border-astraea-gold/30 text-astraea-gold hover:bg-astraea-gold/20 transition-colors font-semibold text-xs touch-target"
          >
            <Backpack className="h-4 w-4" />
            {t('toolkit.goBag')}
          </button>
        </div>

        {content.categories.map((category) => (
          <CategoryButton key={category.id} category={category} />
        ))}
      </div>

      {/* Emergency Go-Bag Modal */}
      {showGoBag && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="w-full bg-astraea-navy-light border-t border-astraea-border rounded-t-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-4 bg-astraea-navy-light border-b border-astraea-border">
              <h2 className="font-bold text-astraea-text-primary flex items-center gap-2">
                <Backpack className="h-5 w-5 text-astraea-gold" />
                {t('toolkit.goBagTitle')}
              </h2>
              <button
                onClick={() => setShowGoBag(false)}
                className="p-2 hover:bg-astraea-navy rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-astraea-text-secondary mb-4">
                {t('toolkit.goBagIntro')}
              </p>

              {content.goBag.map((item) => (
                <div
                  key={item.key}
                  onClick={() =>
                    setGoBagItems({
                      ...goBagItems,
                      [item.key]: !goBagItems[item.key],
                    })
                  }
                  className="flex items-center gap-3 p-3 rounded-lg bg-astraea-navy border border-astraea-border cursor-pointer hover:border-astraea-gold transition-colors touch-target"
                >
                  <input
                    type="checkbox"
                    checked={!!goBagItems[item.key]}
                    onChange={() => {}}
                    className="w-5 h-5 rounded accent-astraea-gold"
                  />
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm text-astraea-text-primary">
                    {item.label}
                  </span>
                </div>
              ))}

              <div className="pt-4 border-t border-astraea-border mt-6">
                <div className="flex items-center justify-between p-3 rounded-lg bg-astraea-safe/10 border border-astraea-safe/30">
                  <span className="text-sm font-medium text-astraea-safe">
                    {t('toolkit.packed')}: {packedCount}/{totalGoBag}
                  </span>
                  <span className="text-xs text-astraea-text-secondary">
                    {Math.round((packedCount / totalGoBag) * 100)}%
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowGoBag(false)}
                className="w-full mt-4 px-4 py-3 bg-astraea-gold text-astraea-gold-contrast rounded-lg font-semibold hover:bg-astraea-gold-hover transition-colors touch-target"
              >
                {t('common.done')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
