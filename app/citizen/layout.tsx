'use client';

import React from 'react';
import { MobileNav } from '@/components/mobile-nav';

export default function CitizenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-astraea-navy pb-20 md:pb-0">
      {/* Desktop responsive container */}
      <div className="md:max-w-4xl md:mx-auto md:pt-4 md:px-4">
        {/* Mobile view - max-w-md */}
        <div className="max-w-md mx-auto md:max-w-none">
          {children}
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
