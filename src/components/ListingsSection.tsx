import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, MapPin } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PROPERTIES,
  PropertyCategory,
  PropertyItem,
} from '../data/siteData';

const CATEGORIES: PropertyCategory[] = [
  'All Properties',
  '3 Marla Houses',
  '5 Marla Houses',
  'Fully Furnished',
  'Residential Plots',
];

interface ListingsSectionProps {
  selectedLocationFilter: string | null;
  onClearLocationFilter: () => void;
  onSelectProperty: (property: PropertyItem) => void;
}

export const ListingsSection: React.FC<ListingsSectionProps> = ({
  selectedLocationFilter,
  onClearLocationFilter,
  onSelectProperty,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<PropertyCategory>('All Properties');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      const categoryMatch =
        activeCategory === 'All Properties' || item.category === activeCategory;
      const locationMatch =
        !selectedLocationFilter || item.location === selectedLocationFilter;
      return categoryMatch && locationMatch;
    });
  }, [activeCategory, selectedLocationFilter]);

  return (
    <section id="listings" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
              Featured Properties
            </p>
            <h2
              className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35]"
              style={{ textWrap: 'balance' }}
            >
              Curated Homes &amp; Plots Near Faizpur Interchange
            </h2>
          </div>

          {/* Interactive Category Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 bg-[#F7F8FA] p-1.5 border border-slate-200"
            role="tablist"
            aria-label="Filter properties by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1B35] text-white'
                      : 'text-slate-600 hover:text-[#0B1B35]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Location Filter Notice if triggered from Locations section */}
        {selectedLocationFilter && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-[#F7F8FA] border border-slate-200 px-4 py-3 text-xs text-[#0B1B35]">
            <span>
              Showing listings in{' '}
              <strong className="font-semibold">{selectedLocationFilter}</strong>
            </span>
            <button
              type="button"
              onClick={onClearLocationFilter}
              className="text-xs font-semibold text-[#D49E2A] hover:underline cursor-pointer"
            >
              Show All Locations
            </button>
          </div>
        )}

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="mt-10 border border-slate-200 bg-[#F7F8FA] p-10 text-center">
            <p className="text-base font-medium text-[#0B1B35]">
              No matching properties in this combination.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Reset filters or contact our desk for off-market options in{' '}
              {selectedLocationFilter || 'Lahore'}.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Properties');
                onClearLocationFilter();
              }}
              className="mt-5 px-5 py-2.5 text-xs font-semibold bg-[#0B1B35] text-white hover:bg-[#132C54] cursor-pointer"
            >
              Reset Property Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property, idx) => (
              <motion.article
                key={property.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="border border-slate-200 bg-white flex flex-col justify-between group hover:border-[#D49E2A]/80 transition-colors"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    {!failedImages[property.id] ? (
                      <img
                        src={property.image}
                        alt={property.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [property.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0B1B35] to-[#1A3563] flex items-center justify-center p-6 text-white/80 text-xs text-center">
                        {property.title}
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1B35]/75 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-sm font-semibold tabular-nums">
                        {property.priceLabel}
                      </span>
                      <span className="text-[11px] font-medium text-[#E3B23C]">
                        {property.size}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6">
                    {/* Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1 text-[#0B1B35]">
                        <MapPin className="w-3 h-3 text-[#D49E2A]" />
                        {property.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{property.paymentType}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#0B1B35] leading-snug">
                      {property.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {property.specs}
                    </p>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {property.description}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProperty(property)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1B35] hover:text-[#D49E2A] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum Anayaa Homes, I am interested in "${property.title}" (${property.location} - ${property.priceLabel}). Please share floor plan and visit details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold tracking-[0.06em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors whitespace-nowrap"
                  >
                    <span>Book Visit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
