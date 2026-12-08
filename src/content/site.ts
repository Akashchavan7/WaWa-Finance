/**
 * All page copy and image references live here.
 * Compliance rule for every string: never promise funding approval or returns,
 * no donations or charity, no invented statistics, testimonials or partner logos.
 */

export type EnquiryRole = 'seeker' | 'investor';

export type IconName =
  | 'landmark'
  | 'users'
  | 'building'
  | 'wallet'
  | 'graduation'
  | 'heart-pulse'
  | 'home'
  | 'bike'
  | 'zap'
  | 'smartphone'
  | 'sparkles'
  | 'shield'
  | 'scale'
  | 'file-check'
  | 'eye';

export const site = {
  name: 'WaWa Finance',
  tagline: 'Invest smart. Grow together.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:6900',
  locale: 'en_IN',
  seo: {
    title: 'WaWa Finance | Where capital creates opportunity',
    description:
      'Personal and business funding through WaWa Finance, investors, and partner banks and NBFCs. Terms and risks explained plainly. Funding and returns are not guaranteed.',
    keywords: [
      'business funding India',
      'personal funding',
      'NBFC loan facilitation',
      'investor opportunities India',
      'WaWa Finance',
    ],
    ogImage: '/images/hero-sealink.jpg',
  },

  nav: [
    { label: 'Home', href: '#top' },
    { label: 'How it works', href: '#routes' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#enquire' },
  ],

  menuNote: 'Funding and returns are not guaranteed.',

  headerCtas: [
    { label: 'Invest', role: 'investor' as EnquiryRole, variant: 'outline' as const },
    { label: 'Raise funding', role: 'seeker' as EnquiryRole, variant: 'gold' as const },
  ],

  hero: {
    eyebrow: 'Invest · Fund · Grow',
    titleLines: ['Where Capital', 'Creates'],
    titleAccent: 'Opportunity.',
    text: 'One place for ambitious businesses and individuals to meet capital, through WaWa Finance, investors, and partner banks and NBFCs.',
    ctas: [
      { label: 'Raise funding', role: 'seeker' as EnquiryRole, variant: 'gold' as const },
      { label: 'Explore investments', role: 'investor' as EnquiryRole, variant: 'solid' as const },
    ],
    pillars: [
      { icon: 'landmark' as IconName, title: 'WaWa Direct', text: 'Our own capital' },
      { icon: 'users' as IconName, title: 'Investors', text: 'A compliant model' },
      { icon: 'building' as IconName, title: 'Banks & NBFCs', text: 'Partner lending' },
    ],
    background: {
      src: '/images/hero-sealink.jpg',
      alt: 'The Bandra-Worli Sea Link in Mumbai at golden hour',
    },
    portraits: [
      {
        src: '/images/hero-investor.jpg',
        alt: 'A confident professional in a navy suit, arms crossed',
        position: 'center 20%',
      },
      {
        src: '/images/hero-portrait-2.jpg',
        alt: 'A smiling young professional standing by the water',
        position: 'center 25%',
      },
    ],
  },

  audiences: [
    {
      id: 'fundraisers',
      tone: 'light' as const,
      eyebrow: 'For fundraisers',
      title: 'Raise capital',
      titleAccent: 'for your vision.',
      text: 'Personal or business. Tell us once what you need, and see which routes are open to you.',
      points: [
        'Personal or business funding',
        'One enquiry, three possible routes',
        'Terms and risks explained first',
      ],
      cta: { label: 'Start fundraising', role: 'seeker' as EnquiryRole },
      image: {
        src: '/images/fund-seekers.jpg',
        alt: 'A team in a glass-walled meeting room reviewing charts on a large screen',
      },
    },
    {
      id: 'investors',
      tone: 'dark' as const,
      eyebrow: 'For investors',
      title: 'Invest with',
      titleAccent: 'open eyes.',
      text: 'Express interest in eligible opportunities. Returns are not guaranteed and you can lose your capital.',
      points: [
        'Review eligible opportunities',
        'Clear disclosure of every risk',
        'Decide in your own time',
      ],
      cta: { label: 'Explore investments', role: 'investor' as EnquiryRole },
      image: null,
    },
  ],

  statement:
    'Every ambition deserves a serious conversation. We bring capital, investors and lending partners to one table, and we tell you the terms and the risks plainly.',

  routes: {
    id: 'routes',
    eyebrow: 'Three routes',
    title: 'Choose how you are funded.',
    items: [
      {
        title: 'WaWa Direct',
        text: 'Funding from our own capital, through an appropriate legal structure and where legally permitted.',
        tone: 'navy' as const,
        icon: 'landmark' as IconName,
      },
      {
        title: 'Investors',
        text: 'Eligible fund seekers are introduced to investors through a legally compliant model.',
        tone: 'sand' as const,
        icon: 'users' as IconName,
      },
      {
        title: 'Banks & NBFCs',
        text: 'We facilitate your application to lending partners, who make the credit decision.',
        tone: 'white' as const,
        icon: 'building' as IconName,
      },
    ],
  },

  opportunities: {
    id: 'opportunities',
    eyebrow: 'Explore opportunities',
    title: "Invest in What's Next",
    note: 'Illustrative sectors only. Not an offer or solicitation to invest.',
    hint: 'Drag, scroll sideways or use the arrow keys. Press Enter to open.',
    cta: 'Register interest',
    items: [
      {
        tag: 'Clean tech',
        title: 'Electric mobility',
        text: 'Two-wheelers, charging and the supply chain behind them.',
        image: { src: '/images/sector-mobility.jpg', alt: 'An electric scooter parked on a cobbled street at dusk' },
      },
      {
        tag: 'Real estate',
        title: 'Premium housing',
        text: 'Residential projects in growing urban markets.',
        image: { src: '/images/sector-housing.jpg', alt: 'Residential towers rising above a Mumbai neighbourhood' },
      },
      {
        tag: 'Healthcare',
        title: 'Digital health',
        text: 'Care delivery, diagnostics and health records.',
        image: { src: '/images/sector-health.jpg', alt: 'A doctor in glasses and a surgical mask' },
      },
      {
        tag: 'Fintech',
        title: 'Next-gen payments',
        text: 'The rails behind how India pays.',
        image: { src: '/images/sector-payments.jpg', alt: 'A card being tapped on a handheld payment terminal' },
      },
      {
        tag: 'Education',
        title: 'EdTech',
        text: 'Skills, classrooms and learning platforms.',
        image: { src: '/images/sector-edtech.jpg', alt: 'Students at computers raising their hands in a classroom' },
      },
      {
        tag: 'Energy',
        title: 'Clean energy',
        text: 'Solar, storage and efficiency.',
        image: { src: '/images/sector-energy.jpg', alt: 'Rows of solar panels on a roof at sunset' },
      },
      {
        tag: 'Consumer',
        title: 'Consumer tech',
        text: 'Products and services people use every day.',
        image: { src: '/images/sector-consumer.jpg', alt: 'A woman shopping on her phone with a card in hand' },
      },
    ],
  },

  marquee: [
    { icon: 'wallet' as IconName, label: 'Fintech' },
    { icon: 'graduation' as IconName, label: 'EdTech' },
    { icon: 'heart-pulse' as IconName, label: 'Healthcare' },
    { icon: 'home' as IconName, label: 'Real Estate' },
    { icon: 'bike' as IconName, label: 'EV Mobility' },
    { icon: 'zap' as IconName, label: 'Clean Energy' },
    { icon: 'smartphone' as IconName, label: 'Consumer Tech' },
    { icon: 'sparkles' as IconName, label: 'And more' },
  ],

  about: {
    id: 'about',
    eyebrow: 'About us',
    title: 'About',
    titleAccent: 'WaWa Finance',
    lead: 'Building a stronger investment ecosystem for a financially empowered India.',
    text: 'We bridge the gap between capital and opportunity, and we stay plain about what each route can and cannot do for you.',
    principles: [
      { icon: 'eye' as IconName, label: 'Terms shown up front' },
      { icon: 'scale' as IconName, label: 'Lenders make credit decisions' },
      { icon: 'file-check' as IconName, label: 'Eligibility and verification' },
      { icon: 'shield' as IconName, label: 'Risks stated plainly' },
    ],
    banner: "Built for India's ambition.",
    cta: 'Talk to us',
    image: { src: '/images/gateway-of-india.jpg', alt: 'The Gateway of India in Mumbai against an open sky' },
  },

  cta: {
    eyebrow: "Let's grow together",
    title: "Be part of India's next growth story.",
    text: 'Whether you want to raise funds or invest, it starts with one conversation.',
    button: { label: 'Get started', role: 'seeker' as EnquiryRole },
    image: { src: '/images/cta-sealink.jpg', alt: '' },
  },

  enquiry: {
    id: 'enquire',
    eyebrow: 'Private enquiry',
    title: 'What brings you here?',
    steps: [
      { title: 'Tell us once', text: 'Share what you need or what you want to invest in.' },
      { title: 'We check routes', text: 'We look at eligibility and which routes may fit.' },
      { title: 'You decide', text: 'We explain terms and risks before anything moves.' },
    ],
    roles: [
      { value: 'seeker' as EnquiryRole, label: 'I am seeking funds' },
      { value: 'investor' as EnquiryRole, label: 'I am an investor' },
    ],
    fundingTypes: [
      { value: 'personal', label: 'Personal funding' },
      { value: 'business', label: 'Business funding' },
    ],
    investmentRanges: [
      { value: 'under-10l', label: 'Under ₹10 lakh' },
      { value: '10l-50l', label: '₹10 lakh to ₹50 lakh' },
      { value: '50l-1cr', label: '₹50 lakh to ₹1 crore' },
      { value: 'above-1cr', label: 'Above ₹1 crore' },
    ],
    consent: 'I agree to be contacted. I understand that neither funding nor returns are guaranteed.',
    submit: 'Send enquiry',
    success: {
      title: 'Thank you. We have your enquiry.',
      text: 'Someone from our team will contact you. Sending an enquiry does not guarantee funding or returns.',
    },
    error: 'We could not send your enquiry. Please check your connection and try again.',
  },

  footer: {
    columns: [
      {
        title: 'Quick links',
        links: [
          { label: 'Home', href: '/#top' },
          { label: 'For Fundraisers', href: '/#fundraisers' },
          { label: 'For Investors', href: '/#investors' },
          { label: 'Opportunities', href: '/#opportunities' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us', href: '/#about' },
          { label: 'Contact', href: '/#enquire' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms of Use', href: '/terms' },
        ],
      },
    ],
    newsletter: {
      title: 'Stay updated',
      text: 'Occasional notes on new routes and sectors.',
      placeholder: 'Enter your email',
      success: 'Thank you. You are on the list.',
      error: 'Please enter a valid email address.',
    },
    disclaimer:
      'Funding approval and investment returns are not guaranteed. Investments can lose value. All activity is subject to eligibility, verification and applicable law. WaWa Finance does not run donation or charity campaigns.',
    // TODO(legal): replace every bracketed placeholder with verified registration details before launch.
    legal: [
      '[Legal entity]',
      'CIN [number]',
      'RBI registration [type and number, if held]',
      'Grievance officer [contact]',
    ],
    madeIn: 'Made in India',
  },
} as const;

export type SiteContent = typeof site;
