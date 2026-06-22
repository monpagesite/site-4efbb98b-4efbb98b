import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const StorySection: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      const elements = sectionRef.current.querySelectorAll('[data-reveal]');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="py-16 md:py-24 bg-surface">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.story.heading}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.story.subheading}
          </p>
        </div>

        {/* Content */}
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            data-reveal
            className="opacity-0 -translate-x-5 transition-all duration-700"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-border shadow-lg">
              <img
                src={siteContent.story.image}
                alt="ครัวคุณยาย - ตำรับดั้งเดิม"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div
            data-reveal
            className="space-y-6 relative opacity-0 translate-x-5 transition-all duration-700 delay-100"
          >
            {/* Badge */}
            <div className="inline-block">
              <span className="inline-flex items-center border-2 border-secondary text-secondary px-4 py-2 rounded-full text-sm font-semibold">
                {siteContent.story.badge}
              </span>
            </div>

            {/* Paragraphs */}
            {siteContent.story.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base md:text-lg leading-relaxed text-text-primary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
