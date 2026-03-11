'use client';

import { useEffect, useRef, useState } from 'react';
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
    size: 'large',
  },
  {
    id: 2,
    title: 'Boutique Hotel',
    category: 'Hospitality',
    year: '2023',
    location: 'Jaffa',
    image: '/images/project-2.jpg',
    size: 'small',
  },
  {
    id: 3,
    title: 'Modern Classic',
    category: 'Residential',
    year: '2023',
    location: 'Herzliya',
    image: '/images/project-3.jpg',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Heritage Home',
    category: 'Restoration',
    year: '2022',
    location: 'Old Jaffa',
    image: '/images/project-4.jpg',
    size: 'large',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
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
      id="projects"
      className="relative bg-cream py-40 md:py-56 overflow-hidden"
    >
      {/* Interior design inspired decorative elements */}

      {/* Picture frames */}
      <div
        className="absolute top-[8%] right-[6%] w-32 h-40 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${relativeScroll * 0.08}px)` }}
      >
        <svg viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="90" height="110" />
          <rect x="12" y="12" width="76" height="96" />
          <rect x="20" y="20" width="60" height="80" strokeDasharray="4 2" />
        </svg>
      </div>

      {/* Lamp silhouette */}
      <div
        className="absolute top-[40%] left-[3%] w-16 h-28 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${relativeScroll * 0.06}px)` }}
      >
        <svg viewBox="0 0 50 90" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 35 L5 5 L45 5 L35 35" />
          <rect x="20" y="35" width="10" height="45" />
          <ellipse cx="25" cy="85" rx="15" ry="5" />
        </svg>
      </div>

      {/* Side table */}
      <div
        className="absolute bottom-[15%] right-[4%] w-24 h-20 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${-relativeScroll * 0.05}px)` }}
      >
        <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="40" cy="10" rx="35" ry="8" />
          <path d="M10 10 L15 55" />
          <path d="M70 10 L65 55" />
          <path d="M40 18 L40 55" />
          <ellipse cx="40" cy="55" rx="30" ry="5" strokeDasharray="3 2" />
        </svg>
      </div>

      {/* Large number */}
      <div
        className="absolute bottom-[20%] left-[3%] font-serif text-[12rem] text-charcoal/[0.02] pointer-events-none select-none"
        style={{ transform: `translateY(${-relativeScroll * 0.1}px)` }}
      >
        04
      </div>

      {/* Decorative arch */}
      <div
        className="absolute top-[60%] right-[10%] w-20 h-32 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${relativeScroll * 0.07}px) rotate(${relativeScroll * 0.01}deg)` }}
      >
        <svg viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 100 L5 40 Q5 5 30 5 Q55 5 55 40 L55 100" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Header - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-4">
            <p
              className={`text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans transition-all duration-1000 ease-out ${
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

        {/* Projects - Asymmetric Masonry Grid */}
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {/* Project 1 - Large, spans 7 columns */}
          <div
            className={`col-span-12 md:col-span-7 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '300ms',
              transform: `translateY(${relativeScroll * 0.02}px)`,
            }}
            onMouseEnter={() => setHoveredId(1)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="group cursor-pointer">
              <div
                className="relative aspect-[4/3] overflow-hidden"
                style={{
                  transform: hoveredId === 1 ? 'scale(0.98)' : 'scale(1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <Image
                  src={projects[0].image}
                  alt={projects[0].title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-cream text-xs tracking-wide-elegant font-sans">View Project</span>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-2xl text-charcoal">{projects[0].title}</h3>
                  <p className="text-sm text-charcoal-muted mt-1 font-sans">{projects[0].location}</p>
                </div>
                <p className="text-[10px] tracking-elegant text-charcoal-muted font-sans">{projects[0].category.toUpperCase()}</p>
              </div>
            </div>
          </div>

          {/* Project 2 - Small, offset up, spans 5 columns */}
          <div
            className={`col-span-12 md:col-span-5 md:mt-32 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '500ms',
              transform: `translateY(${-relativeScroll * 0.03}px)`,
            }}
            onMouseEnter={() => setHoveredId(2)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="group cursor-pointer">
              <div
                className="relative aspect-[3/4] overflow-hidden"
                style={{
                  transform: hoveredId === 2 ? 'scale(0.98)' : 'scale(1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <Image
                  src={projects[1].image}
                  alt={projects[1].title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl text-charcoal">{projects[1].title}</h3>
                <p className="text-xs text-charcoal-muted mt-1 font-sans">{projects[1].location} — {projects[1].category}</p>
              </div>
            </div>
          </div>

          {/* Project 3 - Medium, spans 5 columns, offset */}
          <div
            className={`col-span-12 md:col-span-5 md:col-start-2 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '700ms',
              transform: `translateY(${relativeScroll * 0.025}px)`,
            }}
            onMouseEnter={() => setHoveredId(3)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="group cursor-pointer">
              <div
                className="relative aspect-square overflow-hidden"
                style={{
                  transform: hoveredId === 3 ? 'scale(0.98)' : 'scale(1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <Image
                  src={projects[2].image}
                  alt={projects[2].title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl text-charcoal">{projects[2].title}</h3>
                <p className="text-xs text-charcoal-muted mt-1 font-sans">{projects[2].location} — {projects[2].category}</p>
              </div>
            </div>
          </div>

          {/* Project 4 - Large, spans 6 columns */}
          <div
            className={`col-span-12 md:col-span-6 md:-mt-24 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
            style={{
              transitionDelay: '900ms',
              transform: `translateY(${-relativeScroll * 0.02}px)`,
            }}
            onMouseEnter={() => setHoveredId(4)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="group cursor-pointer">
              <div
                className="relative aspect-[16/10] overflow-hidden"
                style={{
                  transform: hoveredId === 4 ? 'scale(0.98)' : 'scale(1)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <Image
                  src={projects[3].image}
                  alt={projects[3].title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-2xl text-charcoal">{projects[3].title}</h3>
                  <p className="text-sm text-charcoal-muted mt-1 font-sans">{projects[3].location}</p>
                </div>
                <p className="text-[10px] tracking-elegant text-charcoal-muted font-sans">{projects[3].category.toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* View all */}
        <div
          className={`mt-24 text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '1100ms' }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-4 px-10 py-5 border border-charcoal/20 text-xs tracking-wide-elegant text-charcoal font-sans hover:bg-charcoal hover:text-cream transition-all duration-500 group"
          >
            <span>View All Projects</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
