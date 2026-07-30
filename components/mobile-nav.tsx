'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  MapPin,
  Handshake,
  User,
} from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: number;
}

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { icon: <Home className="h-6 w-6" />, label: t('nav.home'), href: '/citizen/home' },
    { icon: <MapPin className="h-6 w-6" />, label: t('nav.maps'), href: '/citizen/maps' },
    { icon: <Handshake className="h-6 w-6" />, label: t('nav.volunteer'), href: '/citizen/volunteer' },
    { icon: <User className="h-6 w-6" />, label: t('nav.profile'), href: '/citizen/profile' },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-astraea-border bg-astraea-navy-light backdrop-blur-sm z-40">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-3 px-4 flex-1 text-center relative transition-colors duration-200 touch-target ${
                active
                  ? 'text-astraea-gold'
                  : 'text-astraea-text-secondary hover:text-astraea-text-primary'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-astraea-emergency text-white text-xs font-bold flex items-center justify-center">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
              {active && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-8 rounded-t-full bg-astraea-gold" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
