'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { useScrollPosition } from '@/hooks/useScroll';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScrollPosition();

  // Parallax values based on scroll (door stays static once opened)
  const contentY = scrollY * 0.15;
  const decorY1 = scrollY * 0.4;
  const decorY2 = scrollY * 0.25;
  const opacity = Math.max(1 - scrollY / 600, 0);

  useEffect(() => {
    const timer1 = setTimeout(() => setIsLoaded(true), 300);
    const timer2 = setTimeout(() => setDoorOpen(true), 1200);
    const timer3 = setTimeout(() => setShowContent(true), 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex flex-col bg-cream overflow-hidden"
    >
      {/* Floating decorative elements - interior design inspired */}
      {/* Small arched window */}
      <div
        className="absolute top-[15%] left-[5%] w-20 h-32 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${decorY1}px)` }}
      >
        <svg viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 100 L5 40 Q5 5 30 5 Q55 5 55 40 L55 100" />
          <line x1="30" y1="45" x2="30" y2="100" strokeWidth="1" />
        </svg>
      </div>

      {/* Chair silhouette */}
      <div
        className="absolute top-[20%] right-[8%] w-24 h-24 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${decorY2}px) rotate(${-5 - scrollY * 0.01}deg)` }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 90 L20 60 Q20 40 35 40 L65 40 Q80 40 80 60 L80 90" />
          <path d="M25 40 Q25 20 50 20 Q75 20 75 40" />
          <line x1="20" y1="90" x2="20" y2="100" />
          <line x1="80" y1="90" x2="80" y2="100" />
        </svg>
      </div>

      {/* Botanical leaf */}
      <div
        className="absolute bottom-[30%] left-[10%] w-16 h-24 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${-decorY1 * 0.5}px) rotate(${15 + scrollY * 0.02}deg)` }}
      >
        <svg viewBox="0 0 50 80" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M25 80 L25 10" />
          <path d="M25 70 Q5 60 15 40 Q20 30 25 35" />
          <path d="M25 70 Q45 60 35 40 Q30 30 25 35" />
          <path d="M25 50 Q10 45 18 30 Q22 22 25 28" />
          <path d="M25 50 Q40 45 32 30 Q28 22 25 28" />
        </svg>
      </div>

      {/* Floor plan hint */}
      <div
        className="absolute top-[55%] right-[12%] w-28 h-28 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${decorY2 * 0.7}px)` }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="10" y="10" width="80" height="80" />
          <line x1="10" y1="50" x2="45" y2="50" />
          <line x1="55" y1="50" x2="90" y2="50" />
          <rect x="20" y="20" width="20" height="20" strokeDasharray="3 2" />
          <circle cx="70" cy="70" r="12" strokeDasharray="3 2" />
        </svg>
      </div>

      {/* Small arch decoration */}
      <div
        className="absolute bottom-[20%] right-[6%] w-12 h-16 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${decorY1 * 0.3}px)` }}
      >
        <svg viewBox="0 0 40 60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 60 L5 25 Q5 5 20 5 Q35 5 35 25 L35 60" />
        </svg>
      </div>

      {/* Vertical decorative lines */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/5 to-transparent" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/5 to-transparent" />

      {/* Navigation - fades with scroll */}
      <header
        className="fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-8 transition-all duration-300"
        style={{
          opacity: Math.max(1 - scrollY / 300, 0),
          transform: `translateY(${Math.min(scrollY * 0.5, 50)}px)`,
        }}
      >
        <nav className="flex justify-between items-center max-w-[1400px] mx-auto">
          <div
            className={`transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="font-serif text-sm tracking-elegant text-charcoal font-normal">
              SARI STEINER
            </span>
          </div>

          <ul
            className={`hidden md:flex gap-10 transition-all duration-1000 ease-out delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            {['About', 'Projects', 'Services', 'Contact'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="elegant-link text-xs tracking-wide-elegant text-charcoal-muted hover:text-charcoal transition-colors font-sans"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <button
            className={`md:hidden transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Menu"
          >
            <div className="w-6 h-4 flex flex-col justify-between">
              <span className="w-full h-px bg-charcoal" />
              <span className="w-4 h-px bg-charcoal ml-auto" />
            </div>
          </button>
        </nav>
      </header>

      {/* Main Hero Content */}
      <div
        className="relative z-10 flex-1 flex items-center justify-center px-8 md:px-16 pt-32"
        style={{ opacity }}
      >
        <div className="max-w-[1400px] mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Left: Door Animation - elegant open animation */}
            <div
              className="relative flex justify-center lg:justify-end order-1"
            >
              <div
                className={`relative transition-all duration-1500 ease-out ${
                  isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                {/* 3D Door Container */}
                <div className="perspective-container relative w-[220px] md:w-[260px] h-[370px] md:h-[440px]">

                  {/* Door frame SVG */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 200 340"
                      className={`w-full h-full transition-all duration-1000 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.06))' }}
                    >
                      <path
                        d="M20 340 L20 120 Q20 20 100 20 Q180 20 180 120 L180 340"
                        fill="none"
                        stroke="#3D3D3D"
                        strokeWidth="2"
                        className={isLoaded ? 'draw-line' : ''}
                        style={{ animationDelay: '0.3s' }}
                      />
                      <path
                        d="M30 340 L30 125 Q30 35 100 35 Q170 35 170 125 L170 340"
                        fill="none"
                        stroke="#3D3D3D"
                        strokeWidth="1.5"
                        className={isLoaded ? 'draw-line' : ''}
                        style={{ animationDelay: '0.5s' }}
                      />
                      <g stroke="#3D3D3D" strokeWidth="1" fill="none" className={isLoaded ? 'draw-line' : ''} style={{ animationDelay: '0.7s' }}>
                        <path d="M100 55 Q95 45 100 35 Q105 45 100 55"/>
                        <path d="M100 55 Q90 50 85 55 Q90 60 100 55"/>
                        <path d="M100 55 Q110 50 115 55 Q110 60 100 55"/>
                        <path d="M85 55 Q70 50 60 60 Q55 70 65 75"/>
                        <path d="M65 75 Q55 80 50 90"/>
                        <circle cx="48" cy="95" r="4"/>
                        <path d="M115 55 Q130 50 140 60 Q145 70 135 75"/>
                        <path d="M135 75 Q145 80 150 90"/>
                        <circle cx="152" cy="95" r="4"/>
                      </g>
                      <path d="M40 120 L40 130 Q40 50 100 50 Q160 50 160 130 L160 120" fill="none" stroke="#3D3D3D" strokeWidth="1"/>
                      <line x1="40" y1="130" x2="160" y2="130" stroke="#3D3D3D" strokeWidth="1.5"/>
                      <line x1="15" y1="340" x2="185" y2="340" stroke="#3D3D3D" strokeWidth="2"/>
                    </svg>
                  </div>

                  {/* Left Door Panel - elegant open animation */}
                  <div
                    className={`absolute left-[20%] top-[38.5%] w-[27.5%] h-[58.8%] bg-cream border border-charcoal/30 transition-all duration-[2s] ${
                      doorOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                    style={{
                      transformOrigin: 'left center',
                      transform: `perspective(800px) rotateY(${doorOpen ? -90 : 0}deg)`,
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: doorOpen ? '0s' : '0s',
                    }}
                  >
                    <div className="absolute inset-2 flex flex-col gap-2 p-1">
                      <div className="flex-[1.2] border border-charcoal/20 rounded-sm" />
                      <div className="flex-[0.8] border border-charcoal/20 rounded-sm" />
                      <div className="flex-[1.8] border border-charcoal/20 rounded-sm" />
                    </div>
                    <div className="absolute right-2 top-1/2 w-1.5 h-3 rounded-full border border-charcoal/40" />
                  </div>

                  {/* Right Door Panel */}
                  <div
                    className={`absolute right-[20%] top-[38.5%] w-[27.5%] h-[58.8%] bg-cream border border-charcoal/30 transition-all duration-[2s] ${
                      doorOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                    style={{
                      transformOrigin: 'right center',
                      transform: `perspective(800px) rotateY(${doorOpen ? 90 : 0}deg)`,
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: doorOpen ? '0s' : '0s',
                    }}
                  >
                    <div className="absolute inset-2 flex flex-col gap-2 p-1">
                      <div className="flex-[1.2] border border-charcoal/20 rounded-sm" />
                      <div className="flex-[0.8] border border-charcoal/20 rounded-sm" />
                      <div className="flex-[1.8] border border-charcoal/20 rounded-sm" />
                    </div>
                    <div className="absolute left-2 top-1/2 w-1.5 h-3 rounded-full border border-charcoal/40" />
                  </div>

                  {/* Revealed image */}
                  <div
                    className={`absolute left-[20%] right-[20%] top-[38.5%] h-[58.8%] overflow-hidden transition-opacity duration-1000 ${
                      doorOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ transitionDelay: '800ms' }}
                  >
                    <Image
                      src="/images/hero-project.jpg"
                      alt="Interior Design Preview"
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cream/20 to-transparent" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Typography with scroll parallax */}
            <div
              className="order-2 text-center lg:text-left"
              style={{ transform: `translateY(${contentY}px)` }}
            >
              <p
                className={`text-[10px] tracking-elegant text-charcoal-muted mb-6 font-sans transition-all duration-1000 ease-out ${
                  showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                ARCHITECTURE AND DESIGN
              </p>

              <div className="overflow-hidden mb-4">
                <h1
                  className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-elegant text-charcoal transition-all duration-1000 ease-out delay-100 ${
                    showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                  }`}
                >
                  Sari Steiner
                </h1>
              </div>

              <p
                className={`font-serif text-xl md:text-2xl italic text-charcoal-light mb-10 transition-all duration-1000 ease-out delay-200 ${
                  showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                architecture and design
              </p>

              <div
                className={`w-20 h-px bg-charcoal/30 mb-10 mx-auto lg:mx-0 transition-all duration-1000 ease-out delay-300 origin-left ${
                  showContent ? 'scale-x-100' : 'scale-x-0'
                }`}
              />

              <p
                className={`font-sans text-sm text-charcoal-muted leading-relaxed-elegant max-w-sm mx-auto lg:mx-0 mb-10 transition-all duration-1000 ease-out delay-400 ${
                  showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Crafting timeless interiors and thoughtful spaces
                for those who believe every room should tell a story.
              </p>

              <div
                className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start transition-all duration-1000 ease-out delay-500 ${
                  showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-charcoal text-cream text-xs tracking-wide-elegant font-sans hover:bg-charcoal-light transition-colors"
                >
                  View Portfolio
                </a>
                <a
                  href="#contact"
                  className="elegant-link inline-flex items-center justify-center gap-3 px-8 py-4 text-xs tracking-wide-elegant text-charcoal font-sans"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
        style={{
          opacity: Math.max(1 - scrollY / 200, 0),
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      >
        <p className="text-[9px] tracking-elegant text-charcoal-muted mb-3 font-sans">SCROLL</p>
        <div className="w-px h-10 bg-gradient-to-b from-charcoal/40 to-transparent mx-auto animate-breathe" />
      </div>

      {/* Side decorative text */}
      <div
        className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2"
        style={{ transform: `translateY(${-50 + scrollY * 0.2}%)` }}
      >
        <p
          className="text-[10px] tracking-elegant text-charcoal/20 font-sans"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          EST. 2014 — TEL AVIV
        </p>
      </div>

      <div
        className="hidden lg:block absolute right-8 bottom-32"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        <p className="text-[10px] tracking-wide-elegant text-charcoal-muted font-sans">
          sariarchi@gmail.com
        </p>
      </div>
    </section>
  );
}
