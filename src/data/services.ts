import {
  BespokeService,
  LondonServiceArea,
  ResidenceOnboardingDossier,
  ResidencePortalSession,
} from '../types/concierge';
import { formatGbpRate, PRICING_RATES } from './pricing';

export { PRICING_RATES } from './pricing';

export const BRAND_NAME = 'Holiday Concierge London';
export const BRAND_BYLINE = 'by Manor Guardians';
export const BUSINESS_CONTACT = {
  name: 'Samantha Blackburn',
  email: 'Jadesday@gmail.com',
  phone: '+44 7906 281261',
  whatsappNumber: '447906281261',
  baseAddress: '19 Litchfield Grove, Finchley, N3 2JH',
} as const;
const whatsappBusinessNumber =
  (import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER || '').replace(/\D/g, '') ||
  BUSINESS_CONTACT.whatsappNumber;
export const WHATSAPP_BASE_URL = `https://wa.me/${whatsappBusinessNumber}`;
export const EXTENDED_RADIUS_LABEL = 'Extended Radius (up to 50 miles)';

export const CURATED_DAY_TRIPS = [
  'Hampstead Heath & Kenwood House',
  'Alexandra Palace & Park',
  'Highgate Village & Cemetery',
  'Golders Hill Park & Gardens',
  'Camden Market & Regent’s Canal',
] as const;

export const SPECIALIST_ON_REQUEST_SERVICES = [
  'Supervised Additional Cleaners, Gardeners & Domestic Helpers',
  'Scheduled Security & Perimeter Property Checks',
  'Pick-Up & Delivery Laundry, Ironing, Curtain & Carpet Cleaning',
  'Rubbish Removal & Full Deep-Cleaning Resets',
] as const;

export const UK_LON_RATE_CARD = [
  { id: 'ad_hoc_concierge', name: 'Ad-Hoc Concierge', unit: 'hour', lowGbp: 45, highGbp: 65 },
  { id: 'concierge_bundle_5h', name: '5-Hour Concierge Bundle', unit: 'bundle', lowGbp: 210, highGbp: 210 },
  { id: 'concierge_bundle_10h', name: '10-Hour Concierge Bundle', unit: 'bundle', lowGbp: 390, highGbp: 390 },
  { id: 'house_manager_lite', name: 'House Manager Lite', unit: 'retainer', lowGbp: 350, highGbp: 650 },
  { id: 'executive_retainer', name: 'Executive / Entrepreneur Retainer', unit: 'retainer', lowGbp: 750, highGbp: 1500 },
  { id: 'land_and_live_pack', name: 'Relocation / Land & Live Pack', unit: 'project', lowGbp: 250, highGbp: 950 },
  { id: 'companion_care_non_medical', name: 'Non-Medical Companion Care', unit: 'hour', lowGbp: 20, highGbp: 25 },
  { id: 'elderly_recovery_pack', name: 'Elderly / Recovery Care Pack', unit: 'retainer', lowGbp: 450, highGbp: 900 },
  { id: 'event_catering', name: 'Event & Catering Coordination', unit: 'project', lowGbp: 250, highGbp: 950 },
  { id: 'airport_transfer', name: 'Airport Transfer & Travel Assist', unit: 'project', lowGbp: 65, highGbp: 140 },
  { id: 'trades_utilities', name: 'Trades & Utilities Oversight', unit: 'visit', lowGbp: 55, highGbp: 85 },
  { id: 'emergency_callout', name: 'Emergency / Disaster Callout', unit: 'callout', lowGbp: 95, highGbp: 190 },
  { id: 'float_admin_fee', name: 'Float / Bill Administration Fee', unit: 'project', lowGbp: 0, highGbp: 0 },
  { id: 'pet_pop_in', name: 'Pet & Home Pop-In', unit: 'visit', lowGbp: 22, highGbp: 28 },
] as const;

