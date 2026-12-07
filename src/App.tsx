/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ListingsSection } from './components/ListingsSection';
import { LocationsSection } from './components/LocationsSection';
import { WhyChooseAndTestimonials } from './components/WhyChooseAndTestimonials';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ConsultationModal } from './components/ConsultationModal';
import {
  buildWhatsAppUrl,
  PropertyItem,
} from './data/siteData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(
    null
  );
  const [selectedLocationFilter, setSelectedLocationFilter] = useState<
    string | null
  >(null);

  const handleOpenConsultation = () => {
    setSelectedProperty(null);
    setModalOpen(true);
  };

  const handleSelectProperty = (property: PropertyItem) => {
    setSelectedProperty(property);
    setModalOpen(true);
  };

  const handleSelectLocation = (
    location: 'Omega Residencia' | 'Al Rehman Garden Phase 2' | 'Al Jalil Garden'
  ) => {
    setSelectedLocationFilter(location);
    const el = document.getElementById('listings');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1B35] flex flex-col">
      <Header onOpenConsultation={handleOpenConsultation} />

      <main className="flex-1">
        <Hero onOpenConsultation={handleOpenConsultation} />
        <AboutSection />
        <ServicesSection />
        <ListingsSection
          selectedLocationFilter={selectedLocationFilter}
          onClearLocationFilter={() => setSelectedLocationFilter(null)}
          onSelectProperty={handleSelectProperty}
        />
        <LocationsSection onSelectLocation={handleSelectLocation} />
        <WhyChooseAndTestimonials />
        <ContactAndFooter />
      </main>

      {/* Subtle Floating WhatsApp Quick-Contact Button */}
      <a
        href={buildWhatsAppUrl(
          'Assalam-o-Alaikum Anayaa Homes Pvt Ltd, I would like information about available houses and plots.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 bg-[#0B1B35] hover:bg-[#132C54] text-white border border-[#D49E2A]/70 shadow-xl transition-transform hover:-translate-y-0.5"
        aria-label="Chat with Anayaa Homes on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 text-[#E3B23C]" />
        <span className="hidden sm:inline text-xs font-semibold tracking-[0.08em] uppercase">
          WhatsApp
        </span>
      </a>

      <ConsultationModal
        isOpen={modalOpen}
        selectedProperty={selectedProperty}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
