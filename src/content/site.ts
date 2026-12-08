/**
 * All page copy and image references live here.
 * Compliance rule for every string: never promise funding approval or returns,
 * no donations or charity, no invented statistics, testimonials or partner logos.
 */

export type EnquiryRole = 'seeker' | 'investor';

export const site = {
  name: 'Wawa Finance',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:6900',
  locale: 'en_IN',
  seo: {
    title: 'Wawa Finance | Where capital meets ambition',
    description:
      'Personal and business funding through Wawa Finance, investors, and partner banks and NBFCs. Terms and risks explained plainly. Funding and returns are not guaranteed.',
    keywords: [
      'business funding India',
      'personal funding',
      'NBFC loan facilitation',
      'investor opportunities India',
      'Wawa Finance',
    ],
    ogImage: '/images/gateway-of-india.jpg',
  },

  nav: [
    { label: 'Funding', href: '#funding' },
    { label: 'Invest', href: '#invest' },
    { label: 'Enquire', href: '#enquire' },
  ],

  hero: {
    eyebrow: 'Invest · Fund · Grow',
    titleLines: ['Where', 'capital', 'meets'],
    titleAccent: 'ambition.',
    text: 'Personal and business funding through Wawa Finance, investors, and partner banks and NBFCs.',
    ctas: [
      { label: 'Raise funding', role: 'seeker' as EnquiryRole, variant: 'solid' as const },
      { label: 'Invest', role: 'investor' as EnquiryRole, variant: 'outline' as const },
    ],
    image: {
      src: '/images/hero-portrait.jpg',
      alt: 'A smiling professional in a dark blazer and glasses, seated in a modern office',
    },
  },

  statement:
    'Every ambition deserves a serious conversation. We bring capital, investors and lending partners to one table, and we tell you the terms and the risks plainly.',

  routes: {
    eyebrow: 'Three routes',
    title: 'Choose how you are funded.',
    items: [
      {
        title: 'Wawa Direct',
        text: 'Funding from our own capital, through an appropriate legal structure and where legally permitted.',
        tone: 'navy' as const,
      },
      {
        title: 'Investors',
        text: 'Eligible fund seekers are introduced to investors through a legally compliant model.',
        tone: 'sand' as const,
      },
      {
        title: 'Banks & NBFCs',
        text: 'We facilitate your application to lending partners, who make the credit decision.',
        tone: 'white' as const,
      },
    ],
  },

  features: [
    {
      id: 'funding',
      eyebrow: 'For fund seekers',
      title: 'Your vision,',
      titleAccent: 'properly funded.',
      text: 'Personal or business. Tell us once what you need, and see which routes are open to you.',
      cta: { label: 'Start your enquiry', role: 'seeker' as EnquiryRole },
      image: {
        src: '/images/fund-seekers.jpg',
        alt: 'A team in a glass-walled meeting room reviewing charts on a large screen',
        position: '55% center',
        blend: false,
      },
      imageSide: 'left' as const,
    },
    {
      id: 'invest',
      eyebrow: 'For investors',
      title: 'Invest with',
      titleAccent: 'open eyes.',
      text: 'Express interest in eligible opportunities. Returns are not guaranteed and you can lose your capital.',
      cta: { label: 'Register interest', role: 'investor' as EnquiryRole },
      image: {
        src: '/images/investors-bull.jpg',
        alt: 'A bronze bull sculpture with curved horns',
        position: 'center',
        blend: true,
      },
      imageSide: 'right' as const,
    },
  ],

  sectors: {
    eyebrow: 'Opportunity sectors',
    title: 'What comes next.',
    note: 'Illustrative sectors only. Not an offer or solicitation to invest.',
    items: [
      {
        tag: 'Clean tech',
        title: 'Electric mobility',
        image: { src: '/images/sector-mobility.jpg', alt: 'An electric scooter parked on a cobbled street at dusk' },
      },
      {
        tag: 'Real estate',
        title: 'Premium housing',
        image: { src: '/images/sector-housing.jpg', alt: 'Residential towers rising above a Mumbai neighbourhood' },
      },
      {
        tag: 'Healthcare',
        title: 'Digital health',
        image: { src: '/images/sector-health.jpg', alt: 'A doctor in glasses and a surgical mask' },
      },
      {
        tag: 'Fintech',
        title: 'Next-gen payments',
        image: { src: '/images/sector-payments.jpg', alt: 'A card being tapped on a handheld payment terminal' },
      },
    ],
  },

  banner: {
    title: "Built for India's ambition.",
    image: { src: '/images/gateway-of-india.jpg', alt: 'The Gateway of India in Mumbai against an open sky' },
  },

  enquiry: {
    id: 'enquire',
    eyebrow: 'Private enquiry',
    title: 'What brings you here?',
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
    disclaimer:
      'Funding approval and investment returns are not guaranteed. Investments can lose value. All activity is subject to eligibility, verification and applicable law. Wawa Finance does not run donation or charity campaigns.',
    // TODO(legal): replace every bracketed placeholder with verified registration details before launch.
    legal: [
      '[Legal entity]',
      'CIN [number]',
      'RBI registration [type and number, if held]',
      'Grievance officer [contact]',
    ],
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
} as const;

export type SiteContent = typeof site;
