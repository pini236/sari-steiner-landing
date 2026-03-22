'use client';

import { useEffect, useRef, useState } from 'react';

const words = [
  'Timeless',
  'Elegant',
  'Refined',
  'Sophisticated',
  'Artful',
  'Bespoke',
  'Curated',
  'Harmonious',
];

export function Marquee() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const reversedWords = [...words].reverse();

  return (
    <div
      ref={sectionRef}
      className="relative bg-cream py-20 overflow-hidden"
    >
      {/* Top and bottom gold dividers */}
      <div className="absolute top-0 left-[5%] right-[5%] section-divider" />
      <div className="absolute bottom-0 left-[5%] right-[5%] section-divider" />

      {/* Edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

      {/* First marquee */}
      <div
        className={`flex whitespace-nowrap transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="animate-marquee flex">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal/[0.07] mx-8 md:mx-12"
            >
              {word}
              <span className="mx-8 md:mx-12 text-gold/20">&#xb7;</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex" aria-hidden="true">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal/[0.07] mx-8 md:mx-12"
            >
              {word}
              <span className="mx-8 md:mx-12 text-gold/20">&#xb7;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Second marquee — reversed, gold tinted */}
      <div
        className={`flex whitespace-nowrap mt-8 transition-opacity duration-1000 delay-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="animate-marquee-reverse flex">
          {[...reversedWords, ...reversedWords].map((word, i) => (
            <span
              key={i}
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-gold/[0.08] italic mx-6 md:mx-10"
            >
              {word}
              <span className="mx-6 md:mx-10 text-gold/[0.06]">&mdash;</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee-reverse flex" aria-hidden="true">
          {[...reversedWords, ...reversedWords].map((word, i) => (
            <span
              key={i}
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-gold/[0.08] italic mx-6 md:mx-10"
            >
              {word}
              <span className="mx-6 md:mx-10 text-gold/[0.06]">&mdash;</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