export const BESPOKE_SERVICES: BespokeService[] = [
  {
    id: 'house-manager-lite',
    indexNumber: '01',
    categoryLabel: 'House Manager Lite',
    title: 'Retainers for Utilities, Contractors & Schedules',
    priceLabel: '£350–£650',
    billingUnit: 'per month · capped hours & monthly statement',
    summary:
      'A dependable household command centre for utilities, trades, deliveries, calendars and priority errands - without managing every detail yourself.',
    highlights: [
      'Supplier, contractor and bill-admin coordination',
      'Written approvals for any third-party spend',
      'Priority scheduling and time-zone-aware reporting',
    ],
    featuredImage: '/images/london-house-manager-kitchen.jpg',
    featuredImageAlt:
      'Household coordinator reviewing arrangements in a London kitchen',
    actionLabel: 'Discuss a Household Retainer',
    quoteActionType: 'specialist-staff',
  },
  {
    id: 'land-and-live-pack',
    indexNumber: '02',
    categoryLabel: 'Relocation / Land & Live',
    title: 'Post-Completion Handover & Arrival Pack',
    priceLabel: 'Quoted',
    billingUnit: 'project · from £250',
    summary:
      'A calm, vetted arrival plan for overseas buyers and relocating households, from key collection and snagging access to utilities, groceries and family handover.',
    highlights: [
      'Key, trades and move-in-day coordination',
      'Pantry, linen, utilities and arrival essentials',
      'Private referral-led updates for overseas owners',
    ],
    featuredImage: '/images/london-arrival-welcome.jpg',
    featuredImageAlt:
      'Bright North London kitchen with flowers, groceries and a warm welcome',
    actionLabel: 'Request an Arrival Pack',
    quoteActionType: 'welcome-refresh',
  },
  {
    id: 'trusted-chauffeur-day-trips',
    indexNumber: '03',
    categoryLabel: 'Trusted Chauffeur & Day Trips',
    title: 'Private Transport, School Runs & Curated Tours',
    priceLabel: `${formatGbpRate(PRICING_RATES.airportTransferTripGbp)} airport · ${formatGbpRate(PRICING_RATES.dayTripPerTripGbp)} day trip`,
    billingUnit: `· ${formatGbpRate(PRICING_RATES.conciergeDrivingHourlyGbp)}/hr + ${formatGbpRate(PRICING_RATES.conciergeDrivingPerMileGbp)}/mile on-demand`,
    summary:
      'Trusted private transport for school runs, errands, and Heathrow, Luton, Stansted or London City transfers, plus guided local day trips for children or visiting family.',
    highlights: [
      `Airport transfers (${formatGbpRate(PRICING_RATES.airportTransferTripGbp)}/trip) & reliable on-demand chauffeur rides`,
      'Curated outings to Hampstead Heath, Alexandra Palace and Highgate',
      'Local days out across North and North-West London',
    ],
    actionLabel: 'Plan Chauffeur & Day Trips',
    quoteActionType: 'chauffeur',
  },
  {
    id: 'vetted-family-staff-specialist',
    indexNumber: '04',
    categoryLabel: 'Vetted Family Staff & Specialist Services',
    title: 'Supervised Helpers, Laundry, Carpets & Deep Resets',
    priceLabel: 'Quoted',
    billingUnit: 'on request after consultation',
    summary:
      'Need extra hands before hosting or after a busy holiday? Our personally vetted family network is supervised on-site by us so you never manage contractors alone.',
    highlights: [
      'Supervised cleaners, gardeners, domestic helpers & security checks',
      'Pick-up & delivery laundry, ironing, curtain & carpet cleaning',
      'Rubbish removal & thorough deep-cleaning home resets',
    ],
    actionLabel: 'Include On-Request Services',
    quoteActionType: 'specialist-staff',
  },
  {
    id: 'peak-festive-surcharge',
    indexNumber: '05',
    categoryLabel: 'Peak Holiday Coverage',
    title: 'Peak Festive Window (Dec 20 to Jan 2)',
    priceLabel: '+25%',
    billingUnit: 'Dec 20 to Jan 2 dates only',
    summary:
      'Guaranteed uninterrupted family team availability across Christmas and New Year’s Eve, including New Year fireworks calming protocols for dogs.',
    highlights: [
      'Automatically calculated only on nights between Dec 20 and Jan 2',
      'Available for both away-from-home and at-home festive support',
      'Free meet-and-greet vetting required prior to confirmation',
    ],
    actionLabel: 'Preview Festive Dates',
    quoteActionType: 'festive-info',
  },
  {
    id: 'pre-arrival-maintenance',
    indexNumber: '06',
    categoryLabel: 'Exterior & Home Upkeep',
    title: 'Pre-Arrival Power Wash & Minor Maintenance',
    priceLabel: formatGbpRate(PRICING_RATES.preArrivalMaintenanceFlatGbp),
    billingUnit: 'flat project add-on',
    summary:
      'Patio and driveway cleaning, gutter checks after heavy rain, window detailing, and minor plumbing or handyman touch-ups.',
    highlights: [
      'Patio, pool surround & driveway power washing',
      'Exterior window washing & storm drain clearing',
      'Basic handyman fixture & irrigation timer checks',
    ],
    actionLabel: 'Add Power Wash & Upkeep',
    quoteActionType: 'maintenance',
  },
];

