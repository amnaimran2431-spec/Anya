import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/siteData';

interface LocationsSectionProps {
  onSelectLocation: (
    location: 'Omega Residencia' | 'Al Rehman Garden Phase 2' | 'Al Jalil Garden'
  ) => void;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({
  onSelectLocation,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="locations"
      className="py-20 md:py-28 bg-[#F7F8FA] border-t border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl pb-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
            Property Locations
          </p>
          <h2
            className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35]"
            style={{ textWrap: 'balance' }}
          >
            Lahore&apos;s Highest-Growth Residential Corridors
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            Strategically positioned around Faizpur Interchange and M-2
            Motorway, these three gated communities combine daily convenience,
            family security, and enduring appreciation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {LOCATIONS.map((loc, idx) => (
            <motion.article
              key={loc.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="bg-white border border-slate-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  {!failedImages[loc.name] ? (
                    <img
                      src={loc.image}
                      alt={`${loc.name} residential community Lahore`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [loc.name]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0B1B35]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B35]/80 via-[#0B1B35]/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <p className="text-[11px] font-medium text-[#E3B23C]">
                      {loc.driveTime}
                    </p>
                    <h3 className="mt-0.5 text-xl font-semibold text-white">
                      {loc.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#D49E2A] shrink-0" />
                    <span>{loc.corridor}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {loc.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {loc.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs text-slate-700"
                      >
                        <Check className="w-3.5 h-3.5 text-[#D49E2A] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectLocation(loc.name)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1B35] hover:text-[#D49E2A] transition-colors cursor-pointer"
                >
                  <span>Explore {loc.name} Listings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
