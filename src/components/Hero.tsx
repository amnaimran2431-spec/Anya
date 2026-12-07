import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Phone } from 'lucide-react';
import { buildWhatsAppUrl, HERO_MEDIA } from '../data/siteData';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [lookingTo, setLookingTo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedMessage(null);

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    const phoneLike = phoneDigits.length >= 7;

    if (!emailLike && !phoneLike) {
      setError('Please enter a valid phone number or email address.');
      return;
    }

    if (!lookingTo) {
      setError('Please select what you are looking to do.');
      return;
    }

    const inquiryText = `Assalam-o-Alaikum Anayaa Homes Pvt Ltd, my name is ${trimmedName}. Contact: ${trimmedContact}. I am looking to: ${lookingTo}. Please share available options.`;
    const waUrl = buildWhatsAppUrl(inquiryText);

    setSubmittedMessage(
      'Inquiry prepared! Redirecting you to Anayaa Homes WhatsApp desk...'
    );
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="top"
      className="relative min-h-[680px] lg:min-h-[760px] xl:min-h-[820px] flex flex-col justify-between overflow-hidden bg-[#0B1B35]"
    >
      {/* Full-width architectural luxury villa hero image */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B1B35] via-[#132C54] to-[#1D3E73]" />
        )}
        {/* Measured scrim matching reference screenshot contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(8, 20, 42, 0.88) 0%, rgba(11, 27, 53, 0.62) 45%, rgba(11, 27, 53, 0.25) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 17, 36, 0.55) 0%, rgba(7, 17, 36, 0.08) 38%, rgba(7, 17, 36, 0.52) 100%)',
          }}
        />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 md:h-24 shrink-0 relative z-10" />

      {/* Center Hero Copy & CTAs */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-6 md:pt-12 md:pb-8 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1
            className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-normal leading-[1.12] tracking-[-0.02em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Your Trusted Partner
            <span className="block text-[#E3B23C] mt-1">
              For Every Dream Home.
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-white/85 max-w-[460px] font-light">
            Discover premium properties, explore investment opportunities and find
            your perfect home with Anayaa Homes.
          </p>

          {/* Action Buttons matching reference */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#listings"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors whitespace-nowrap shrink-0"
            >
              <span>EXPLORE PROPERTIES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-white border border-white/60 bg-[#0B1B35]/35 hover:bg-white/12 hover:border-white transition-colors cursor-pointer backdrop-blur-sm whitespace-nowrap shrink-0"
            >
              FREE CONSULTATION
            </button>
          </div>
        </div>

        {/* Horizontal Lead Contact Form at the bottom of hero */}
        <div className="mt-10 md:mt-14 max-w-[780px]">
          <form
            onSubmit={handleHeroSubmit}
            noValidate
            className="bg-white shadow-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_auto] items-stretch"
          >
            {/* YOUR NAME */}
            <div className="px-4 py-3 border-b sm:border-b md:border-b-0 sm:border-r border-slate-200 flex flex-col justify-center">
              <label
                htmlFor="hero-name"
                className="text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase"
              >
                YOUR NAME
              </label>
              <input
                id="hero-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ali Hassan"
                className="mt-0.5 w-full text-[13px] font-medium text-[#0B1B35] placeholder:text-slate-400 bg-transparent focus:outline-none"
                required
              />
            </div>

            {/* PHONE OR EMAIL */}
            <div className="px-4 py-3 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-center">
              <label
                htmlFor="hero-contact"
                className="text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase"
              >
                PHONE OR EMAIL
              </label>
              <input
                id="hero-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+92 324 5230094 or email"
                className="mt-0.5 w-full text-[13px] font-medium text-[#0B1B35] placeholder:text-slate-400 bg-transparent focus:outline-none tabular-nums"
                required
              />
            </div>

            {/* I'M LOOKING TO */}
            <div className="px-4 py-3 border-b sm:border-b-0 sm:border-r border-slate-200 flex flex-col justify-center relative">
              <label
                htmlFor="hero-intent"
                className="text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase"
              >
                I&apos;M LOOKING TO
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="hero-intent"
                  value={lookingTo}
                  onChange={(e) => setLookingTo(e.target.value)}
                  className="w-full appearance-none pr-6 text-[13px] font-medium text-[#0B1B35] bg-transparent focus:outline-none cursor-pointer"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Buy House">Buy House</option>
                  <option value="Buy Plot">Buy Plot</option>
                  <option value="Sell Property">Sell Property</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none absolute right-0" />
              </div>
            </div>

            {/* GOLD CONTACT BUTTON */}
            <button
              type="submit"
              className="px-6 py-4 md:py-0 bg-[#D49E2A] hover:bg-[#BE8B1F] text-white text-[11px] font-semibold tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>CONTACT</span>
            </button>
          </form>

          {/* Form Feedback */}
          {error && (
            <p
              role="alert"
              className="mt-2.5 text-xs text-amber-200 bg-[#0B1B35]/85 border border-amber-400/40 px-3.5 py-2 inline-block"
            >
              {error}
            </p>
          )}
          {submittedMessage && (
            <div
              role="status"
              className="mt-2.5 text-xs text-emerald-100 bg-[#0B1B35]/90 border border-emerald-400/40 px-3.5 py-2 inline-flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{submittedMessage}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Centered SCROLL Indicator */}
      <div className="relative z-10 pb-5 flex justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1.5 text-[9px] font-medium tracking-[0.22em] text-white/75 hover:text-white transition-colors"
          aria-label="Scroll to About Anayaa Homes"
        >
          <span>SCROLL</span>
          <span className="w-4 h-6 rounded-full border border-white/50 flex items-start justify-center p-1">
            <span className="w-1 h-1.5 rounded-full bg-[#E3B23C]" />
          </span>
        </a>
      </div>
    </section>
  );
};
