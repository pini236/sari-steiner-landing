'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollPosition } from '@/hooks/useScroll';

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding your vision, lifestyle, and aspirations through thoughtful conversation.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="30" cy="30" r="25" />
        <circle cx="30" cy="30" r="15" strokeDasharray="4 3" />
        <circle cx="30" cy="30" r="5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Envision',
    description: 'Crafting concepts that translate your dreams into tangible spatial narratives.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 50 L10 20 Q10 10 30 10 Q50 10 50 20 L50 50" />
        <path d="M15 50 L15 22 Q15 14 30 14 Q45 14 45 22 L45 50" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Refine',
    description: 'Perfecting every detail through collaboration and iterative design exploration.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="8" y="8" width="44" height="44" />
        <line x1="8" y1="30" x2="52" y2="30" strokeDasharray="4 3" />
        <line x1="30" y1="8" x2="30" y2="52" strokeDasharray="4 3" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Realize',
    description: 'Bringing your space to life with meticulous execution and artful curation.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M30 5 L30 20" />
        <path d="M18 30 Q18 38 25 42 L35 42 Q42 38 42 30 Q42 22 30 22 Q18 22 18 30" />
        <line x1="25" y1="42" x2="25" y2="55" />
        <line x1="35" y1="42" x2="35" y2="55" />
        <path d="M22 55 L38 55" />
      </svg>
    ),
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
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
      setSectionTop(sectionRef.current.offsetTop);
    }

    return () => observer.disconnect();
  }, []);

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
      {/* Gold decorative elements on dark bg */}
      <div
        className="absolute top-[10%] left-[8%] w-48 h-48 pointer-events-none opacity-[0.08]"
        style={{ transform: `translateY(${relativeScroll * 0.1}px)` }}
      >
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold">
          <rect x="10" y="10" width="100" height="100" />
          <line x1="10" y1="60" x2="55" y2="60" />
          <line x1="65" y1="60" x2="110" y2="60" />
          <line x1="60" y1="10" x2="60" y2="45" />
          <line x1="60" y1="75" x2="60" y2="110" />
        </svg>
      </div>

      {/* Large floating number */}
      <div
        className="absolute top-[5%] right-[5%] font-serif text-[20rem] text-cream/[0.015] pointer-events-none select-none leading-none"
        style={{ transform: `translateY(${relativeScroll * 0.15}px)` }}
      >
        {String(activeStep + 1).padStart(2, '0')}
      </div>

      {/* Golden accent lines */}
      <div className="absolute left-[25%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      <div className="absolute right-[30%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-6">
            <p
              className={`text-[10px] tracking-elegant text-gold/60 mb-4 font-sans transition-all duration-1000 ease-out ${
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

        {/* Process steps */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Step indicators with icons */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-6">
              {steps.map((step, i) => (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(i)}
                  className={`group flex items-center gap-4 text-left transition-all duration-500 w-full ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  {/* Step icon */}
                  <div
                    className={`w-10 h-10 transition-all duration-500 ${
                      activeStep === i ? 'text-gold opacity-100' : 'text-cream/20 opacity-50'
                    }`}
                  >
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-serif text-2xl transition-all duration-500 ${
                          activeStep === i ? 'text-gold' : 'text-cream/20'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-sm font-sans tracking-wide transition-all duration-500 ${
                          activeStep === i ? 'text-cream' : 'text-cream/30'
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                    <div
                      className={`h-px mt-2 transition-all duration-500 ${
                        activeStep === i ? 'w-full' : 'w-0'
                      }`}
                      style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }}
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
              {/* Background arch with gold */}
              <svg
                className="absolute inset-0 w-full h-full opacity-[0.04]"
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M50 400 L50 150 Q50 50 200 50 Q350 50 350 150 L350 400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-gold"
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
                    <span className="font-serif text-[8rem] md:text-[12rem] text-gold/[0.04] absolute -top-20 -left-8 leading-none select-none">
                      {step.number}
                    </span>

                    <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-light mb-8 relative z-10">
                      {step.title}
                    </h3>

                    <div className="w-20 h-px mb-8" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />

                    <p className="font-sans text-lg md:text-xl text-cream/50 leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress bar with gold */}
            <div className="mt-16 flex gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className="h-px flex-1 bg-cream/10 overflow-hidden cursor-pointer"
                  onClick={() => setActiveStep(i)}
                >
                  <div
                    className={`h-full transition-all ${
                      activeStep === i ? 'w-full' : activeStep > i ? 'w-full' : 'w-0'
                    }`}
                    style={{
                      background: 'linear-gradient(90deg, var(--color-gold-dark), var(--color-gold))',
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
