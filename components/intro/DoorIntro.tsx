'use client';

import { useEffect, useState } from 'react';

export function DoorIntro() {
  const [phase, setPhase] = useState<'drawing' | 'opening' | 'entering' | 'complete'>('drawing');

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('opening'), 800);
    const timer2 = setTimeout(() => setPhase('entering'), 3300);
    const timer3 = setTimeout(() => setPhase('complete'), 7000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  if (phase === 'complete') return null;

  const isOpening = phase === 'opening' || phase === 'entering';
  const isEntering = phase === 'entering';

  // Door opening dimensions
  const holeWidth = 192;
  const holeHeight = 260;

  return (
    <div className="fixed inset-0 z-[100]" style={{ pointerEvents: isEntering ? 'none' : 'auto' }}>

      {/* Four panels around the door opening that shrink/fade when entering */}
      {/* Top panel */}
      <div
        className="absolute left-0 right-0 top-0 bg-cream"
        style={{
          zIndex: 2,
          height: isOpening
            ? (isEntering ? '0' : `calc(50% - ${holeHeight / 2}px)`)
            : '100%',
          opacity: isEntering ? 0 : 1,
          transition: isOpening
            ? 'height 3.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 2s ease-out'
            : 'none',
          transitionDelay: isEntering ? '0s, 2s' : '0s',
        }}
      />

      {/* Bottom panel */}
      <div
        className="absolute left-0 right-0 bottom-0 bg-cream"
        style={{
          zIndex: 2,
          height: isOpening
            ? (isEntering ? '0' : `calc(50% - ${holeHeight / 2}px)`)
            : '100%',
          opacity: isEntering ? 0 : 1,
          transition: isOpening
            ? 'height 3.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 2s ease-out'
            : 'none',
          transitionDelay: isEntering ? '0s, 2s' : '0s',
        }}
      />

      {/* Left panel */}
      <div
        className="absolute left-0 bg-cream"
        style={{
          zIndex: 2,
          top: isOpening ? `calc(50% - ${holeHeight / 2}px)` : '0',
          height: isOpening ? `${holeHeight}px` : '100%',
          width: isOpening
            ? (isEntering ? '0' : `calc(50% - ${holeWidth / 2}px)`)
            : '100%',
          opacity: isEntering ? 0 : 1,
          transition: isOpening
            ? 'width 3.5s cubic-bezier(0.22, 1, 0.36, 1), top 2.5s cubic-bezier(0.22, 1, 0.36, 1), height 2.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 2s ease-out'
            : 'none',
          transitionDelay: isEntering ? '0s, 0s, 0s, 2s' : '0s',
        }}
      />

      {/* Right panel */}
      <div
        className="absolute right-0 bg-cream"
        style={{
          zIndex: 2,
          top: isOpening ? `calc(50% - ${holeHeight / 2}px)` : '0',
          height: isOpening ? `${holeHeight}px` : '100%',
          width: isOpening
            ? (isEntering ? '0' : `calc(50% - ${holeWidth / 2}px)`)
            : '100%',
          opacity: isEntering ? 0 : 1,
          transition: isOpening
            ? 'width 3.5s cubic-bezier(0.22, 1, 0.36, 1), top 2.5s cubic-bezier(0.22, 1, 0.36, 1), height 2.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 2s ease-out'
            : 'none',
          transitionDelay: isEntering ? '0s, 0s, 0s, 2s' : '0s',
        }}
      />

      {/* Noise texture overlay on all panels */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          opacity: isEntering ? 0 : 0.03,
          transition: 'opacity 2s ease-out',
          transitionDelay: isEntering ? '2s' : '0s',
        }}
      >
        <svg width="100%" height="100%">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Corner decorations */}
      <div
        className="absolute inset-0 transition-opacity duration-1000 pointer-events-none"
        style={{ opacity: isEntering ? 0 : 1, zIndex: 3 }}
      >
        <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-charcoal/10" />
        <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-charcoal/10" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-charcoal/10" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-charcoal/10" />
      </div>

      {/* Door frame - zooms away when entering */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          zIndex: 4,
          transform: isEntering ? 'scale(20)' : 'scale(1)',
          opacity: isEntering ? 0 : 1,
          transition: isEntering
            ? 'transform 4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.5s ease-out'
            : 'none',
          transitionDelay: isEntering ? '0s, 1.8s' : '0s',
        }}
      >
        <div className="relative" style={{ width: '300px', height: '440px' }}>

          {/* Door frame SVG */}
          <svg viewBox="0 0 200 340" className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 8px 30px rgba(0,0,0,0.08))' }}>
            <path d="M10 340 L10 110 Q10 10 100 10 Q190 10 190 110 L190 340" fill="none" stroke="#2D2D2D" strokeWidth="3" className="door-line-draw" />
            <path d="M22 340 L22 115 Q22 28 100 28 Q178 28 178 115 L178 340" fill="none" stroke="#2D2D2D" strokeWidth="2" className="door-line-draw" style={{ animationDelay: '0.1s' }} />
            <g stroke="#2D2D2D" strokeWidth="1.5" fill="none" className="door-line-draw" style={{ animationDelay: '0.25s' }}>
              <path d="M100 48 Q95 38 100 28 Q105 38 100 48" />
              <path d="M100 48 Q90 43 85 48 Q90 53 100 48" />
              <path d="M100 48 Q110 43 115 48 Q110 53 100 48" />
              <path d="M85 48 Q70 43 55 53 Q50 63 60 73" />
              <path d="M60 73 Q50 78 44 90" />
              <circle cx="42" cy="97" r="5" />
              <path d="M115 48 Q130 43 145 53 Q150 63 140 73" />
              <path d="M140 73 Q150 78 156 90" />
              <circle cx="158" cy="97" r="5" />
            </g>
            <path d="M38 115 Q38 42 100 42 Q162 42 162 115" fill="none" stroke="#2D2D2D" strokeWidth="1.5" className="door-line-draw" style={{ animationDelay: '0.15s' }} />
            <line x1="38" y1="128" x2="162" y2="128" stroke="#2D2D2D" strokeWidth="1.5" />
            <line x1="5" y1="340" x2="195" y2="340" stroke="#2D2D2D" strokeWidth="3" />
          </svg>

          {/* Left door panel */}
          <div
            className="absolute bg-cream border-2 border-charcoal/40"
            style={{
              left: '18%',
              top: '38%',
              width: '29%',
              height: '59%',
              transformOrigin: 'left center',
              transform: `perspective(1000px) rotateY(${isOpening ? -110 : 0}deg)`,
              transition: 'transform 2.5s cubic-bezier(0.22, 1, 0.36, 1)',
              boxShadow: isOpening ? '15px 0 50px rgba(0,0,0,0.15)' : 'none',
              zIndex: 10,
            }}
          >
            <div className="absolute inset-2 flex flex-col gap-2 p-1.5 bg-cream">
              <div className="flex-[1.2] border-2 border-charcoal/20 rounded-sm bg-cream" />
              <div className="flex-[0.8] border-2 border-charcoal/20 rounded-sm bg-cream" />
              <div className="flex-[1.8] border-2 border-charcoal/20 rounded-sm bg-cream" />
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full border-2 border-charcoal/40 bg-cream" />
          </div>

          {/* Right door panel */}
          <div
            className="absolute bg-cream border-2 border-charcoal/40"
            style={{
              right: '18%',
              top: '38%',
              width: '29%',
              height: '59%',
              transformOrigin: 'right center',
              transform: `perspective(1000px) rotateY(${isOpening ? 110 : 0}deg)`,
              transition: 'transform 2.5s cubic-bezier(0.22, 1, 0.36, 1)',
              boxShadow: isOpening ? '-15px 0 50px rgba(0,0,0,0.15)' : 'none',
              zIndex: 10,
            }}
          >
            <div className="absolute inset-2 flex flex-col gap-2 p-1.5 bg-cream">
              <div className="flex-[1.2] border-2 border-charcoal/20 rounded-sm bg-cream" />
              <div className="flex-[0.8] border-2 border-charcoal/20 rounded-sm bg-cream" />
              <div className="flex-[1.8] border-2 border-charcoal/20 rounded-sm bg-cream" />
            </div>
            <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full border-2 border-charcoal/40 bg-cream" />
          </div>

          {/* Text below door */}
          <div
            className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center whitespace-nowrap transition-opacity duration-500"
            style={{ opacity: phase === 'drawing' ? 1 : 0 }}
          >
            <p className="font-serif text-lg text-charcoal tracking-wider">SARI STEINER</p>
            <p className="font-serif text-xs text-charcoal-muted italic mt-1">architecture & design</p>
          </div>
        </div>
      </div>
    </div>
  );
}
