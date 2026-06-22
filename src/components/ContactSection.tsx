import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-surface">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.contact.heading}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.contact.subheading}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Phone */}
          <div className="bg-background rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Phone className="text-primary" size={28} />
            </div>
            <h3 className="font-heading text-lg font-semibold text-primary mb-2">
              โทรศัพท์
            </h3>
            <a
              href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
              className="text-accent hover:text-accent-dark transition-colors font-medium"
            >
              {siteContent.contact.phone}
            </a>
          </div>

          {/* LINE */}
          <div className="bg-background rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <MessageCircle className="text-primary" size={28} />
            </div>
            <h3 className="font-heading text-lg font-semibold text-primary mb-2">
              LINE
            </h3>
            <p className="text-text-primary font-medium">
              {siteContent.contact.line}
            </p>
          </div>

          {/* Email */}
          <div className="bg-background rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-border">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Mail className="text-primary" size={28} />
            </div>
            <h3 className="font-heading text-lg font-semibold text-primary mb-2">
              อีเมล
            </h3>
            <a
              href={`mailto:${siteContent.contact.email}`}
              className="text-accent hover:text-accent-dark transition-colors font-medium text-sm break-all"
            >
              {siteContent.contact.email}
            </a>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
            className="inline-flex items-center gap-3 bg-accent text-white px-10 py-5 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-[#6D3510] hover:scale-[1.02] transition-all duration-300"
          >
            <Phone size={24} />
            <span>{siteContent.contact.ctaText}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
