import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/siteData';

interface HeaderProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'LISTINGS', href: '#listings' },
  { label: 'TESTIMONIALS', href: '#testimonials' },
  { label: 'CONTACT', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0B1B35]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-gradient-to-b from-[#071226]/70 via-[#071226]/30 to-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Circular luxury company logo */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49E2A] rounded-full"
          aria-label="Anayaa Homes Home"
        >
          <BrandLogo size={scrolled ? 'sm' : 'md'} />
        </a>

        {/* Center: Minimal uppercase navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7 xl:gap-9"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.16em] text-white/90 hover:text-[#E5B94C] transition-colors whitespace-nowrap shrink-0 py-1 relative after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#D49E2A] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Phone button + Gold FREE CONSULTATION button */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-[11px] font-medium tracking-[0.06em] text-white border border-white/40 bg-[#0B1B35]/40 hover:bg-white/10 hover:border-white/70 transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#E5B94C]" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            FREE CONSULTATION
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center w-10 h-10 border border-white/40 bg-[#0B1B35]/50 text-white"
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#E5B94C]" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 border border-white/30 bg-[#0B1B35]/60 text-white cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1B35] border-t border-white/10 px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium tracking-[0.16em] text-white/90 hover:text-[#E5B94C] py-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-white border border-white/30 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E5B94C]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 text-xs font-semibold tracking-[0.12em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] cursor-pointer"
            >
              FREE CONSULTATION
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
