import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export const ContactAndFooter: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [serviceType, setServiceType] = useState('3 Marla Double Storey House');
  const [locationPref, setLocationPref] = useState('Omega Residencia');
  const [paymentMode, setPaymentMode] = useState('Cash or Installments');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [whatsAppLink, setWhatsAppLink] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setWhatsAppLink(null);

    const trimmedName = fullName.trim();
    const trimmedContact = phoneOrEmail.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    if (!emailLike && phoneDigits.length < 7) {
      setError('Please enter a valid phone number or email address.');
      return;
    }

    const composedMessage = [
      `Assalam-o-Alaikum ${BUSINESS_INFO.legalName},`,
      `Name: ${trimmedName}`,
      `Contact: ${trimmedContact}`,
      `Interested In: ${serviceType}`,
      `Preferred Society: ${locationPref}`,
      `Payment Preference: ${paymentMode}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(composedMessage);
    setWhatsAppLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Contact Us Section */}
      <section
        id="contact"
        className="py-20 md:py-28 bg-[#F7F8FA] border-t border-slate-200"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Office & Phone / WhatsApp Channels */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
                Contact Anayaa Homes
              </p>
              <h2
                className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35]"
                style={{ textWrap: 'balance' }}
              >
                Visit Our Office or Book a Private Site Tour
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                Speak directly with our property consultants for floor plans,
                cash prices, installment schedules, and same-day site visits.
              </p>

              <div className="mt-8 space-y-6 border-t border-slate-200 pt-7">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D49E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0B1B35]">
                      Head Office Address
                    </p>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {BUSINESS_INFO.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D49E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0B1B35]">
                      Phone &amp; Direct Call
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-[#0B1B35] hover:text-[#D49E2A] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D49E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#0B1B35]">
                      Office Hours
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {BUSINESS_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.08em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors uppercase"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.08em] text-[#0B1B35] border border-[#0B1B35] hover:bg-[#0B1B35] hover:text-white transition-colors uppercase tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form with WhatsApp Fallback */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-9">
              <h3 className="text-xl font-semibold text-[#0B1B35]">
                Send Your Property Inquiry
              </h3>
              <p className="mt-1.5 text-xs text-slate-500">
                Complete the form below to send your requirements directly to
                our official WhatsApp consultation desk.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Usman Tariq"
                      className="mt-2 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1B35] focus:border-[#D49E2A] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone-email"
                      className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                    >
                      Phone or Email *
                    </label>
                    <input
                      id="contact-phone-email"
                      type="text"
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      placeholder="+92 3XX XXXXXXX or email"
                      className="mt-2 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1B35] focus:border-[#D49E2A] focus:outline-none tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                    >
                      Property Requirement
                    </label>
                    <select
                      id="contact-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="mt-2 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] bg-white focus:border-[#D49E2A] focus:outline-none"
                    >
                      <option>3 Marla Double Storey House</option>
                      <option>5 Marla Double Storey House</option>
                      <option>Fully Furnished House</option>
                      <option>Residential Plot (Buy / Sell)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                    >
                      Preferred Location
                    </label>
                    <select
                      id="contact-location"
                      value={locationPref}
                      onChange={(e) => setLocationPref(e.target.value)}
                      className="mt-2 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] bg-white focus:border-[#D49E2A] focus:outline-none"
                    >
                      <option>Omega Residencia</option>
                      <option>Al Rehman Garden Phase 2</option>
                      <option>Al Jalil Garden</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-payment"
                      className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                    >
                      Payment Option
                    </label>
                    <select
                      id="contact-payment"
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                      className="mt-2 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] bg-white focus:border-[#D49E2A] focus:outline-none"
                    >
                      <option>Cash or Installments</option>
                      <option>Cash Purchase</option>
                      <option>Installment Plan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-600"
                  >
                    Additional Details (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your budget range, preferred block, or preferred visit day..."
                    className="mt-2 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1B35] focus:border-[#D49E2A] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                {whatsAppLink && (
                  <div
                    role="status"
                    className="bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-xs text-emerald-900 space-y-2"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        Your inquiry is ready! If WhatsApp did not open
                        automatically, tap below to send it directly:
                      </span>
                    </div>
                    <a
                      href={whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0B1B35] underline"
                    >
                      <span>Open Inquiry in WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors uppercase cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                  <span className="text-[11px] text-slate-500">
                    Direct desk response · {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Luxury Footer */}
      <footer className="bg-[#0B1B35] text-white border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <BrandLogo size="md" />
                <div>
                  <p className="text-base font-semibold tracking-[0.06em] text-white">
                    {BUSINESS_INFO.legalName}
                  </p>
                  <p className="text-xs text-[#E3B23C]">
                    Luxury Homes &amp; Investment Advisory · Lahore
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed max-w-md">
                {BUSINESS_INFO.officeAddress}
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E3B23C] uppercase">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Anayaa Homes
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#listings" className="hover:text-white transition-colors">
                    Featured Properties
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Property Locations
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white transition-colors">
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E3B23C] uppercase">
                Direct Contact
              </p>
              <p className="text-sm text-white/75">
                Prime Societies: Omega Residencia · Al Rehman Garden Phase 2 ·
                Al Jalil Garden
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-white/30 hover:border-[#D49E2A] text-white transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E3B23C]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#D49E2A] hover:bg-[#BE8B1F] text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalName}. All
              rights reserved.
            </p>
            <p>Lahore, Pakistan · Faizpur Interchange Real Estate</p>
          </div>
        </div>
      </footer>
    </>
  );
};
