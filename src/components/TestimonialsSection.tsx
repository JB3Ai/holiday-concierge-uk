import { useState } from 'react';
import { ArrowRight, Quote } from 'lucide-react';

type TestimonialCategory = 'All' | 'Travel & Live-In Care' | 'At-Home Support & Day Trips' | 'Pet & Home Oversight';

interface ClientTestimonial {
  id: string;
  category: Exclude<TestimonialCategory, 'All'>;
  quote: string;
  author: string;
  suburb: string;
  engagementSummary: string;
  outcomeMetric: string;
}

const SERVICE_SCENARIOS: ClientTestimonial[] = [
  {
    id: 'scenario-finchley',
    category: 'Travel & Live-In Care',
    quote:
      'A household travelling away can arrange live-in home and pet care, regular photo updates and a welcome-home refresh tailored to its routines.',
    author: 'Example service plan',
    suburb: 'Finchley',
    engagementSummary: 'Live-in care · Pet routines · Welcome refresh',
    outcomeMetric: 'Illustrative scenario, not a client testimonial',
  },
  {
    id: 'scenario-muswell-hill',
    category: 'At-Home Support & Day Trips',
    quote:
      'A family staying at home can arrange help with errands, airport transfers, guest preparation and local outings.',
    author: 'Example service plan',
    suburb: 'Muswell Hill',
    engagementSummary: 'At-home support · Errands · Local outings',
    outcomeMetric: 'Illustrative scenario, not a client testimonial',
  },
  {
    id: 'scenario-golders-green',
    category: 'Pet & Home Oversight',
    quote:
      'A pet with medication or mobility needs can have its routine recorded in advance, with home visits arranged around the household’s instructions.',
    author: 'Example service plan',
    suburb: 'Golders Green',
    engagementSummary: 'Pet care · Medication routine · Home checks',
    outcomeMetric: 'Illustrative scenario, not a client testimonial',
  },
  {
    id: 'scenario-hampstead',
    category: 'Travel & Live-In Care',
    quote:
      'A client preparing for a trip can plan key handover, home checks, pet updates and a stocked fridge before travelling.',
    author: 'Example service plan',
    suburb: 'Hampstead',
    engagementSummary: 'Travel support · Home checks · Grocery arrangement',
    outcomeMetric: 'Illustrative scenario, not a client testimonial',
  },
];

const CATEGORIES: TestimonialCategory[] = [
  'All',
  'Travel & Live-In Care',
  'At-Home Support & Day Trips',
  'Pet & Home Oversight',
];

interface TestimonialsSectionProps {
  onRequestConsultation: () => void;
}

export function TestimonialsSection({ onRequestConsultation }: TestimonialsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TestimonialCategory>('All');

  const visibleTestimonials =
    activeCategory === 'All'
      ? SERVICE_SCENARIOS
      : SERVICE_SCENARIOS.filter((t) => t.category === activeCategory);

  return (
    <section
      id="testimonials"
      className="no-print bg-[#121212] text-[#FAF9F6] py-16 sm:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#C5A059] mb-3">
              Service Scenarios
            </p>
            <h2
              className="font-display font-medium text-[#FAF9F6] leading-[1.12] tracking-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)',
                textWrap: 'balance',
              }}
            >
              Thoughtful support for North London households
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter client testimonials"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C5A059] text-[#121212] border-[#C5A059] font-semibold'
                      : 'bg-[#1A1A1A] text-[#FAF9F6]/75 border-white/15 hover:border-[#C5A059]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="bg-[#1A1A1A] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium tracking-wider uppercase text-[#C5A059]">
                    {item.suburb}
                  </span>
                  <Quote
                    className="w-4 h-4 text-[#C5A059]/70 stroke-[1.5]"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-display text-xl sm:text-[22px] text-[#FAF9F6]/95 leading-snug">
                  {item.quote}
                </p>
              </div>

              <footer className="pt-5 border-t border-white/10 space-y-1.5">
                <p className="text-sm font-semibold text-[#FAF9F6]">{item.author}</p>
                <p className="text-xs text-[#FAF9F6]/65">{item.engagementSummary}</p>
                <p className="text-xs text-[#C5A059] font-medium pt-0.5">
                  {item.outcomeMetric}
                </p>
              </footer>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#FAF9F6]/75">
            These are illustrative service scenarios. Your plan and final quote are tailored during
            a free consultation.
          </p>
          <button
            type="button"
            onClick={onRequestConsultation}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#C5A059] hover:bg-[#D4B26E] text-[#121212] text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Book Your Free Meet &amp; Greet</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
