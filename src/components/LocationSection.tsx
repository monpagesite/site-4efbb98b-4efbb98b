import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.location.heading}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.location.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-[400px]">
            <iframe
              src={siteContent.location.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ที่ตั้งร้านครัวคุณยาย"
            />
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-md border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                    ที่อยู่
                  </h3>
                  <p className="text-base text-text-primary leading-relaxed whitespace-pre-line">
                    {siteContent.location.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-md border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                    เวลาทำการ
                  </h3>
                  <div className="space-y-3">
                    {siteContent.location.hours.map((hour, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-base text-text-primary font-medium">
                          {hour.days}
                        </span>
                        <span className="text-base text-text-muted">
                          {hour.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-md border border-border">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                    โทรศัพท์
                  </h3>
                  <a
                    href={`tel:${siteContent.location.phone.replace(/-/g, '')}`}
                    className="text-base text-accent hover:text-accent-dark transition-colors font-medium"
                  >
                    {siteContent.location.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
