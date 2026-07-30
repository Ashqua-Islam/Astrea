'use client';

import React, { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap } from 'lucide-react';

const HOLD_MS = 2000;
const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface SOSHoldButtonProps {
  idleLabel: string;
  holdingLabel: string;
  activatingLabel: string;
  instructions: string;
  sendingText: string;
  activateHref?: string;
}

export function SOSHoldButton({
  idleLabel,
  holdingLabel,
  activatingLabel,
  instructions,
  sendingText,
  activateHref = '/citizen/sos',
}: SOSHoldButtonProps) {
  const router = useRouter();
  const [holding, setHolding] = useState(false);
  const [activated, setActivated] = useState(false);
  const completedRef = useRef(false);

  const start = useCallback(() => {
    if (activated) return;
    completedRef.current = false;
    setHolding(true);
  }, [activated]);

  const cancel = useCallback(() => {
    if (activated) return;
    setHolding(false);
  }, [activated]);

  const handleRingTransitionEnd = useCallback(
    (e: React.TransitionEvent<SVGCircleElement>) => {
      if (e.propertyName !== 'stroke-dashoffset') return;
      // Only fires "complete" if the ring actually finished filling while still held.
      if (holding && !completedRef.current) {
        completedRef.current = true;
        setActivated(true);
        if (typeof window !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate?.(200);
        }
        setTimeout(() => {
          router.push(activateHref);
        }, 500);
      }
    },
    [holding, router, activateHref]
  );

  const offset = holding || activated ? 0 : CIRCUMFERENCE;
  const label = activated ? activatingLabel : holding ? holdingLabel : idleLabel;

  return (
    <div className="flex flex-col items-center gap-3 mb-6">
      <button
        type="button"
        aria-label={idleLabel}
        disabled={activated}
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative h-40 w-40 select-none touch-none rounded-full overflow-hidden p-0 border-0 appearance-none
          bg-transparent text-white
          flex items-center justify-center transition-transform duration-150 ease-out
          ${holding ? 'scale-[0.96]' : 'scale-100'}
          ${activated ? 'ring-4 ring-astraea-safe ring-offset-4 ring-offset-astraea-navy' : ''}
        `}
      >
        {/* Radiating pulse rings while holding */}
        {holding && !activated && (
          <>
            <span className="absolute inset-0 rounded-full bg-astraea-emergency/40 animate-ping" />
            <span className="absolute -inset-2 rounded-full border-2 border-astraea-emergency/30 animate-pulse" />
          </>
        )}

        {/* Solid red circle with background glow */}
        {!holding && !activated && (
          <>
            <span className="absolute inset-0 rounded-full bg-astraea-emergency" />
            <span
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ boxShadow: '0 0 40px rgba(239, 68, 68, 0.45)' }}
            />
          </>
        )}

        {/* Progress ring, fills clockwise over the 2s hold */}
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="4"
          />
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke={activated ? '#22C55E' : '#FFFFFF'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            onTransitionEnd={handleRingTransitionEnd}
            style={{
              transition: `stroke-dashoffset ${holding ? `${HOLD_MS}ms linear` : '300ms ease-out'}`,
            }}
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-1 px-5 text-center">
          <Zap
            className={`h-9 w-9 ${holding && !activated ? 'animate-bounce' : ''}`}
          />
          <span className="font-bold text-sm leading-tight">{label}</span>
        </div>
      </button>
      <p className="text-xs text-astraea-text-secondary text-center max-w-[220px]">
        {activated ? sendingText : instructions}
      </p>
    </div>
  );
}
