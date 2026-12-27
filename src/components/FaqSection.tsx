import { useState } from 'react';
import { ArrowRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../data/services';

type FaqCategory = 'All' | 'Vetting & Booking' | 'Pet Compatibility' | 'Home & Transport';

interface FaqItem {
  id: string;
  number: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-vetting-process',
    number: '01',
    category: 'Vetting & Booking',
    question: 'How does your free vetting consultation work before we confirm a booking?',
    answer:
      'Every new client begins with a complimentary online video call or in-home meet and greet in North London. We talk through your home routines, answer questions and introduce ourselves to your pets. No deposit or booking fee is requested until after we have met and both sides are comfortable.',
  },
  {
    id: 'faq-pet-compatibility',
    number: '02',
    category: 'Pet Compatibility',
    question:
      'How do you ensure protective, shy, or high-energy dogs are comfortable with your daughters?',
    answer:
      'Pet safety and calm body language come first. During the in-home introduction, we follow your lead on your pets’ boundaries, routines and favourite rewards. We tailor walks, feeding schedules and companionship to each animal. If a pet prefers quiet company over energetic play, we respect that pace.',
  },
  {
    id: 'faq-insurance-liability',
    number: '03',
    category: 'Home & Transport',
    question: 'What security arrangements do we agree on before a home stay?',
    answer:
      'Before handover, we agree key-safe or key-handover arrangements, emergency contacts and any alarm instructions. We follow the access and security procedures you provide.',
  },
  {
    id: 'faq-medication-storms',
    number: '04',
    category: 'Pet Compatibility',
    question:
      'Can you care for senior pets on medication or pets anxious during noisy weather?',
    answer:
      'Yes. In your residence and pet profile, you can record medication times, dietary needs and your veterinary practice’s contact details. We follow your instructions, keep noise-sensitive pets comfortable indoors and report any concerns promptly.',
  },
  {
    id: 'faq-at-home-support',
    number: '05',
    category: 'Vetting & Booking',
    question: 'Do we have to be away on holiday to book Holiday Concierge London?',
    answer:
      'Not at all. You can book support while you are at home, too. We can help with household routines, errands, airport transfers, school runs, guest preparation and local outings.',
  },
  {
    id: 'faq-payment-deposit',
    number: '06',
    category: 'Vetting & Booking',
    question: 'When are the 50% booking deposit and out-of-pocket incidentals settled?',
    answer:
      'After your free consultation is approved, we issue an invoice for the 50% deposit to reserve your dates. The remaining balance and any pre-approved, receipted expenses are itemised in your Client Portal statement.',
  },
  {
    id: 'faq-vehicle-chauffeur',
    number: '07',
    category: 'Home & Transport',
    question: 'How do private chauffeur trips and airport pickups work?',
    answer:
      'Airport transfers to Heathrow, Luton, Stansted or London City can be arranged by request, along with school runs and local outings. Pickup details are agreed in advance and confirmed directly.',
  },
  {
    id: 'faq-boundary-coverage',
    number: '08',
    category: 'Vetting & Booking',
    question: 'What if our home is outside the core North London service area?',
    answer:
      'Our core booking zone is N3 and North or North-West London, including Finchley, Hampstead, Highgate, Muswell Hill, Crouch End, Golders Green and Barnet. Select “Extended Radius (up to 50 miles)” in your enquiry. We will review travel and confirm any surcharge before providing a final quote.',
  },
];

const CATEGORIES: FaqCategory[] = [
  'All',
  'Vetting & Booking',
  'Pet Compatibility',
  'Home & Transport',
];

interface FaqSectionProps {
  onRequestConsultation: () => void;
}

export function FaqSection({ onRequestConsultation }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id, FAQ_ITEMS[2].id]);

  const filteredItems =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      className="no-print bg-[#FAF9F6] text-[#121212] py-16 sm:py-24 border-b border-[#121212]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#8A6A2B] mb-3">
                Frequently Asked Questions
              </p>
              <h2
                className="font-display font-medium text-[#121212] leading-[1.12] tracking-tight mb-4"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Vetting, Pet Compatibility &amp; Home Security
              </h2>
              <p className="text-sm text-[#121212]/70 leading-relaxed">
                Straightforward answers on how we protect your home, introduce ourselves to your
                animals and arrange support across North and North-West London.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter FAQ topics"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#121212] text-[#FAF9F6] border-[#121212]'
                        : 'bg-white text-[#121212]/75 border-[#121212]/15 hover:border-[#C5A059]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Direct Concierge Callout */}
            <div className="p-6 bg-[#121212] text-[#FAF9F6] rounded-sm border border-[#C5A059]/35 space-y-4">
              <p className="font-display text-2xl font-medium text-[#FAF9F6]">
                Prefer to ask us directly?
              </p>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/75 leading-relaxed">
                Arrange a free online or in-home meet and greet, or message us directly on WhatsApp
                about your home, pets or dates.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] bg-[#C5A059] hover:bg-[#D4B26E] text-[#121212] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors cursor-pointer"
                >
                  <span>Request Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[42px] border border-white/25 hover:border-[#C5A059] text-[#FAF9F6] text-xs sm:text-sm font-medium px-4 py-2 rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Ask via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Gold-Accented Accordion List */}
          <div className="lg:col-span-8 space-y-3.5">
            {filteredItems.map((item) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-sm border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#C5A059] shadow-sm'
                      : 'border-[#121212]/12 hover:border-[#C5A059]/60'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-5 sm:px-7 py-5 text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                    >
                      <div className="flex items-start gap-3.5 sm:gap-5">
                        <span
                          className={`font-mono text-xs pt-1 tabular-nums shrink-0 ${
                            isOpen ? 'text-[#8A6A2B] font-semibold' : 'text-[#121212]/45'
                          }`}
                        >
                          {item.number}
                        </span>
                        <div>
                          <span className="block text-[11px] font-medium tracking-wider uppercase text-[#8A6A2B] mb-1">
                            {item.category}
                          </span>
                          <span className="font-display text-xl sm:text-2xl font-medium text-[#121212] leading-snug block">
                            {item.question}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`w-9 h-9 mt-1 inline-flex items-center justify-center rounded-sm border shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#C5A059] border-[#C5A059] text-[#121212]'
                            : 'bg-[#FAF9F6] border-[#121212]/15 text-[#121212]/70'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[2]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[2]" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 sm:px-7 pb-6 pt-0 sm:pl-[4.25rem]"
                    >
                      <div className="pt-3 border-t border-[#C5A059]/30 text-sm sm:text-base text-[#121212]/80 leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
