'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useScrollPosition } from '@/hooks/useScroll';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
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

  const relativeScroll = Math.max(0, scrollY - sectionTop + 400);
  const parallax1 = relativeScroll * 0.1;
  const parallax2 = relativeScroll * 0.15;
  const parallax3 = relativeScroll * 0.08;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-cream-dark py-40 md:py-56 overflow-hidden"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-[10%] right-[10%] section-divider" />

      {/* Decorative elements — refined */}
      <div
        className="absolute -left-16 top-[15%] w-[280px] h-[400px] pointer-events-none opacity-[0.06]"
        style={{ transform: `translateY(${parallax1}px)` }}
      >
        <svg viewBox="0 0 140 200" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M10 200 L10 70 Q10 10 70 10 Q130 10 130 70 L130 200" />
          <path d="M20 200 L20 75 Q20 20 70 20 Q120 20 120 75 L120 200" />
        </svg>
      </div>

      <div
        className="absolute right-[8%] top-[10%] w-32 h-40 pointer-events-none opacity-[0.06]"
        style={{ transform: `translateY(${parallax2}px)` }}
      >
        <svg viewBox="0 0 100 130" fill="none" stroke="currentColor" strokeWidth="1">
          <line x1="50" y1="0" x2="50" y2="30" />
          <ellipse cx="50" cy="35" rx="25" ry="8" />
          <path d="M25 35 Q15 50 20 70" />
          <path d="M75 35 Q85 50 80 70" />
          <circle cx="20" cy="75" r="8" />
          <circle cx="80" cy="75" r="8" />
          <circle cx="50" cy="85" r="10" />
        </svg>
      </div>

      {/* Gold accent lines */}
      <div className="absolute left-[15%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      <div className="absolute right-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      {/* Floating words */}
      <div
        className="absolute top-[15%] left-[8%] font-serif text-7xl md:text-8xl text-charcoal/[0.02] pointer-events-none select-none"
        style={{ transform: `translateY(${parallax2}px) rotate(-5deg)` }}
      >
        space
      </div>
      <div
        className="absolute bottom-[20%] right-[5%] font-serif text-6xl md:text-7xl text-charcoal/[0.02] pointer-events-none select-none italic"
        style={{ transform: `translateY(${-parallax1}px) rotate(3deg)` }}
      >
        soul
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Main headline */}
        <div className="mb-32">
          <p
            className={`text-[10px] tracking-elegant text-gold-dark mb-8 font-sans transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            THE PHILOSOPHY
          </p>

          <div className="overflow-hidden">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
            >
              Design is a
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] transition-all duration-1000 ease-out delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ transform: `translateX(${parallax3}px)` }}
            >
              <span className="italic text-gradient-gold">dialogue</span>
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
            >
              between <span className="italic text-gradient-gold">space</span>
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ transform: `translateX(${-parallax3 * 0.5}px)` }}
            >
              & <span className="italic text-gradient-gold">soul</span>
            </h2>
          </div>
        </div>

        {/* Content grid — split-screen inspired */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image — with reveal mask */}
          <div
            className={`lg:col-span-5 lg:col-start-1 transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transform: `translateY(${parallax1 * 0.5}px)` }}
          >
            <div className="relative group">
              {/* Golden frame accent */}
              <div
                className="absolute -top-4 -left-4 w-full h-full border border-gold/20 transition-all duration-700 group-hover:border-gold/40 group-hover:-top-6 group-hover:-left-6"
              />
              <div className="relative aspect-[3/4] overflow-hidden">
                <div className={isVisible ? 'image-reveal' : 'opacity-0'} style={{ animationDelay: '0.6s', width: '100%', height: '100%' }}>
                  <Image
                    src="/images/portrait.jpg"
                    alt="Sari Steiner"
                    fill
                    className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                {/* Golden corner accent */}
                <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              <p className="mt-6 text-[10px] tracking-elegant text-gold-dark font-sans flex items-center gap-3">
                <span className="w-8 h-px bg-gold/40" />
                FOUNDER & PRINCIPAL
              </p>
            </div>
          </div>

          {/* Text content */}
          <div
            className={`lg:col-span-5 lg:col-start-8 lg:mt-32 transition-all duration-1000 ease-out delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="space-y-8">
              <p className="font-sans text-base text-charcoal-muted leading-[2]">
                With over a decade of experience, Sari Steiner crafts spaces that honor both heritage and modernity. Based in Tel Aviv, her work spans residential sanctuaries and thoughtful commercial environments.
              </p>

              <p className="font-sans text-base text-charcoal-muted leading-[2]">
                Drawing from classical architecture and vintage European aesthetics, each project becomes a timeless expression of its inhabitants.
              </p>

              <blockquote className="pl-8 border-l-2 border-gold/40 my-12">
                <p className="font-serif text-2xl text-charcoal italic leading-relaxed">
                  "Every space has a story waiting to be told."
                </p>
              </blockquote>

              {/* Stats with gold accents */}
              <div className="flex gap-12 pt-8">
                {[
                  { number: '10+', label: 'Years' },
                  { number: '50+', label: 'Projects' },
                  { number: '3', label: 'Awards' },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`transition-all duration-700 ease-out ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${800 + i * 100}ms` }}
                  >
                    <p className="font-serif text-4xl text-gradient-gold font-light">{stat.number}</p>
                    <p className="text-[9px] tracking-wide-elegant text-charcoal-muted font-sans mt-1">
                      {stat.label.toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