export const LONDON_SERVICE_AREAS: LondonServiceArea[] = [
  {
    name: 'Finchley (N3 base)',
    responseEta: 'N3 base area',
    highlights: 'Home base at N3 2JH, serving Finchley and nearby neighbourhoods.',
  },
  {
    name: 'Hampstead',
    responseEta: 'Core service area',
    highlights: 'North-West London home and pet care by arrangement.',
  },
  {
    name: 'Highgate',
    responseEta: 'Core service area',
    highlights: 'North London home and pet care by arrangement.',
  },
  {
    name: 'Muswell Hill',
    responseEta: 'Core service area',
    highlights: 'North London home and pet care by arrangement.',
  },
  {
    name: 'Crouch End',
    responseEta: 'Core service area',
    highlights: 'North London home and pet care by arrangement.',
  },
  {
    name: 'Golders Green',
    responseEta: 'Core service area',
    highlights: 'North-West London home and pet care by arrangement.',
  },
  {
    name: 'Barnet',
    responseEta: 'Core service area',
    highlights: 'North London home and pet care by arrangement.',
  },
];

export const LONDON_SUBURBS = LONDON_SERVICE_AREAS.map((area) => area.name);

export const CARE_TEAM_MEMBERS = [
  'Samantha Blackburn (Lead Concierge)',
];

export const DEFAULT_ONBOARDING_DOSSIER: ResidenceOnboardingDossier = {
  branchId: 'UK-LON',
  regionZone: 'core',
  referralSource: 'direct',
  partnerReferral: false,
  remoteUpdateRecipients: '',
  primaryAudienceTags: [],
  scopeAcknowledged: false,
  gdprConsent: false,
  residenceNameAndAddress: '',
  gateAccessProcedure:
    'Add the agreed entry, key-safe and alarm instructions before the first visit.',
  armedResponseCompanyAndPassword: '',
  waterShutoffAndDbLocations: 'Add the locations of the stopcock, fuse box and other key controls.',
  houseQuirks: 'Add household routines, refuse collection days and property-specific notes.',
  pets: [
    {
      id: 'pet-1',
      name: 'Zuri',
      breed: 'Cocker Spaniel (Female, 4 yrs)',
      feedingScheduleAndPortions: '07:00 & 17:30: 320g Acana Adult + 1 tbsp salmon oil',
      medicationsOrAllergies: 'None; sensitive to poultry treats',
      behavioralNotes:
        'Gentle indoors; enjoys garden play and a calm place during noisy weather.',
      primaryVetContact: 'Add preferred veterinary practice and contact number.',
    },
    {
      id: 'pet-2',
      name: 'Rocco',
      breed: 'Cockapoo (Male, 7 yrs)',
      feedingScheduleAndPortions: '07:00 & 17:30: 350g Acana Adult',
      medicationsOrAllergies: '1 × Mobiflex joint chew with morning meal',
      behavioralNotes: 'Walks calmly on a harness and enjoys a sunny spot after a morning walk.',
      primaryVetContact: 'Add preferred veterinary practice and contact number.',
    },
  ],
  expectedReturnDateTime: '2026-12-28T15:30',
  fridgeGroceryList:
    'Add preferred groceries and any seasonal flowers to be arranged.',
  laundryAndCurtainInstructions:
    'Add linen, curtains and heating instructions for the household.',
  emergencyProtocol: {
    primaryContact: {
      fullName: '',
      relationship: 'Primary household contact',
      phone: '',
      email: '',
    },
    secondaryContact: {
      fullName: '',
      relationship: 'Secondary household contact',
      phone: '',
      email: '',
    },
    urgentNote: '',
  },
};

