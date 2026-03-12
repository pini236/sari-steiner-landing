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
      {/* Interior design inspired decorative elements */}

      {/* Large arched mirror frame */}
      <div
        className="absolute -left-16 top-[15%] w-[280px] h-[400px] pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${parallax1}px)` }}
      >
        <svg viewBox="0 0 140 200" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M10 200 L10 70 Q10 10 70 10 Q130 10 130 70 L130 200" />
          <path d="M20 200 L20 75 Q20 20 70 20 Q120 20 120 75 L120 200" />
        </svg>
      </div>

      {/* Chandelier silhouette */}
      <div
        className="absolute right-[8%] top-[10%] w-32 h-40 pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${parallax2}px)` }}
      >
        <svg viewBox="0 0 100 130" fill="none" stroke="currentColor" strokeWidth="1">
          <line x1="50" y1="0" x2="50" y2="30" />
          <ellipse cx="50" cy="35" rx="25" ry="8" />
          <path d="M25 35 Q15 50 20 70" />
          <path d="M75 35 Q85 50 80 70" />
          <path d="M35 38 Q30 55 35 75" />
          <path d="M65 38 Q70 55 65 75" />
          <circle cx="20" cy="75" r="8" />
          <circle cx="80" cy="75" r="8" />
          <circle cx="35" cy="80" r="6" />
          <circle cx="65" cy="80" r="6" />
          <circle cx="50" cy="85" r="10" />
        </svg>
      </div>

      {/* Vertical decorative lines */}
      <div className="absolute left-[15%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/20 to-transparent" />
      <div className="absolute right-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/20 to-transparent" />

      {/* Vase silhouette */}
      <div
        className="absolute bottom-[25%] right-[12%] w-20 h-32 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${-parallax1}px)` }}
      >
        <svg viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M25 10 Q15 10 15 20 L15 25 Q5 40 10 70 Q12 90 20 95 L40 95 Q48 90 50 70 Q55 40 45 25 L45 20 Q45 10 35 10 Z" />
          <ellipse cx="30" cy="10" rx="8" ry="3" />
          <path d="M20 20 Q25 15 30 8" />
          <path d="M20 30 Q25 40 30 25" />
        </svg>
      </div>

      {/* Floating words - parallax */}
      <div
        className="absolute top-[15%] left-[8%] font-serif text-7xl md:text-8xl text-charcoal/[0.03] pointer-events-none select-none"
        style={{ transform: `translateY(${parallax2}px) rotate(-5deg)` }}
      >
        space
      </div>
      <div
        className="absolute bottom-[20%] right-[5%] font-serif text-6xl md:text-7xl text-charcoal/[0.03] pointer-events-none select-none italic"
        style={{ transform: `translateY(${-parallax1}px) rotate(3deg)` }}
      >
        soul
      </div>

      {/* Window frame */}
      <div
        className="absolute bottom-[15%] left-[5%] w-24 h-36 pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${parallax3}px)` }}
      >
        <svg viewBox="0 0 80 120" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="70" height="110" />
          <line x1="40" y1="5" x2="40" y2="115" />
          <line x1="5" y1="60" x2="75" y2="60" />
          <path d="M10 10 L35 55 M45 10 L70 55" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Main headline - full width, dramatic */}
        <div className="mb-32">
          <p
            className={`text-[10px] tracking-elegant text-charcoal-muted mb-8 font-sans transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            THE PHILOSOPHY
          </p>

          {/* Animated headline with staggered words */}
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
              <span className="italic text-charcoal-light">dialogue</span>
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
            >
              between <span className="italic text-charcoal-light">space</span>
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ transform: `translateX(${-parallax3 * 0.5}px)` }}
            >
              & <span className="italic text-charcoal-light">soul</span>
            </h2>
          </div>
        </div>

        {/* Content grid - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Image - offset position */}
          <div
            className={`lg:col-span-5 lg:col-start-1 transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transform: `translateY(${parallax1 * 0.5}px)` }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border border-charcoal/10" />
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/portrait.jpg"
                  alt="Sari Steiner"
                  fill
                  className="object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              <p className="mt-6 text-[10px] tracking-elegant text-charcoal-muted font-sans">
                FOUNDER & PRINCIPAL
              </p>
            </div>
          </div>

          {/* Text content - offset right */}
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

              <blockquote className="pl-8 border-l border-charcoal/20 my-12">
                <p className="font-serif text-2xl text-charcoal italic leading-relaxed">
                  "Every space has a story waiting to be told."
                </p>
              </blockquote>

              {/* Stats - horizontal */}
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
                    <p className="font-serif text-4xl text-charcoal font-light">{stat.number}</p>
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
