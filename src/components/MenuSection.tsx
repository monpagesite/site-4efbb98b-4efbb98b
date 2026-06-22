import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const MenuSection: React.FC = () => {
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
        // Stagger animation
        (el as HTMLElement).style.transitionDelay = `${index * 100}ms`;
        observer.observe(el);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.menu.heading}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.menu.subheading}
          </p>
        </div>

        {/* Menu Grid */}
        <div ref={sectionRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.menu.items.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              className={`bg-surface rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-border opacity-0 translate-y-5 ${
                item.featured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Image */}
              <div className={`${item.featured ? 'aspect-[16/9]' : 'aspect-[4/3]'} bg-border overflow-hidden`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl font-semibold text-primary mb-2">
                  {item.name}
                </h3>
                <p className="text-base text-text-muted leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {item.price}
                  </span>
                  {item.featured && (
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      ขายดีที่สุด
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
