import React from 'react';
import { MapPin, Phone, Mail, Facebook, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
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
    <footer className="bg-text-primary text-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-2xl font-bold mb-3">
              ครัวคุณยาย
            </h3>
            <p className="text-background/80 mb-4 max-w-md">
              {siteContent.footer.tagline}
            </p>
            <p className="text-background/70 text-sm leading-relaxed">
              {siteContent.footer.address}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              ลิงก์ด่วน
            </h4>
            <ul className="space-y-2">
              {['หน้าแรก', 'เรื่องราว', 'เมนู', 'รีวิว', 'ที่ตั้ง', 'ติดต่อ'].map((label, index) => {
                const hrefs = ['hero', 'story', 'menu', 'testimonials', 'location', 'contact'];
                return (
                  <li key={label}>
                    <button
                      onClick={() => scrollToSection(hrefs[index])}
                      className="text-background/80 hover:text-background transition-colors text-sm"
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              ติดต่อเรา
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteContent.footer.phone.replace(/-/g, '')}`}
                  className="flex items-center gap-2 text-background/80 hover:text-background transition-colors text-sm"
                >
                  <Phone size={16} />
                  <span>{siteContent.footer.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.email}`}
                  className="flex items-center gap-2 text-background/80 hover:text-background transition-colors text-sm"
                >
                  <Mail size={16} />
                  <span>{siteContent.footer.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-background/80 text-sm">
                  <MessageCircle size={16} />
                  <span>{siteContent.contact.line}</span>
                </div>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="LINE"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/70 text-sm">
              {siteContent.footer.copyright}
            </p>
            <p className="text-background/60 text-sm">
              ออกแบบด้วยใจ สำหรับลูกค้าที่รักของเรา
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
