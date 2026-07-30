'use client';

import React, { useState } from 'react';
import { MobileHeader } from '@/components/mobile-header';
import { AstraeaCard } from '@/components/astraea-card';
import { useLanguage } from '@/components/language-provider';
import {
  CheckCircle,
  AlertCircle,
  Hand,
  MapPin,
  MessageSquare,
  Upload,
  Send,
  UtensilsCrossed,
  Droplet,
  Home,
  Pill,
  Zap,
  Truck,
  Users,
} from 'lucide-react';

export default function CheckInPage() {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [selectedOffers, setSelectedOffers] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const needsOptions = [
    { id: 'food', label: 'Food', icon: UtensilsCrossed },
    { id: 'water', label: 'Water', icon: Droplet },
    { id: 'shelter', label: 'Shelter', icon: Home },
    { id: 'medicines', label: 'Medicines', icon: Pill },
    { id: 'charging', label: 'Charging', icon: Zap },
    { id: 'transportation', label: 'Transportation', icon: Truck },
    { id: 'other', label: 'Other', icon: AlertCircle },
  ];

  const offersOptions = [
    { id: 'food', label: 'Food', icon: UtensilsCrossed },
    { id: 'water', label: 'Water', icon: Droplet },
    { id: 'shelter', label: 'Shelter', icon: Home },
    { id: 'medicines', label: 'Medicines', icon: Pill },
    { id: 'charging', label: 'Charging', icon: Zap },
    { id: 'transportation', label: 'Transportation', icon: Truck },
    { id: 'volunteer', label: 'Volunteer Assistance', icon: Hand },
    { id: 'other', label: 'Other', icon: AlertCircle },
  ];

  const handleSubmit = () => {
    console.log('[v0] Check-in submitted:', {
      action: selectedAction,
      needs: selectedNeeds,
      offers: selectedOffers,
      description,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedAction(null);
      setSelectedNeeds([]);
      setSelectedOffers([]);
      setDescription('');
    }, 2000);
  };

  const toggleSelection = (item: string, list: string[], setList: any) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  if (submitted) {
    return (
      <>
        <MobileHeader title="Community Check-In" showBack={true} />
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-4 pb-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-astraea-safe/20 border-2 border-astraea-safe mb-4">
              <CheckCircle className="h-8 w-8 text-astraea-safe" />
            </div>
            <h2 className="text-2xl font-bold text-astraea-safe mb-2">Submitted!</h2>
            <p className="text-sm text-astraea-text-secondary">
              Your status has been shared with the community.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title="Community Check-In" showBack={true} />

      <div className="p-4 pb-24 space-y-5">
        {!selectedAction ? (
          <>
            {/* Three Primary Actions */}
            <section>
              <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
                What is your status?
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedAction('safe')}
                  className="w-full p-4 rounded-xl bg-astraea-safe/10 border-2 border-astraea-safe/30 hover:border-astraea-safe hover:bg-astraea-safe/20 transition-all touch-target text-left"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-astraea-safe flex-shrink-0" />
                    <div>
                      <p className="font-bold text-astraea-safe">I&apos;m Safe</p>
                      <p className="text-xs text-astraea-text-secondary mt-0.5">
                        Let your community know you&apos;re okay
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedAction('needHelp')}
                  className="w-full p-4 rounded-xl bg-astraea-warning/10 border-2 border-astraea-warning/30 hover:border-astraea-warning hover:bg-astraea-warning/20 transition-all touch-target text-left"
                >
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-6 w-6 text-astraea-warning flex-shrink-0" />
                    <div>
                      <p className="font-bold text-astraea-warning">I Need Help</p>
                      <p className="text-xs text-astraea-text-secondary mt-0.5">
                        Request assistance from your community
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedAction('offerHelp')}
                  className="w-full p-4 rounded-xl bg-astraea-info/10 border-2 border-astraea-info/30 hover:border-astraea-info hover:bg-astraea-info/20 transition-all touch-target text-left"
                >
                  <div className="flex items-center gap-3">
                    <Hand className="h-6 w-6 text-astraea-info flex-shrink-0" />
                    <div>
                      <p className="font-bold text-astraea-info">I Can Offer Help</p>
                      <p className="text-xs text-astraea-text-secondary mt-0.5">
                        Share resources or assistance you can provide
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Back Button */}
            <button
              onClick={() => {
                setSelectedAction(null);
                setSelectedNeeds([]);
                setSelectedOffers([]);
                setDescription('');
              }}
              className="text-sm font-semibold text-astraea-gold hover:text-astraea-gold-hover"
            >
              ← Back
            </button>

            {/* Title */}
            <section>
              <h2 className="text-lg font-bold text-astraea-text-primary">
                {selectedAction === 'safe'
                  ? 'Confirm You&apos;re Safe'
                  : selectedAction === 'needHelp'
                    ? 'What Do You Need?'
                    : 'What Can You Offer?'}
              </h2>
              <p className="text-sm text-astraea-text-secondary mt-1">
                {selectedAction === 'safe'
                  ? 'This will notify your emergency contacts and the community.'
                  : 'Select all that apply. Your location will be shared.'}
              </p>
            </section>

            {selectedAction === 'safe' ? (
              <>
                {/* Location Auto */}
                <AstraeaCard variant="info">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-astraea-info flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-astraea-text-secondary">
                        Location
                      </p>
                      <p className="text-sm font-bold text-astraea-text-primary">
                        Automatically shared
                      </p>
                    </div>
                  </div>
                </AstraeaCard>

                {/* Optional Description */}
                <section>
                  <h3 className="text-sm font-bold text-astraea-text-primary mb-2">
                    Additional Information (Optional)
                  </h3>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Any other details to share..."
                    className="w-full px-4 py-3 rounded-xl bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder-astraea-text-secondary/50 focus:outline-none focus:border-astraea-gold text-sm resize-none"
                    rows={2}
                  />
                </section>
              </>
            ) : (
              <>
                {/* Needs or Offers Selection */}
                <section>
                  <h3 className="text-sm font-bold text-astraea-text-primary mb-3">
                    Select All That Apply
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {(selectedAction === 'needHelp' ? needsOptions : offersOptions).map(
                      (option) => {
                        const Icon = option.icon;
                        const isSelected =
                          selectedAction === 'needHelp'
                            ? selectedNeeds.includes(option.id)
                            : selectedOffers.includes(option.id);
                        return (
                          <button
                            key={option.id}
                            onClick={() =>
                              selectedAction === 'needHelp'
                                ? toggleSelection(option.id, selectedNeeds, setSelectedNeeds)
                                : toggleSelection(
                                    option.id,
                                    selectedOffers,
                                    setSelectedOffers
                                  )
                            }
                            className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all touch-target text-sm font-semibold ${
                              isSelected
                                ? 'border-astraea-gold bg-astraea-gold/10 text-astraea-gold'
                                : 'border-astraea-border bg-astraea-navy-light text-astraea-text-primary hover:border-astraea-text-secondary'
                            }`}
                          >
                            <Icon className="h-4 w-4 flex-shrink-0" />
                            <span className="leading-tight">{option.label}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </section>

                {/* Location Auto */}
                <AstraeaCard variant="info">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-astraea-info flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-astraea-text-secondary">
                        Location
                      </p>
                      <p className="text-sm font-bold text-astraea-text-primary">
                        Automatically shared
                      </p>
                    </div>
                  </div>
                </AstraeaCard>

                {/* Description */}
                <section>
                  <h3 className="text-sm font-bold text-astraea-text-primary mb-2">
                    Description (Optional)
                  </h3>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide more details about your needs or offers..."
                    className="w-full px-4 py-3 rounded-xl bg-astraea-navy-light border border-astraea-border text-astraea-text-primary placeholder-astraea-text-secondary/50 focus:outline-none focus:border-astraea-gold text-sm resize-none"
                    rows={2}
                  />
                </section>

                {/* Photo Upload */}
                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-astraea-border bg-astraea-navy-light hover:border-astraea-text-secondary transition-colors touch-target">
                  <Upload className="h-5 w-5 text-astraea-info" />
                  <span className="text-sm font-semibold">Add Photo (Optional)</span>
                </button>
              </>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={
                selectedAction === 'safe'
                  ? false
                  : selectedAction === 'needHelp'
                    ? selectedNeeds.length === 0
                    : selectedOffers.length === 0
              }
              className="w-full py-4 bg-astraea-gold text-astraea-gold-contrast rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-astraea-gold-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-target"
            >
              <Send className="h-5 w-5" />
              Submit
            </button>
          </>
        )}
      </div>
    </>
  );
}
