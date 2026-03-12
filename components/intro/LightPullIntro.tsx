'use client';

import { useEffect, useState } from 'react';
import { useScrollPosition } from '@/hooks/useScroll';

export function LightPullIntro() {
  const [phase, setPhase] = useState<'dark' | 'pulling' | 'lighting' | 'revealed'>('dark');
  const [pullProgress, setPullProgress] = useState(0);
  const [bounceTime, setBounceTime] = useState(0);
  const { scrollY } = useScrollPosition();

  // Start the pull animation after a brief pause
  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('pulling'), 1500);
    return () => clearTimeout(timer1);
  }, []);

  // Handle the pull animation
  useEffect(() => {
    if (phase !== 'pulling') return;

    let frame: number;
    let start: number | null = null;
    const duration = 500;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);
      setPullProgress(eased);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setPhase('lighting');
        setBounceTime(Date.now());
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  // Transition to revealed
  useEffect(() => {
    if (phase === 'lighting') {
      const timer = setTimeout(() => setPhase('revealed'), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Bounce animation for chandelier after pull
  const [bounce, setBounce] = useState(0);
  useEffect(() => {
    if (phase !== 'lighting' && phase !== 'revealed') return;

    let frame: number;
    const animate = () => {
      const elapsed = Date.now() - bounceTime;
      const damping = Math.exp(-elapsed / 600);
      const oscillation = Math.sin(elapsed / 100) * damping * 8;
      setBounce(oscillation);

      if (damping > 0.01) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [phase, bounceTime]);

  const isLit = phase === 'lighting' || phase === 'revealed';
  const isPulling = phase === 'pulling';
  const isDark = phase === 'dark';
  const isRevealed = phase === 'revealed';

  // Pull string extension
  const stringExtension = isPulling ? Math.sin(pullProgress * Math.PI) * 25 : 0;

  // Chandelier fades and moves up as you scroll (faster on mobile)
  const chandelierOpacity = isRevealed ? Math.max(1 - scrollY / 150, 0) : 1;
  const chandelierY = isRevealed ? -scrollY * 0.8 : 0;

  return (
    <>
      {/* Dark overlay - fades away */}
      <div
        className="fixed inset-0 z-[100] overflow-hidden"
        style={{
          opacity: isLit ? 0 : 1,
          transition: 'opacity 1.8s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: isDark || isPulling ? 'auto' : 'none',
        }}
      >
        {/* Dark background with subtle gradient to highlight lamp area */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 15%, rgba(40,38,35,0.92) 0%, rgba(18,16,14,0.97) 50%)',
          }}
        />

        {/* Sari Steiner text in darkness */}
        <div
          className="absolute top-[55%] left-1/2 -translate-x-1/2 text-center"
          style={{
            opacity: isDark ? 0.6 : 0,
            transition: 'opacity 0.8s ease-out',
          }}
        >
          <h1 className="font-serif text-3xl md:text-4xl text-cream/70 tracking-[0.2em] font-light">
            SARI STEINER
          </h1>
          <p className="font-serif text-xs text-cream/35 italic mt-3 tracking-wider">
            architecture & design
          </p>
        </div>
      </div>

      {/* The lamp - classic bell shade, centered, scrolls away */}
      <div
        className="fixed inset-x-0 top-0 z-[101] pointer-events-none flex justify-center"
        style={{
          opacity: chandelierOpacity,
          transform: `translateY(${chandelierY}px)`,
        }}
      >
        <svg
          className="w-[100px] h-[200px] md:w-[140px] md:h-[280px]"
          viewBox="0 0 140 280"
          style={{
            filter: isLit
              ? 'drop-shadow(0 0 50px rgba(255,220,150,0.6))'
              : 'drop-shadow(0 0 25px rgba(180,165,140,0.3))',
            transition: 'filter 0.8s ease-out',
            transform: `translateY(${bounce}px)`,
          }}
        >
          {/* Ceiling rose - decorative circular mount */}
          <circle cx="70" cy="8" r="10" fill="none" stroke={isLit ? '#3D3D3D' : '#a89880'} strokeWidth="1.5" />
          <circle cx="70" cy="8" r="5" fill="none" stroke={isLit ? '#3D3D3D' : '#a89880'} strokeWidth="1" />
          <circle cx="70" cy="8" r="2" fill={isLit ? '#3D3D3D' : '#a89880'} />

          {/* Chain/cord - elegant linked design */}
          <g stroke={isLit ? '#3D3D3D' : '#a89880'} strokeWidth="1.5" fill="none">
            <path d="M70 18 L70 32" />
            <ellipse cx="70" cy="37" rx="3" ry="5" />
            <path d="M70 42 L70 52" />
            <ellipse cx="70" cy="57" rx="3" ry="5" />
            <path d="M70 62 L70 72" />
          </g>

          {/* Lamp fixture top - decorative cap */}
          <path
            d="M58 75 Q58 68 70 68 Q82 68 82 75"
            fill="none"
            stroke={isLit ? '#3D3D3D' : '#a89880'}
            strokeWidth="1.5"
          />

          {/* Classic bell-shaped shade - line art style */}
          <g stroke={isLit ? '#3D3D3D' : '#b8a890'} fill="none">
            {/* Main shade outline */}
            <path
              d="M40 78
                 Q34 84 32 100
                 Q30 120 34 142
                 Q36 152 50 158
                 L90 158
                 Q104 152 106 142
                 Q110 120 108 100
                 Q106 84 100 78
                 Q88 72 70 72
                 Q52 72 40 78"
              strokeWidth="2"
            />

            {/* Inner shade line */}
            <path
              d="M45 80
                 Q40 87 38 100
                 Q36 118 39 138
                 Q41 148 52 153
                 L88 153
                 Q99 148 101 138
                 Q104 118 102 100
                 Q100 87 95 80"
              strokeWidth="1"
            />

            {/* Decorative scalloped bottom edge */}
            <path
              d="M34 142
                 Q40 148 46 144
                 Q52 140 58 144
                 Q64 148 70 144
                 Q76 140 82 144
                 Q88 148 94 144
                 Q100 140 106 144"
              strokeWidth="1.5"
            />

            {/* Decorative bands near top */}
            <path d="M43 88 Q70 82 97 88" strokeWidth="1" />
            <path d="M41 94 Q70 88 99 94" strokeWidth="1" />
          </g>

          {/* Bulb area - glows when lit */}
          <ellipse
            cx="70"
            cy="125"
            rx="18"
            ry="22"
            fill={isLit ? 'rgba(255,248,230,0.9)' : 'rgba(200,180,150,0.08)'}
            stroke={isLit ? 'none' : '#b8a890'}
            strokeWidth="1"
            strokeDasharray={isLit ? 'none' : '3 2'}
            style={{ transition: 'fill 0.5s ease-out' }}
          />

          {/* Finial at bottom */}
          <circle cx="70" cy="164" r="4" fill="none" stroke={isLit ? '#3D3D3D' : '#a89880'} strokeWidth="1.5" />
          <path d="M70 168 L70 175" stroke={isLit ? '#3D3D3D' : '#a89880'} strokeWidth="1.5" />
          <circle cx="70" cy="178" r="2" fill={isLit ? '#3D3D3D' : '#a89880'} />

          {/* Pull string */}
          <g transform={`translate(0, ${bounce * 0.5})`}>
            {/* String */}
            <path
              d={`M70 180
                  Q72 ${190 + stringExtension * 0.3} 70 ${200 + stringExtension * 0.6}
                  Q68 ${210 + stringExtension * 0.8} 70 ${218 + stringExtension}`}
              fill="none"
              stroke={isLit ? '#3D3D3D' : '#a89880'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Pull ornament - elegant acorn shape */}
            <g transform={`translate(70, ${224 + stringExtension})`}>
              {/* Small ring */}
              <circle cx="0" cy="0" r="3" fill="none" stroke={isLit ? '#3D3D3D' : '#b8a890'} strokeWidth="1.5" />
              {/* Ornament body */}
              <path
                d="M-5 6 Q-6 10 -5 15 Q0 22 5 15 Q6 10 5 6 Q0 4 -5 6"
                fill="none"
                stroke={isLit ? '#3D3D3D' : '#b8a890'}
                strokeWidth="2"
              />
              {/* Cap detail */}
              <path d="M-3 8 Q0 6 3 8" fill="none" stroke={isLit ? '#3D3D3D' : '#b8a890'} strokeWidth="1" />
            </g>
          </g>

          {/* Light rays when lit */}
          {isLit && (
            <g stroke="rgba(255,240,200,0.4)" strokeWidth="1">
              <line x1="70" y1="150" x2="70" y2="175" />
              <line x1="52" y1="145" x2="35" y2="168" />
              <line x1="88" y1="145" x2="105" y2="168" />
              <line x1="42" y1="135" x2="20" y2="155" />
              <line x1="98" y1="135" x2="120" y2="155" />
            </g>
          )}
        </svg>

        {/* Warm glow effect */}
        <div
          className="absolute top-24 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,235,200,0.4) 0%, transparent 65%)',
            opacity: isLit ? 1 : 0,
            transition: 'opacity 1s ease-out',
            filter: 'blur(25px)',
          }}
        />
      </div>
    </>
  );
}
