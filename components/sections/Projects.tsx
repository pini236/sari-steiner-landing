'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { useScrollPosition } from '@/hooks/useScroll';

const projects = [
  {
    id: 1,
    title: 'Neve Tzedek Villa',
    category: 'Residential',
    year: '2024',
    location: 'Tel Aviv',
    image: '/images/project-1.jpg',
    description: 'A seamless blend of Mediterranean heritage and contemporary luxury in the heart of Neve Tzedek.',
  },
  {
    id: 2,
    title: 'Boutique Hotel',
    category: 'Hospitality',
    year: '2023',
    location: 'Jaffa',
    image: '/images/project-2.jpg',
    description: 'Twelve suites where ancient stone walls meet curated modern furnishings.',
  },
  {
    id: 3,
    title: 'Modern Classic',
    category: 'Residential',
    year: '2023',
    location: 'Herzliya',
    image: '/images/project-3.jpg',
    description: 'Clean lines softened by warm materials and a palette drawn from the Pituach coastline.',
  },
  {
    id: 4,
    title: 'Heritage Home',
    category: 'Restoration',
    year: '2022',
    location: 'Old Jaffa',
    image: '/images/project-4.jpg',
    description: 'Restoring a century-old Ottoman residence while weaving in a narrative of modern living.',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const { scrollY } = useScrollPosition();
  const [sectionTop, setSectionTop] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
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

  const getCardTransform = useCallback((index: number) => {
    const isHovered = hoveredCard === index;
    const isOtherHovered = hoveredCard !== null && hoveredCard !== index;

    if (isHovered) {
      return {
        transform: 'translateY(-16px) scale(1.02)',
        zIndex: 10,
        boxShadow: '0 40px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(196,169,125,0.2)',
      };
    }
    if (isOtherHovered) {
      return {
        transform: 'translateY(4px) scale(0.98)',
        zIndex: 1,
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
      };
    }
    return {
      transform: 'translateY(0) scale(1)',
      zIndex: 2,
      boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
    };
  }, [hoveredCard]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-cream py-40 md:py-56 overflow-hidden"
    >
      {/* Section divider top */}
      <div className="absolute top-0 left-[10%] right-[10%] section-divider" />

      {/* Decorative elements */}
      <div
        className="absolute top-[8%] right-[6%] w-32 h-40 pointer-events-none opacity-[0.06]"
        style={{ transform: `translateY(${relativeScroll * 0.08}px)` }}
      >
        <svg viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="90" height="110" />
          <rect x="12" y="12" width="76" height="96" />
        </svg>
      </div>

      <div
        className="absolute bottom-[20%] left-[3%] font-serif text-[12rem] text-charcoal/[0.015] pointer-events-none select-none"
        style={{ transform: `translateY(${-relativeScroll * 0.1}px)` }}
      >
        04
      </div>

      {/* Gold accent lines */}
      <div className="absolute left-[8%] top-[20%] w-px h-[60%] bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-5">
            <p
              className={`text-[10px] tracking-elegant text-gold-dark mb-4 font-sans transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              SELECTED WORKS
            </p>
            <div className="overflow-hidden">
              <h2
                className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                }`}
              >
                Portfolio
              </h2>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p
              className={`font-sans text-sm text-charcoal-muted leading-[2] transition-all duration-1000 ease-out delay-400 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              A selection of residential and commercial projects that embody our commitment to timeless design.
            </p>
          </div>
        </div>

        {/* Stacked Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group cursor-pointer transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{
                transitionDelay: `${300 + index * 150}ms`,
                ...getCardTransform(index),
                transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 1s ease-out',
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
            >
              <div className="relative bg-cream-light border border-charcoal/[0.04] overflow-hidden">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-[1.2s] ease-out group-hover:scale-[1.08]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Golden overlay on hover */}
                  <div
                    className="absolute inset-0 transition-all duration-700"
                    style={{
                      background: hoveredCard === index
                        ? 'linear-gradient(180deg, transparent 40%, rgba(45,45,45,0.6) 100%)'
                        : 'linear-gradient(180deg, transparent 70%, rgba(45,45,45,0.2) 100%)',
                    }}
                  />

                  {/* Category badge */}
                  <div className="absolute top-6 left-6">
                    <span className="inline-block px-4 py-1.5 bg-cream/90 backdrop-blur-sm text-[9px] tracking-elegant font-sans text-charcoal">
                      {project.category.toUpperCase()}
                    </span>
                  </div>

                  {/* Year badge */}
                  <div className="absolute top-6 right-6">
                    <span className="font-serif text-cream/80 text-sm">{project.year}</span>
                  </div>

                  {/* Hover reveal — project description */}
                  <div
                    className="absolute bottom-0 left-0 right-0 p-8 transition-all duration-700"
                    style={{
                      opacity: hoveredCard === index ? 1 : 0,
                      transform: hoveredCard === index ? 'translateY(0)' : 'translateY(16px)',
                    }}
                  >
                    <p className="font-sans text-sm text-cream/90 leading-relaxed max-w-sm">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card info */}
                <div className="p-8 relative">
                  {/* Gold accent line */}
                  <div
                    className="absolute top-0 left-8 h-px transition-all duration-700 ease-out"
                    style={{
                      width: hoveredCard === index ? '60px' : '30px',
                      background: hoveredCard === index
                        ? 'linear-gradient(90deg, var(--color-gold), transparent)'
                        : 'linear-gradient(90deg, var(--color-charcoal)/0.15, transparent)',
                    }}
                  />

                  <div className="flex justify-between items-start mt-4">
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal group-hover:text-charcoal transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-charcoal-muted mt-2 font-sans flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-gold/60" />
                        {project.location}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div
                      className="w-10 h-10 rounded-full border border-charcoal/10 flex items-center justify-center transition-all duration-500 group-hover:border-gold/30 group-hover:bg-charcoal group-hover:text-cream"
                    >
                      <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16m0 0l-4-4m4 4l-4 4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div
          className={`mt-20 text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1100ms' }}
        >
          <a
            href="#"
            className="group inline-flex items-center gap-4 px-10 py-5 border border-charcoal/15 text-xs tracking-wide-elegant text-charcoal font-sans hover:bg-charcoal hover:text-cream hover:border-charcoal transition-all duration-500 relative overflow-hidden"
          >
            <span className="relative z-10">View All Projects</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