export const SAMPLE_PORTAL_SESSION: ResidencePortalSession = {
  residenceName: 'Finchley Household',
  referenceCode: 'HCL-2026-N3',
  datesLabel: '20 Dec 2026 to 28 Dec 2026',
  requiresManualTravelReview: false,
  leadGuardian: 'Samantha Blackburn',
  teamMembers: CARE_TEAM_MEMBERS,
  petsSummary: 'Cocker Spaniel & Cockapoo (Zuri & Rocco)',
  nextUpdateTime: 'Daily updates at 08:00 and 17:30 UK time',
  resetScheduled: '28 Dec 2026 · 09:30 UK time',
  updates: [
    {
      id: 'upd-3',
      slotTitle: '08:00 AM Morning Check-In',
      dateLabel: '23 Dec 2026',
      timestampLocal: '08:02 UK time',
      guardianName: 'Samantha Blackburn',
      statuses: {
        dogsFedWalked: true,
        poolAndGarden: true,
        securityAndPowerOn: true,
      },
      caretakerNotes:
        'Zuri and Rocco enjoyed their morning garden walk and supervised playtime. Rocco had his joint chew with breakfast, and the household checks were completed.',
      photoUrl: '/images/london-dog-walk.jpg',
      photoAlt:
        'Companion and dog enjoying a leafy North London walk',
    },
    {
      id: 'upd-2',
      slotTitle: '05:30 PM Evening Update',
      dateLabel: '22 Dec 2026',
      timestampLocal: '17:34 UK time',
      guardianName: 'Samantha Blackburn',
      statuses: {
        dogsFedWalked: true,
        poolAndGarden: true,
        securityAndPowerOn: true,
      },
      caretakerNotes:
        'Light afternoon rain passed. Garden furniture was brought in, indoor plants were watered, and the dogs settled indoors for dinner.',
    },
    {
      id: 'upd-1',
      slotTitle: '08:00 AM Morning Check-In',
      dateLabel: '22 Dec 2026',
      timestampLocal: '08:00 UK time',
      guardianName: 'Samantha Blackburn',
      statuses: {
        dogsFedWalked: true,
        poolAndGarden: true,
        securityAndPowerOn: true,
      },
      caretakerNotes:
        'Both dogs had breakfast and a walk, and their water bowls were refreshed.',
      photoUrl: '/images/london-house-manager-kitchen.jpg',
      photoAlt: 'House manager discussing arrangements in a bright London kitchen',
    },
  ],
  billing: {
    referenceCode: 'HCL-2026-N3',
    totalBookingQuotedGbp: 660,
    initialDepositPaidGbp: 330,
    remainingStayBalanceGbp: 330,
    incidentals: [
      {
        id: 'inc-1',
        dateLabel: '22 Dec 2026',
        description: 'Household supplies',
        loggedBy: 'Samantha Blackburn',
        amountGbp: 9.68,
      },
      {
        id: 'inc-2',
        dateLabel: '23 Dec 2026',
        description: 'Welcome groceries and seasonal flowers',
        loggedBy: 'Samantha Blackburn',
        amountGbp: 10.78,
      },
    ],
  },
};
