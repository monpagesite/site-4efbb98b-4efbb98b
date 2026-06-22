import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'หน้าแรก', href: 'hero' },
    { label: 'เรื่องราว', href: 'story' },
    { label: 'เมนู', href: 'menu' },
    { label: 'รีวิว', href: 'testimonials' },
    { label: 'ที่ตั้ง', href: 'location' },
    { label: 'ติดต่อ', href: 'contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-surface shadow-md' : 'bg-surface/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-bold text-primary font-heading"
          >
            ครัวคุณยาย
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-text-primary hover:text-primary transition-colors duration-200 font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="tel:021234567"
            className="hidden md:flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-accent-dark transition-all duration-300"
          >
            <Phone size={18} />
            <span>จองโต๊ะ</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-text-primary p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border">
          <nav className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left text-text-primary hover:text-primary transition-colors duration-200 font-medium py-2"
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:021234567"
              className="flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold shadow-lg mt-4"
            >
              <Phone size={18} />
              <span>จองโต๊ะ</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
