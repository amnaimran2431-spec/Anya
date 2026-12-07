import React, { useEffect, useState } from 'react';
import {
  Check,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  PropertyItem,
} from '../data/siteData';

interface ConsultationModalProps {
  isOpen: boolean;
  selectedProperty: PropertyItem | null;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  selectedProperty,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('3 Marla Double Storey House');
  const [society, setSociety] = useState('Omega Residencia');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProperty) {
      setInterest(selectedProperty.title);
      setSociety(selectedProperty.location);
    } else {
      setInterest('3 Marla Double Storey House');
      setSociety('Omega Residencia');
    }
    setError(null);
  }, [selectedProperty, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    const msg = selectedProperty
      ? `Assalam-o-Alaikum Anayaa Homes, I am ${name.trim()} (${phone.trim()}). Please share complete details & site visit timing for "${selectedProperty.title}" in ${selectedProperty.location} (${selectedProperty.priceLabel}).`
      : `Assalam-o-Alaikum Anayaa Homes, my name is ${name.trim()} (${phone.trim()}). I would like a free property consultation for ${interest} in ${society}.`;

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071226]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="bg-[#0B1B35] px-6 py-4 flex items-center justify-between text-white">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#E3B23C] uppercase">
              {selectedProperty ? 'Property Details & Visit' : 'Free Property Consultation'}
            </p>
            <h3 id="modal-title" className="text-lg font-semibold mt-0.5">
              {selectedProperty ? selectedProperty.title : BUSINESS_INFO.legalName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center border border-white/25 hover:border-white text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Property Detail View (when opened from a listing card) */}
        {selectedProperty && (
          <div className="border-b border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="aspect-[4/3] bg-slate-100">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between bg-[#F7F8FA]">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-[#D49E2A]" />
                    <span>{selectedProperty.location}</span>
                  </div>
                  <p className="mt-2 text-2xl font-semibold text-[#0B1B35] tabular-nums">
                    {selectedProperty.priceLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedProperty.specs} · {selectedProperty.paymentType}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {selectedProperty.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <Check className="w-3.5 h-3.5 text-[#D49E2A] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Consultation Form */}
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <p className="text-xs text-slate-600">
            Enter your contact details to launch an instant WhatsApp
            consultation or call us at{' '}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-semibold text-[#0B1B35] underline tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600"
              >
                Your Name *
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] focus:border-[#D49E2A] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className="mt-1.5 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] focus:border-[#D49E2A] focus:outline-none tabular-nums"
                required
              />
            </div>
          </div>

          {!selectedProperty && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-interest"
                  className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600"
                >
                  Service / Property Type
                </label>
                <select
                  id="modal-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="mt-1.5 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] bg-white focus:border-[#D49E2A] focus:outline-none"
                >
                  <option>3 Marla Double Storey House</option>
                  <option>5 Marla Double Storey House</option>
                  <option>Fully Furnished House</option>
                  <option>Cash Purchase Deal</option>
                  <option>Installment Plan Home</option>
                  <option>Buying / Selling Plot</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="modal-society"
                  className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600"
                >
                  Location
                </label>
                <select
                  id="modal-society"
                  value={society}
                  onChange={(e) => setSociety(e.target.value)}
                  className="mt-1.5 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B1B35] bg-white focus:border-[#D49E2A] focus:outline-none"
                >
                  <option>Omega Residencia</option>
                  <option>Al Rehman Garden Phase 2</option>
                  <option>Al Jalil Garden</option>
                </select>
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2"
            >
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold text-[#0B1B35] border border-slate-300 hover:border-[#0B1B35] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D49E2A]" />
              <span>Call Directly</span>
            </a>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Continue on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
