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
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative bg-cream py-16 overflow-hidden border-y border-charcoal/5"
    >
      {/* First marquee - left to right */}
      <div
        className={`flex whitespace-nowrap transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="animate-marquee flex">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal/10 mx-8 md:mx-12"
            >
              {word}
              <span className="mx-8 md:mx-12 text-charcoal/20">·</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex" aria-hidden="true">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal/10 mx-8 md:mx-12"
            >
              {word}
              <span className="mx-8 md:mx-12 text-charcoal/20">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Second marquee - right to left (reversed) */}
      <div
        className={`flex whitespace-nowrap mt-6 transition-opacity duration-1000 delay-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="animate-marquee-reverse flex">
          {[...words.reverse(), ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-charcoal/5 italic mx-6 md:mx-10"
            >
              {word}
              <span className="mx-6 md:mx-10 text-charcoal/10">—</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee-reverse flex" aria-hidden="true">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="font-serif text-2xl md:text-3xl lg:text-4xl text-charcoal/5 italic mx-6 md:mx-10"
            >
              {word}
              <span className="mx-6 md:mx-10 text-charcoal/10">—</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
