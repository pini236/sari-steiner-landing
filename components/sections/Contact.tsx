'use client';

import { useEffect, useRef, useState } from 'react';
import { submitContactForm } from '@/app/actions/contact';
import { useScrollPosition } from '@/hooks/useScroll';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);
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
      {/* Section divider */}
      <div className="absolute top-0 left-[10%] right-[10%] section-divider" />

      {/* Decorative elements */}
      <div
        className="absolute top-[8%] right-[10%] w-28 h-40 pointer-events-none opacity-[0.06]"
        style={{ transform: `translateY(${relativeScroll * 0.12}px)` }}
      >
        <svg viewBox="0 0 80 120" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M25 70 L20 110 L60 110 L55 70" />
          <ellipse cx="40" cy="70" rx="20" ry="5" />
          <path d="M40 70 L40 45" />
          <path d="M40 60 Q25 50 20 35 Q25 30 35 40" />
          <path d="M40 55 Q55 45 60 30 Q55 25 45 38" />
        </svg>
      </div>

      {/* Floating text */}
      <div
        className="absolute top-[20%] right-[5%] font-serif text-8xl text-charcoal/[0.015] pointer-events-none select-none"
        style={{ transform: `translateY(${-relativeScroll * 0.1}px) rotate(5deg)` }}
      >
        hello
      </div>

      {/* Gold accent lines */}
      <div className="absolute left-[20%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      <div className="absolute right-[25%] top-0 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="mb-24">
          <p
            className={`text-[10px] tracking-elegant text-gold-dark mb-6 font-sans transition-all duration-1000 ease-out ${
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
              Let&apos;s Create
            </h2>
          </div>
          <div className="overflow-hidden mt-2">
            <h2
              className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] transition-all duration-1000 ease-out delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
              }`}
            >
              <span className="italic text-gradient-gold">Together</span>
            </h2>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-12 gap-8 lg:gap-16">
          {/* Left side — Contact info */}
          <div
            className={`col-span-12 lg:col-span-5 transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {/* Door illustration with gold */}
            <div className="relative mb-16">
              <svg
                viewBox="0 0 200 280"
                className="w-32 h-44 mx-auto lg:mx-0 opacity-15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M20 280 L20 90 Q20 10 100 10 Q180 10 180 90 L180 280" />
                <path d="M30 280 L30 95 Q30 20 100 20 Q170 20 170 95 L170 280" strokeWidth="1" />
                <line x1="100" y1="100" x2="100" y2="280" strokeWidth="1" />
                <circle cx="100" cy="40" r="4" className="text-gold" stroke="var(--color-gold)" />
                <circle cx="85" cy="180" r="3" />
                <circle cx="115" cy="180" r="3" />
              </svg>
            </div>

            <div className="space-y-12">
              <div className="group">
                <p className="text-[10px] tracking-elegant text-gold-dark mb-3 font-sans flex items-center gap-2">
                  <span className="w-4 h-px bg-gold/40" />
                  EMAIL
                </p>
                <a
                  href="mailto:sariarchi@gmail.com"
                  className="block font-serif text-2xl md:text-3xl text-charcoal hover:text-charcoal-light transition-colors duration-500"
                >
                  sariarchi@gmail.com
                </a>
                <div className="w-0 group-hover:w-full h-px mt-2 transition-all duration-500" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />
              </div>

              <div className="group">
                <p className="text-[10px] tracking-elegant text-gold-dark mb-3 font-sans flex items-center gap-2">
                  <span className="w-4 h-px bg-gold/40" />
                  PHONE
                </p>
                <a
                  href="tel:0533347277"
                  className="block font-serif text-2xl md:text-3xl text-charcoal hover:text-charcoal-light transition-colors duration-500"
                >
                  053-334-7277
                </a>
                <div className="w-0 group-hover:w-full h-px mt-2 transition-all duration-500" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />
              </div>

              <div>
                <p className="text-[10px] tracking-elegant text-gold-dark mb-3 font-sans flex items-center gap-2">
                  <span className="w-4 h-px bg-gold/40" />
                  STUDIO
                </p>
                <p className="font-serif text-2xl md:text-3xl text-charcoal">Tel Aviv, Israel</p>
              </div>

              <div className="pt-8">
                <p className="text-[10px] tracking-elegant text-gold-dark mb-6 font-sans flex items-center gap-2">
                  <span className="w-4 h-px bg-gold/40" />
                  FOLLOW
                </p>
                <div className="flex gap-8">
                  {['Instagram', 'Pinterest', 'LinkedIn'].map((social, i) => (
                    <a
                      key={social}
                      href="#"
                      className={`text-sm text-charcoal-light hover:text-gold-dark font-sans transition-all duration-500 ${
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

          {/* Right side — Form */}
          <div
            className={`col-span-12 lg:col-span-6 lg:col-start-7 transition-all duration-1000 ease-out delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="relative p-10 md:p-14 bg-cream-dark border border-charcoal/[0.04]">
              {/* Golden corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l border-t border-gold/15" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r border-b border-gold/15" />

              {formState === 'success' ? (
                <div className="h-full flex items-center justify-center text-center py-16">
                  <div>
                    <div className="w-20 h-20 border border-gold/40 flex items-center justify-center mx-auto mb-8">
                      <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-3xl text-charcoal mb-4">Thank you</h3>
                    <p className="text-sm text-charcoal-muted font-sans">We&apos;ll be in touch soon.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <p className="font-serif text-xl text-charcoal italic mb-8">
                    Your vision, beautifully realized
                  </p>

                  {['name', 'email'].map((field) => (
                    <div key={field} className="group relative">
                      <label className="block text-[10px] tracking-elegant text-gold-dark mb-4 font-sans">
                        {field.toUpperCase()}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        name={field}
                        required
                        className="w-full bg-transparent border-b border-charcoal/15 focus:border-gold py-4 text-lg text-charcoal font-sans outline-none transition-colors duration-500"
                        placeholder={field === 'email' ? 'your@email.com' : 'Your name'}
                        onFocus={() => setFocusedField(field)}
                        onBlur={() => setFocusedField(null)}
                      />
                      {/* Gold focus indicator */}
                      <div
                        className="absolute bottom-0 left-0 h-px transition-all duration-500"
                        style={{
                          width: focusedField === field ? '100%' : '0%',
                          background: 'linear-gradient(90deg, var(--color-gold), transparent)',
                        }}
                      />
                    </div>
                  ))}

                  <div className="group relative">
                    <label className="block text-[10px] tracking-elegant text-gold-dark mb-4 font-sans">
                      MESSAGE
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full bg-transparent border-b border-charcoal/15 focus:border-gold py-4 text-lg text-charcoal font-sans outline-none transition-colors duration-500 resize-none"
                      placeholder="Tell me about your project..."
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                    />
                    <div
                      className="absolute bottom-0 left-0 h-px transition-all duration-500"
                      style={{
                        width: focusedField === 'message' ? '100%' : '0%',
                        background: 'linear-gradient(90deg, var(--color-gold), transparent)',
                      }}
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
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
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

      {/* Footer */}
      <footer className="relative z-10 mt-24 py-12">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          {/* Gold divider */}
          <div className="section-divider mb-12" />

          <div className="flex flex-col items-center text-center">
            {/* Decorative arch with gold */}
            <svg viewBox="0 0 80 50" className="w-16 h-10 mb-6 opacity-20" fill="none" strokeWidth="1.5">
              <path d="M5 50 L5 20 Q5 5 40 5 Q75 5 75 20 L75 50" stroke="var(--color-gold)" />
            </svg>

            <p className="font-serif text-sm tracking-elegant text-charcoal mb-2">
              SARI STEINER
            </p>
            <p className="font-serif text-xs text-charcoal-muted italic mb-8">
              Architecture & Design &middot; Tel Aviv
            </p>

            <div className="flex items-center gap-8 mb-8">
              {['About', 'Projects', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-[11px] tracking-wide text-charcoal-muted hover:text-gold-dark font-sans transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="w-12 h-px mb-8" style={{ background: 'linear-gradient(90deg, transparent, var(--color-gold-muted), transparent)' }} />

            <p className="text-[10px] text-charcoal/30 font-sans">
              &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
