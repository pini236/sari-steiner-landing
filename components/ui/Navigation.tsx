'use client';

import { useState } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { MobileNav } from './MobileNav';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function Navigation() {
  const isMobile = useIsMobile();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6">
      <nav className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <a
          href="#"
          className="font-serif text-xs tracking-[0.25em] text-accent-gold"
        >
          SARI STEINER
        </a>

        {/* Desktop nav */}
        {!isMobile && (
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs tracking-wider text-light-primary/60 hover:text-light-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setMobileOpen(true)}
            className="text-light-primary p-2"
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile drawer */}
      {isMobile && (
        <MobileNav
          isOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
          links={navLinks}
        />
      )}
    </header>
  );
}
