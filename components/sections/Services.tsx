'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollPosition } from '@/hooks/useScroll';

const services = [
  {
    number: '01',
    title: 'Interior Design',
    description: 'Crafting refined interiors that balance beauty with function, from concept through final styling.',
    items: ['Space Planning', 'Material Selection', 'Custom Furniture', 'Lighting Design', 'Art Curation'],
  },
  {
    number: '02',
    title: 'Architecture',
    description: 'Thoughtful architectural solutions that honor context while embracing contemporary living.',
    items: ['New Construction', 'Renovations', 'Spatial Planning', 'Building Permits', 'Project Management'],
  },
  {
    number: '03',
    title: 'Consultation',
    description: 'Expert guidance for those who seek direction on their design journey.',
    items: ['Design Direction', 'Color Consultation', 'Vendor Selection', 'Project Review'],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { scrollY } = useScrollPosition();
  const [sectionTop, setSectionTop] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
      setSectionTop(sectionRef.current.offsetTop);
    }

    return () => observer.disconnect();
  }, []);

  const relativeScroll = Math.max(0, scrollY - sectionTop + 500);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-cream-dark py-40 md:py-56 overflow-hidden"
    >
      {/* Interior design inspired decorative elements */}

      {/* Sofa silhouette */}
      <div
        className="absolute top-[12%] right-[6%] w-48 h-28 pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${relativeScroll * 0.1}px)` }}
      >
        <svg viewBox="0 0 160 90" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 70 L10 40 Q10 25 25 25 L135 25 Q150 25 150 40 L150 70" />
          <path d="M10 70 Q10 80 20 80 L140 80 Q150 80 150 70" />
          <path d="M25 25 L25 15 Q25 10 35 10 L125 10 Q135 10 135 15 L135 25" />
          <line x1="55" y1="25" x2="55" y2="70" strokeDasharray="3 2" />
          <line x1="105" y1="25" x2="105" y2="70" strokeDasharray="3 2" />
        </svg>
      </div>

      {/* Pendant light */}
      <div
        className="absolute bottom-[30%] left-[4%] w-20 h-32 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${-relativeScroll * 0.08}px)` }}
      >
        <svg viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="30" y1="0" x2="30" y2="25" />
          <path d="M10 25 Q10 60 30 70 Q50 60 50 25" />
          <ellipse cx="30" cy="25" rx="20" ry="5" />
        </svg>
      </div>

      {/* Rug pattern */}
      <div
        className="absolute bottom-[10%] right-[15%] w-40 h-24 pointer-events-none opacity-[0.12]"
        style={{ transform: `translateY(${relativeScroll * 0.05}px)` }}
      >
        <svg viewBox="0 0 120 70" fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="5" y="5" width="110" height="60" />
          <rect x="15" y="15" width="90" height="40" />
          <line x1="60" y1="15" x2="60" y2="55" strokeDasharray="5 3" />
          <line x1="15" y1="35" x2="105" y2="35" strokeDasharray="5 3" />
        </svg>
      </div>

      {/* Floating letter */}
      <div
        className="absolute top-[10%] left-[3%] font-serif text-[14rem] text-charcoal/[0.02] pointer-events-none select-none"
        style={{ transform: `translateY(${relativeScroll * 0.12}px)` }}
      >
        S
      </div>

      {/* Vertical line */}
      <div className="absolute left-[50%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/20 to-transparent" />

      {/* Small arch */}
      <div
        className="absolute top-[50%] left-[8%] w-12 h-20 pointer-events-none opacity-[0.15]"
        style={{ transform: `translateY(${relativeScroll * 0.06}px)` }}
      >
        <svg viewBox="0 0 40 60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 60 L5 25 Q5 5 20 5 Q35 5 35 25 L35 60" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-5">
            <p
              className={`text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              WHAT WE DO
            </p>
            <div className="overflow-hidden">
              <h2
                className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                }`}
              >
                Services
              </h2>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-12">
            <p
              className={`font-sans text-sm text-charcoal-muted leading-[2] transition-all duration-1000 ease-out delay-400 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              A comprehensive approach to creating spaces that inspire and endure.
            </p>
          </div>
        </div>

        {/* Services - Asymmetric layout */}
        <div className="grid grid-cols-12 gap-8">
          {/* Service 1 - Large card, spans 7 columns */}
          <div
            className={`col-span-12 lg:col-span-7 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '300ms',
              transform: `translateY(${relativeScroll * 0.02}px)`,
            }}
            onMouseEnter={() => setActiveIndex(0)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div
              className="group relative p-12 md:p-16 bg-cream border border-charcoal/5 transition-all duration-500 h-full"
              style={{
                transform: activeIndex === 0 ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: activeIndex === 0 ? '0 30px 60px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {/* Corner decoration */}
              <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-charcoal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-charcoal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <span className="font-serif text-6xl text-charcoal/10 absolute top-8 right-8">
                {services[0].number}
              </span>

              <h3 className="font-serif text-3xl md:text-4xl text-charcoal font-light mb-6">
                {services[0].title}
              </h3>

              <div className="w-16 h-px bg-charcoal/20 mb-8 transition-all duration-500 group-hover:w-24 group-hover:bg-charcoal/40" />

              <p className="text-base text-charcoal-muted font-sans leading-[2] mb-10 max-w-md">
                {services[0].description}
              </p>

              <ul className="grid grid-cols-2 gap-4">
                {services[0].items.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-charcoal-light font-sans"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-charcoal/30 group-hover:bg-charcoal/60 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service 2 - Smaller, offset */}
          <div
            className={`col-span-12 lg:col-span-5 lg:mt-32 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '500ms',
              transform: `translateY(${-relativeScroll * 0.03}px)`,
            }}
            onMouseEnter={() => setActiveIndex(1)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div
              className="group relative p-10 md:p-12 bg-charcoal text-cream border border-charcoal transition-all duration-500 h-full"
              style={{
                transform: activeIndex === 1 ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: activeIndex === 1 ? '0 30px 60px rgba(0,0,0,0.2)' : 'none',
              }}
            >
              <span className="font-serif text-5xl text-cream/10 absolute top-6 right-6">
                {services[1].number}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl text-cream font-light mb-4">
                {services[1].title}
              </h3>

              <div className="w-12 h-px bg-cream/30 mb-6 transition-all duration-500 group-hover:w-20 group-hover:bg-cream/60" />

              <p className="text-sm text-cream/70 font-sans leading-[2] mb-8">
                {services[1].description}
              </p>

              <ul className="space-y-3">
                {services[1].items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-cream/60 font-sans"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cream/30 group-hover:bg-cream/60 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service 3 - Medium, offset left */}
          <div
            className={`col-span-12 lg:col-span-5 lg:col-start-2 lg:-mt-16 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '700ms',
              transform: `translateY(${relativeScroll * 0.025}px)`,
            }}
            onMouseEnter={() => setActiveIndex(2)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div
              className="group relative p-10 md:p-12 bg-cream border border-charcoal/10 transition-all duration-500"
              style={{
                transform: activeIndex === 2 ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: activeIndex === 2 ? '0 30px 60px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {/* Decorative arch */}
              <svg
                className="absolute -top-px -right-px w-20 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                viewBox="0 0 80 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M80 120 L80 40 Q80 0 40 0 Q0 0 0 40" className="text-charcoal/20" />
              </svg>

              <span className="font-serif text-5xl text-charcoal/10 absolute top-6 right-6">
                {services[2].number}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-light mb-4">
                {services[2].title}
              </h3>

              <div className="w-12 h-px bg-charcoal/20 mb-6 transition-all duration-500 group-hover:w-20 group-hover:bg-charcoal/40" />

              <p className="text-sm text-charcoal-muted font-sans leading-[2] mb-8">
                {services[2].description}
              </p>

              <ul className="space-y-3">
                {services[2].items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-charcoal-light font-sans"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-charcoal/30 group-hover:bg-charcoal/60 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Process quote - floating */}
        <div
          className={`mt-32 max-w-lg mx-auto text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transitionDelay: '900ms',
            transform: `translateY(${-relativeScroll * 0.02}px)`,
          }}
        >
          <blockquote className="relative">
            <span className="font-serif text-6xl text-charcoal/10 absolute -top-8 -left-4">"</span>
            <p className="font-serif text-2xl text-charcoal italic leading-relaxed">
              Every project begins with a conversation.
            </p>
            <span className="font-serif text-6xl text-charcoal/10 absolute -bottom-12 -right-4">"</span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
