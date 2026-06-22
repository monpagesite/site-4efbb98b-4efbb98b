import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll('[data-reveal]');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at top right, rgba(212, 165, 116, 0.08), transparent 60%), #FFF8F0'
      }}
    >
      {/* Decorative Thai Pattern */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-[0.15] pointer-events-none hidden lg:block">
        <svg viewBox="0 0 400 600" className="w-full h-full">
          <defs>
            <pattern id="thaiPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="#D4A574" />
              <circle cx="75" cy="25" r="2" fill="#D4A574" />
              <circle cx="25" cy="75" r="2" fill="#D4A574" />
              <circle cx="75" cy="75" r="2" fill="#D4A574" />
              <path d="M 50 10 Q 60 30 50 50 Q 40 30 50 10" fill="none" stroke="#D4A574" strokeWidth="1.5" />
              <path d="M 50 50 Q 60 70 50 90 Q 40 70 50 50" fill="none" stroke="#D4A574" strokeWidth="1.5" />
              <path d="M 10 50 Q 30 40 50 50 Q 30 60 10 50" fill="none" stroke="#D4A574" strokeWidth="1.5" />
              <path d="M 50 50 Q 70 40 90 50 Q 70 60 50 50" fill="none" stroke="#D4A574" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="400" height="600" fill="url(#thaiPattern)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-[55fr_45fr] gap-12 items-center">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8">
            <h1
              data-reveal
              className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-primary leading-[1.1] tracking-tight max-w-2xl opacity-0 translate-y-5 transition-all duration-700 delay-[600ms]"
              style={{ whiteSpace: 'pre-line' }}
            >
              {siteContent.hero.headline}
            </h1>

            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl opacity-0 translate-y-5 transition-all duration-700 delay-[800ms]"
              style={{ whiteSpace: 'pre-line' }}
            >
              {siteContent.hero.subtext}
            </p>

            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-5 transition-all duration-700 delay-[1000ms]"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-accent text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-[#6D3510] hover:scale-[1.02] transition-all duration-300"
              >
                {siteContent.hero.ctaPrimary}
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-white hover:scale-[1.02] transition-all duration-300"
              >
                {siteContent.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right Decorative Space */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay">
        <svg width="100%" height="100%">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
