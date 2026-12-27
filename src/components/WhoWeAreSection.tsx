import { useState } from 'react';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_CONTACT,
  EXTENDED_RADIUS_LABEL,
  LONDON_SERVICE_AREAS,
} from '../data/services';

interface WhoWeAreSectionProps {
  onSelectSuburbForQuote: (suburbName: string) => void;
}

const OUTSIDE_BOUNDARY_KEY = EXTENDED_RADIUS_LABEL;

export function WhoWeAreSection({ onSelectSuburbForQuote }: WhoWeAreSectionProps) {
  const [selectedArea, setSelectedArea] = useState<string>(LONDON_SERVICE_AREAS[0].name);

  const isOutsideBoundary = selectedArea === OUTSIDE_BOUNDARY_KEY;
  const activeSuburb = isOutsideBoundary
    ? null
    : LONDON_SERVICE_AREAS.find((area) => area.name === selectedArea) ||
      LONDON_SERVICE_AREAS[0];

  return (
    <section
      id="who-we-are"
      className="no-print bg-[#121212] text-[#FAF9F6] py-16 sm:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#C5A059] mb-3">
            Your Local Concierge &amp; Service Area
          </p>
          <h2
            className="font-display font-medium text-[#FAF9F6] leading-[1.12] tracking-tight mb-4"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)',
              textWrap: 'balance',
            }}
          >
            Personal home and pet care, led by Samantha Blackburn
          </h2>
          <p className="text-sm sm:text-base text-[#FAF9F6]/75 leading-relaxed">
            Holiday Concierge London by Manor Guardians is based in Finchley and supports homes,
            pets and households across North and North-West London. Every booking starts with a
            conversation about your routines, property and pets.
          </p>
        </div>

        {/* Two-Column Feature: Meet the Team (Left) + Satellite Coverage Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 1. Lead Concierge */}
          <article className="lg:col-span-6 bg-[#1A1A1A] border border-[#C5A059]/45 rounded-sm p-3 sm:p-4 flex flex-col">
            <div className="min-h-48 border border-[#C5A059]/40 rounded-sm bg-[#121212] p-6 sm:p-8 flex flex-col justify-end">
              <span className="text-xs uppercase tracking-[0.14em] text-[#C5A059]">
                Holiday Concierge London
              </span>
              <p className="font-display text-3xl sm:text-4xl mt-2">
                {BUSINESS_CONTACT.name}
              </p>
              <p className="text-sm text-[#FAF9F6]/65 mt-1">Lead Concierge · Finchley, N3</p>
            </div>

            <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#C5A059]">
                    Personal, considered support
                  </span>
                  <span className="text-xs text-[#FAF9F6]/60">
                    Based in North London
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF9F6]">
                  One trusted point of contact for your home and pets
                </h3>

                <p className="text-sm text-[#FAF9F6]/85 leading-relaxed">
                  Samantha coordinates each booking personally, from the first consultation to
                  agreed home checks, pet routines and practical help while you are away or at home.
                </p>

                <div className="pt-3 space-y-2.5 text-xs sm:text-sm text-[#FAF9F6]/80 border-t border-white/10">
                  <div className="flex items-start gap-2.5 pt-1">
                    <ShieldCheck
                      className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#FAF9F6]">Direct contact:</strong>{' '}
                      <a className="underline underline-offset-2" href={`mailto:${BUSINESS_CONTACT.email}`}>
                        {BUSINESS_CONTACT.email}
                      </a>{' '}
                      · {BUSINESS_CONTACT.phone}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 2. North London service area */}
          <div className="lg:col-span-6 bg-[#1A1A1A] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#C5A059]">
                  North &amp; North-West London
                </span>
                <span className="font-mono text-xs text-[#FAF9F6]/70">
                  {activeSuburb ? activeSuburb.responseEta : 'Custom Travel Rate'}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF9F6] mb-2">
                N3 / Finchley is the default booking zone
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/70">
                The core service area includes Finchley, Hampstead, Highgate, Muswell Hill, Crouch
                End, Golders Green and Barnet. Select an area to pre-fill your enquiry.
              </p>
            </div>

            <div className="border border-[#C5A059]/35 rounded-sm bg-[#121212] p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C5A059]">Local base</p>
              <p className="font-display text-2xl text-[#FAF9F6] mt-1">
                {BUSINESS_CONTACT.baseAddress}
              </p>
              <p className="text-xs text-[#FAF9F6]/60 mt-2">
                Standard service area · North and North-West London
              </p>
            </div>

            {/* Interactive Suburb Filter Buttons */}
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#FAF9F6]/75 mb-2.5">
                Core service areas
              </p>
              <div className="flex flex-wrap gap-2">
                {LONDON_SERVICE_AREAS.map((suburb) => {
                  const isActive = selectedArea === suburb.name;
                  return (
                    <button
                      key={suburb.name}
                      type="button"
                      onClick={() => setSelectedArea(suburb.name)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#C5A059] text-[#121212] border-[#C5A059] font-semibold'
                          : 'bg-[#121212] text-[#FAF9F6]/80 border-white/15 hover:border-[#C5A059]'
                      }`}
                    >
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{suburb.name}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setSelectedArea(OUTSIDE_BOUNDARY_KEY)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                    isOutsideBoundary
                      ? 'bg-[#FAF9F6] text-[#121212] border-[#FAF9F6] font-semibold'
                      : 'bg-[#121212] text-[#FAF9F6]/70 border-white/15 hover:border-[#C5A059]'
                  }`}
                >
                  <span>{EXTENDED_RADIUS_LABEL}</span>
                </button>
              </div>
            </div>

            {/* Selected Boundary Details & Quote Trigger */}
            <div className="p-4 bg-[#121212] border border-white/10 rounded-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  {activeSuburb ? (
                    <>
                      <p className="text-sm font-semibold text-[#FAF9F6]">
                        {activeSuburb.name} ·{' '}
                        <span className="text-[#C5A059] font-normal">
                          {activeSuburb.responseEta}
                        </span>
                      </p>
                      <p className="text-xs text-[#FAF9F6]/70 mt-1">
                        {activeSuburb.highlights}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-[#FAF9F6]">
                        Extended Radius ·{' '}
                        <span className="text-[#C5A059] font-normal">Manual travel-surcharge review</span>
                      </p>
                      <p className="text-xs text-[#FAF9F6]/70 mt-1">
                        For locations up to 50 miles away, request a consultation. We will review
                        travel and confirm any surcharge before providing a final quote.
                      </p>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectSuburbForQuote(selectedArea)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#C5A059] hover:bg-[#D4B26E] text-[#121212] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {activeSuburb ? `Enquire for ${activeSuburb.name}` : 'Request manual review'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-[11px] text-[#FAF9F6]/55 pt-2 border-t border-white/10">
                Extended-radius requests are reviewed manually. The standard estimate does not
                include a travel surcharge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
