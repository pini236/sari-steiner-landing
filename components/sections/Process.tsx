'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollPosition } from '@/hooks/useScroll';

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding your vision, lifestyle, and aspirations through thoughtful conversation.',
  },
  {
    number: '02',
    title: 'Envision',
    description: 'Crafting concepts that translate your dreams into tangible spatial narratives.',
  },
  {
    number: '03',
    title: 'Refine',
    description: 'Perfecting every detail through collaboration and iterative design exploration.',
  },
  {
    number: '04',
    title: 'Realize',
    description: 'Bringing your space to life with meticulous execution and artful curation.',
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollY } = useScrollPosition();
  const [sectionTop, setSectionTop] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
      setSectionTop(sectionRef.current.offsetTop);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-advance steps when visible
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const relativeScroll = Math.max(0, scrollY - sectionTop + 400);

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal py-40 md:py-56 overflow-hidden"
    >
      {/* Interior design inspired decorative elements */}

      {/* Blueprint/floor plan */}
      <div
        className="absolute top-[10%] left-[8%] w-48 h-48 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${relativeScroll * 0.1}px)` }}
      >
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1" className="text-cream">
          <rect x="10" y="10" width="100" height="100" />
          <line x1="10" y1="60" x2="55" y2="60" />
          <line x1="65" y1="60" x2="110" y2="60" />
          <line x1="60" y1="10" x2="60" y2="45" />
          <line x1="60" y1="75" x2="60" y2="110" />
          <rect x="20" y="20" width="30" height="30" strokeDasharray="4 2" />
          <circle cx="85" cy="85" r="15" strokeDasharray="4 2" />
        </svg>
      </div>

      {/* Drafting compass */}
      <div
        className="absolute bottom-[25%] right-[6%] w-24 h-32 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${-relativeScroll * 0.08}px) rotate(${5 + relativeScroll * 0.01}deg)` }}
      >
        <svg viewBox="0 0 70 100" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cream">
          <circle cx="35" cy="15" r="8" />
          <line x1="35" y1="23" x2="15" y2="95" />
          <line x1="35" y1="23" x2="55" y2="95" />
          <path d="M15 95 Q35 85 55 95" strokeDasharray="3 2" />
        </svg>
      </div>

      {/* Large floating number */}
      <div
        className="absolute top-[5%] right-[5%] font-serif text-[20rem] text-cream/[0.02] pointer-events-none select-none leading-none"
        style={{ transform: `translateY(${relativeScroll * 0.15}px)` }}
      >
        {String(activeStep + 1).padStart(2, '0')}
      </div>

      {/* Vertical lines */}
      <div className="absolute left-[25%] top-0 w-px h-full bg-gradient-to-b from-transparent via-cream/20 to-transparent" />
      <div className="absolute right-[30%] top-0 w-px h-full bg-gradient-to-b from-transparent via-cream/20 to-transparent" />

      {/* Ruler */}
      <div
        className="absolute top-[45%] right-[3%] w-8 h-40 pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${relativeScroll * 0.06}px)` }}
      >
        <svg viewBox="0 0 20 120" fill="none" stroke="currentColor" strokeWidth="1" className="text-cream">
          <rect x="2" y="2" width="16" height="116" />
          <line x1="2" y1="20" x2="10" y2="20" />
          <line x1="2" y1="40" x2="10" y2="40" />
          <line x1="2" y1="60" x2="10" y2="60" />
          <line x1="2" y1="80" x2="10" y2="80" />
          <line x1="2" y1="100" x2="10" y2="100" />
        </svg>
      </div>

      {/* Pencil */}
      <div
        className="absolute bottom-[15%] left-[5%] w-6 h-28 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${-relativeScroll * 0.05}px) rotate(-15deg)` }}
      >
        <svg viewBox="0 0 15 80" fill="none" stroke="currentColor" strokeWidth="1" className="text-cream">
          <path d="M3 70 L3 15 L7.5 5 L12 15 L12 70" />
          <line x1="3" y1="70" x2="12" y2="70" />
          <line x1="3" y1="15" x2="12" y2="15" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-6">
            <p
              className={`text-[10px] tracking-elegant text-cream/50 mb-4 font-sans transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              THE APPROACH
            </p>
            <div className="overflow-hidden">
              <h2
                className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light text-cream leading-[1.1] transition-all duration-1000 ease-out delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                }`}
              >
                How We Work
              </h2>
            </div>
          </div>
        </div>

        {/* Process steps - asymmetric timeline */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Step indicators */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-8">
              {steps.map((step, i) => (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(i)}
                  className={`group flex items-center gap-4 text-left transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <span
                    className={`font-serif text-3xl transition-all duration-500 ${
                      activeStep === i ? 'text-cream' : 'text-cream/20'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="relative overflow-hidden">
                    <span
                      className={`block text-sm font-sans tracking-wide transition-all duration-500 ${
                        activeStep === i ? 'text-cream' : 'text-cream/40'
                      }`}
                    >
                      {step.title}
                    </span>
                    <div
                      className={`absolute bottom-0 left-0 h-px bg-cream transition-all duration-500 ${
                        activeStep === i ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Active step content */}
          <div
            className="lg:col-span-7 lg:col-start-6"
            style={{ transform: `translateY(${-relativeScroll * 0.03}px)` }}
          >
            <div className="relative min-h-[400px] flex items-center">
              {/* Background arch */}
              <svg
                className="absolute inset-0 w-full h-full opacity-5"
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M50 400 L50 150 Q50 50 200 50 Q350 50 350 150 L350 400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-cream"
                />
              </svg>

              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out ${
                    activeStep === i
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8 pointer-events-none'
                  }`}
                >
                  <div className="relative">
                    {/* Large step number */}
                    <span className="font-serif text-[8rem] md:text-[12rem] text-cream/5 absolute -top-20 -left-8 leading-none select-none">
                      {step.number}
                    </span>

                    <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-light mb-8 relative z-10">
                      {step.title}
                    </h3>

                    <div className="w-20 h-px bg-cream/30 mb-8" />

                    <p className="font-sans text-lg md:text-xl text-cream/60 leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-16 flex gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className="h-px flex-1 bg-cream/10 overflow-hidden cursor-pointer"
                  onClick={() => setActiveStep(i)}
                >
                  <div
                    className={`h-full bg-cream transition-all duration-500 ${
                      activeStep === i ? 'w-full' : activeStep > i ? 'w-full' : 'w-0'
                    }`}
                    style={{
                      transitionDuration: activeStep === i ? '3000ms' : '500ms',
                      transitionTimingFunction: 'linear',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
