'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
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

function TiltCard({ children, className, isDark = false }: { children: React.ReactNode; className?: string; isDark?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
  }, []);

  return (
    <div
      ref={cardRef}
      className={`${className} transition-all duration-500`}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-8px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)',
        boxShadow: isHovered
          ? isDark
            ? '0 40px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(196,169,125,0.2)'
            : '0 40px 80px rgba(0,0,0,0.1), 0 0 0 1px rgba(196,169,125,0.15)'
          : isDark
            ? '0 15px 40px rgba(0,0,0,0.15)'
            : '0 10px 30px rgba(0,0,0,0.04)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setTilt({ x: 0, y: 0 }); }}
    >
      {children}
      {/* Gold shimmer effect on hover */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none rounded-inherit"
          style={{
            background: `radial-gradient(circle at ${(tilt.y / 8 + 0.5) * 100}% ${(tilt.x / -8 + 0.5) * 100}%, rgba(196,169,125,0.06) 0%, transparent 60%)`,
          }}
        />
      )}
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-cream-dark py-40 md:py-56 overflow-hidden"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-[10%] right-[10%] section-divider" />

      {/* Decorative elements */}
      <div
        className="absolute top-[12%] right-[6%] w-48 h-28 pointer-events-none opacity-[0.06]"
        style={{ transform: `translateY(${relativeScroll * 0.1}px)` }}
      >
        <svg viewBox="0 0 160 90" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 70 L10 40 Q10 25 25 25 L135 25 Q150 25 150 40 L150 70" />
          <path d="M10 70 Q10 80 20 80 L140 80 Q150 80 150 70" />
          <path d="M25 25 L25 15 Q25 10 35 10 L125 10 Q135 10 135 15 L135 25" />
        </svg>
      </div>

      {/* Floating letter */}
      <div
        className="absolute top-[10%] left-[3%] font-serif text-[14rem] text-charcoal/[0.015] pointer-events-none select-none"
        style={{ transform: `translateY(${relativeScroll * 0.12}px)` }}
      >
        S
      </div>

      {/* Gold accent line */}
      <div className="absolute left-[50%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-5">
            <p
              className={`text-[10px] tracking-elegant text-gold-dark mb-4 font-sans transition-all duration-1000 ease-out ${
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

        {/* Services — 3D tilt cards */}
        <div className="grid grid-cols-12 gap-8">
          {/* Service 1 — Large */}
          <TiltCard
            className={`col-span-12 lg:col-span-7 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div
              className="group relative p-12 md:p-16 bg-cream border border-charcoal/[0.04] h-full overflow-hidden"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-gold/0 group-hover:border-gold/20 transition-all duration-700" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-gold/0 group-hover:border-gold/20 transition-all duration-700" />

              <span className="font-serif text-6xl text-gold/10 absolute top-8 right-8">
                {services[0].number}
              </span>

              <h3 className="font-serif text-3xl md:text-4xl text-charcoal font-light mb-6">
                {services[0].title}
              </h3>

              <div className="w-16 h-px mb-8 transition-all duration-500 group-hover:w-24" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />

              <p className="text-base text-charcoal-muted font-sans leading-[2] mb-10 max-w-md">
                {services[0].description}
              </p>

              <ul className="grid grid-cols-2 gap-4">
                {services[0].items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-charcoal-light font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold/70 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>

          {/* Service 2 — Dark */}
          <TiltCard
            isDark
            className={`col-span-12 lg:col-span-5 lg:mt-32 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div
              className="group relative p-10 md:p-12 bg-charcoal text-cream border border-charcoal h-full overflow-hidden"
              style={{ transitionDelay: '500ms' }}
            >
              <span className="font-serif text-5xl text-gold/10 absolute top-6 right-6">
                {services[1].number}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl text-cream font-light mb-4">
                {services[1].title}
              </h3>

              <div className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />

              <p className="text-sm text-cream/60 font-sans leading-[2] mb-8">
                {services[1].description}
              </p>

              <ul className="space-y-3">
                {services[1].items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-cream/50 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold/70 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>

          {/* Service 3 */}
          <TiltCard
            className={`col-span-12 lg:col-span-5 lg:col-start-2 lg:-mt-16 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}
          >
            <div
              className="group relative p-10 md:p-12 bg-cream border border-charcoal/[0.04] overflow-hidden"
              style={{ transitionDelay: '700ms' }}
            >
              <svg
                className="absolute -top-px -right-px w-20 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                viewBox="0 0 80 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M80 120 L80 40 Q80 0 40 0 Q0 0 0 40" className="text-gold/30" />
              </svg>

              <span className="font-serif text-5xl text-gold/10 absolute top-6 right-6">
                {services[2].number}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-light mb-4">
                {services[2].title}
              </h3>

              <div className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />

              <p className="text-sm text-charcoal-muted font-sans leading-[2] mb-8">
                {services[2].description}
              </p>

              <ul className="space-y-3">
                {services[2].items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-charcoal-light font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold/70 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </div>

        {/* Quote */}
        <div
          className={`mt-32 max-w-lg mx-auto text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '900ms' }}
        >
          <blockquote className="relative">
            <span className="font-serif text-6xl text-gold/15 absolute -top-8 -left-4">&ldquo;</span>
            <p className="font-serif text-2xl text-charcoal italic leading-relaxed">
              Every project begins with a conversation.
            </p>
            <span className="font-serif text-6xl text-gold/15 absolute -bottom-12 -right-4">&rdquo;</span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
