'use client';

import { useEffect, useRef, useState } from 'react';
import { submitContactForm } from '@/app/actions/contact';
import { useScrollPosition } from '@/hooks/useScroll';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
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

  const relativeScroll = Math.max(0, scrollY - sectionTop + 400);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    };

    const result = await submitContactForm(data);

    if (result.success) {
      setFormState('success');
    } else {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-cream py-40 md:py-56 overflow-hidden"
    >
      {/* Interior design inspired decorative elements */}

      {/* Plant in pot */}
      <div
        className="absolute top-[8%] right-[10%] w-28 h-40 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${relativeScroll * 0.12}px)` }}
      >
        <svg viewBox="0 0 80 120" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M25 70 L20 110 L60 110 L55 70" />
          <ellipse cx="40" cy="70" rx="20" ry="5" />
          <path d="M40 70 L40 45" />
          <path d="M40 60 Q25 50 20 35 Q25 30 35 40" />
          <path d="M40 55 Q55 45 60 30 Q55 25 45 38" />
          <path d="M40 50 Q30 40 28 25 Q35 25 40 40" />
          <path d="M40 45 Q50 35 55 20 Q48 22 40 38" />
        </svg>
      </div>

      {/* Candle holder */}
      <div
        className="absolute bottom-[20%] left-[6%] w-16 h-28 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${-relativeScroll * 0.08}px)` }}
      >
        <svg viewBox="0 0 50 90" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="18" y="30" width="14" height="50" />
          <ellipse cx="25" cy="30" rx="7" ry="3" />
          <line x1="25" y1="30" x2="25" y2="15" />
          <path d="M22 15 Q25 5 28 15" />
          <ellipse cx="25" cy="85" rx="18" ry="5" />
        </svg>
      </div>

      {/* Books stack */}
      <div
        className="absolute top-[35%] left-[3%] w-24 h-20 pointer-events-none opacity-[0.03]"
        style={{ transform: `translateY(${relativeScroll * 0.06}px)` }}
      >
        <svg viewBox="0 0 80 60" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="40" width="70" height="12" />
          <rect x="10" y="28" width="60" height="10" />
          <rect x="8" y="18" width="55" height="8" />
          <rect x="15" y="10" width="40" height="6" />
        </svg>
      </div>

      {/* Floating text */}
      <div
        className="absolute top-[20%] right-[5%] font-serif text-8xl text-charcoal/[0.02] pointer-events-none select-none"
        style={{ transform: `translateY(${-relativeScroll * 0.1}px) rotate(5deg)` }}
      >
        hello
      </div>

      {/* Vertical decorative lines */}
      <div className="absolute left-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/5 to-transparent" />
      <div className="absolute right-[25%] top-0 w-px h-full bg-gradient-to-b from-transparent via-charcoal/5 to-transparent" />

      {/* Arched doorway small */}
      <div
        className="absolute bottom-[35%] right-[4%] w-14 h-24 pointer-events-none opacity-[0.04]"
        style={{ transform: `translateY(${relativeScroll * 0.05}px)` }}
      >
        <svg viewBox="0 0 40 70" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 70 L5 30 Q5 5 20 5 Q35 5 35 30 L35 70" />
          <line x1="20" y1="35" x2="20" y2="70" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header - dramatic, spans full width */}
        <div className="mb-24">
          <p
            className={`text-[10px] tracking-elegant text-charcoal-muted mb-6 font-sans transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            GET IN TOUCH
          </p>

          <div className="overflow-hidden">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[1.1] transition-all duration-1000 ease-out delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
            >
              Let's Create
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] transition-all duration-1000 ease-out delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
              style={{ transform: `translateX(${relativeScroll * 0.03}px)` }}
            >
              <span className="italic text-charcoal-light">Together</span>
            </h2>
          </div>
        </div>

        {/* Main content - asymmetric grid */}
        <div className="grid grid-cols-12 gap-8 lg:gap-16">
          {/* Left side - Contact info with visual elements */}
          <div
            className={`col-span-12 lg:col-span-5 transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transform: `translateY(${relativeScroll * 0.02}px)` }}
          >
            {/* Door illustration */}
            <div className="relative mb-16">
              <svg
                viewBox="0 0 200 280"
                className="w-32 h-44 mx-auto lg:mx-0 opacity-20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M20 280 L20 90 Q20 10 100 10 Q180 10 180 90 L180 280" />
                <path d="M30 280 L30 95 Q30 20 100 20 Q170 20 170 95 L170 280" strokeWidth="1" />
                <line x1="100" y1="100" x2="100" y2="280" strokeWidth="1" />
                <circle cx="100" cy="40" r="4" />
                <circle cx="85" cy="180" r="3" />
                <circle cx="115" cy="180" r="3" />
              </svg>
            </div>

            <div className="space-y-12">
              <div className="group">
                <p className="text-[10px] tracking-elegant text-charcoal-muted mb-3 font-sans">EMAIL</p>
                <a
                  href="mailto:sariarchi@gmail.com"
                  className="block font-serif text-2xl md:text-3xl text-charcoal hover:text-charcoal-light transition-colors duration-500"
                >
                  sariarchi@gmail.com
                </a>
                <div className="w-0 group-hover:w-full h-px bg-charcoal/20 mt-2 transition-all duration-500" />
              </div>

              <div className="group">
                <p className="text-[10px] tracking-elegant text-charcoal-muted mb-3 font-sans">PHONE</p>
                <a
                  href="tel:0533347277"
                  className="block font-serif text-2xl md:text-3xl text-charcoal hover:text-charcoal-light transition-colors duration-500"
                >
                  053-334-7277
                </a>
                <div className="w-0 group-hover:w-full h-px bg-charcoal/20 mt-2 transition-all duration-500" />
              </div>

              <div>
                <p className="text-[10px] tracking-elegant text-charcoal-muted mb-3 font-sans">STUDIO</p>
                <p className="font-serif text-2xl md:text-3xl text-charcoal">Tel Aviv, Israel</p>
              </div>

              <div className="pt-8">
                <p className="text-[10px] tracking-elegant text-charcoal-muted mb-6 font-sans">FOLLOW</p>
                <div className="flex gap-8">
                  {['Instagram', 'Pinterest', 'LinkedIn'].map((social, i) => (
                    <a
                      key={social}
                      href="#"
                      className={`text-sm text-charcoal-light hover:text-charcoal font-sans transition-all duration-500 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{ transitionDelay: `${600 + i * 100}ms` }}
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form with visual treatment */}
          <div
            className={`col-span-12 lg:col-span-6 lg:col-start-7 transition-all duration-1000 ease-out delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transform: `translateY(${-relativeScroll * 0.02}px)` }}
          >
            <div className="relative p-10 md:p-14 bg-cream-dark border border-charcoal/5">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-16 h-16 border-l border-t border-charcoal/10" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-r border-b border-charcoal/10" />

              {formState === 'success' ? (
                <div className="h-full flex items-center justify-center text-center py-16">
                  <div>
                    <div
                      className="w-20 h-20 border border-charcoal flex items-center justify-center mx-auto mb-8"
                      style={{ transform: `rotate(${relativeScroll * 0.05}deg)` }}
                    >
                      <svg className="w-8 h-8 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-3xl text-charcoal mb-4">Thank you</h3>
                    <p className="text-sm text-charcoal-muted font-sans">We'll be in touch soon.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <p className="font-serif text-xl text-charcoal italic mb-8">
                    Your vision, beautifully realized
                  </p>

                  <div className="group">
                    <label className="block text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans">
                      NAME
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-4 text-lg text-charcoal font-sans outline-none transition-colors duration-500"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="group">
                    <label className="block text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-4 text-lg text-charcoal font-sans outline-none transition-colors duration-500"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="group">
                    <label className="block text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans">
                      MESSAGE
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full bg-transparent border-b border-charcoal/20 focus:border-charcoal py-4 text-lg text-charcoal font-sans outline-none transition-colors duration-500 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={formState === 'loading'}
                      className="group relative w-full px-10 py-5 bg-charcoal text-cream text-xs tracking-wide-elegant font-sans hover:bg-charcoal-light transition-all duration-500 disabled:opacity-50 overflow-hidden"
                    >
                      <span className="relative z-10">
                        {formState === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
                      </span>
                      <div className="absolute inset-0 bg-charcoal-light transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    </button>
                  </div>

                  {formState === 'error' && (
                    <p className="text-red-600 text-sm font-sans text-center animate-pulse">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer - elegant and minimal */}
      <footer className="relative z-10 mt-40 pt-16 border-t border-charcoal/10">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-12 gap-8 items-center">
            {/* Logo/Door icon */}
            <div className="col-span-12 md:col-span-4 flex items-center gap-6">
              <svg viewBox="0 0 200 340" className="w-10 h-14 opacity-30" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 340 L20 120 Q20 20 100 20 Q180 20 180 120 L180 340" />
                <line x1="100" y1="130" x2="100" y2="340" strokeWidth="1" />
                <circle cx="100" cy="50" r="4" />
              </svg>
              <div>
                <span className="font-serif text-sm tracking-elegant text-charcoal block">
                  SARI STEINER
                </span>
                <span className="font-serif text-xs text-charcoal-muted italic">
                  Architecture & Design
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="col-span-12 md:col-span-4 flex justify-center gap-8">
              {['About', 'Projects', 'Services'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs tracking-elegant text-charcoal-muted hover:text-charcoal font-sans transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="col-span-12 md:col-span-4 text-center md:text-right">
              <p className="text-xs text-charcoal-muted font-sans">
                © {new Date().getFullYear()} All rights reserved
              </p>
            </div>
          </div>

          {/* Bottom decoration */}
          <div className="mt-12 flex justify-center">
            <div
              className="w-px h-12 bg-gradient-to-b from-charcoal/20 to-transparent"
              style={{ transform: `scaleY(${1 + relativeScroll * 0.001})` }}
            />
          </div>
        </div>
      </footer>
    </section>
  );
}
