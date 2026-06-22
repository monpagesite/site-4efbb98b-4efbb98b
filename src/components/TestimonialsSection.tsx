import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('[data-reveal]');
      elements.forEach((el, index) => {
        (el as HTMLElement).style.transitionDelay = `${index * 100}ms`;
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.testimonials.heading}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.testimonials.subheading}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-8">
          {siteContent.testimonials.items.map((testimonial) => (
            <div
              key={testimonial.id}
              data-reveal
              className="bg-background rounded-2xl p-6 md:p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-border opacity-0 translate-y-5"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-base md:text-lg text-text-primary leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <span className="text-xl font-semibold text-primary">
                    {testimonial.name.charAt(2)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-text-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-muted">ลูกค้าประจำ</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
