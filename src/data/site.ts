// All page content. EVERYTHING is illustrative concept content for a fictional brand.
// Never promise visas, admissions or jobs. Requirements change: link to official sources instead of quoting numbers.

export const brand = {
  name: 'Global Horizons',
  monogram: 'GH',
  tagline: 'Overseas consultancy',
  seoTitle: 'Global Horizons | Guidance for study, work and travel abroad',
  seoDescription: 'Clear, personal guidance for studying, building a career, visiting or doing business abroad. A concept consultancy website by Smanv Info Tech.',
  conceptNote: 'Concept website by Smanv Info Tech. Brand, figures and stories are illustrative. Not a real consultancy or legal/immigration service.',
  agency: { name: 'Smanv Info Tech Private Limited', url: 'https://smanvit.com' },
};

export const contact = {
  whatsapp: import.meta.env?.PUBLIC_WHATSAPP_NUMBER || '910000000000', // ?. keeps this importable from plain Node unit tests
  whatsappText: 'Hello Global Horizons, I would like to book a consultation.',
  phone: '+91 90000 00000',
  email: 'hello@globalhorizons.example',
  address: ['Office address placeholder', 'Ameerpet, Hyderabad', 'Telangana, India'],
  hours: ['Monday – Saturday', '10:00 AM – 7:00 PM', 'Video consultations available'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ameerpet+Hyderabad',
};

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Pathway finder', href: '#finder' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];
export const navCta = { label: 'Free consultation', href: '#consult' };
// Extra links shown only in the mobile menu (the desktop pill keeps five links plus the CTA).
export const mobileExtra = [{ label: 'Get ready', href: '#checklist' }];

export const hero = {
  badge: 'Concept website by Smanv Info Tech',
  eyebrow: 'Think global. Go further.',
  title: ['Your next chapter', 'starts beyond borders.'],
  body: 'Clear, honest guidance for studying, working, visiting or expanding abroad, from your first question to a plan you can act on.',
  primaryCta: { label: 'Book a free consultation', href: '#consult' },
  secondaryCta: { label: 'Find your pathway', href: '#finder' },
};

export const ribbon = ['Understand your goals', 'Build your pathway', 'Prepare with confidence', 'Move forward informed'];

export const statement =
  'Every international journey is different. We help you understand your real options, organise your next steps and make informed decisions with transparent, practical advice.';

export const stats = [
  { value: 48, suffix: 'h', label: 'To your first consultation' },
  { value: 6, suffix: '', label: 'Destinations we guide on' },
  { value: 1, suffix: ':1', label: 'A dedicated advisor for every client' },
];
export const statsNote = 'Figures are illustrative.';

export const services = [
  { key: 'study', number: '01', label: 'Education', title: 'Study abroad', image: 'service-study.jpg', body: 'Shortlist courses and universities, understand entry requirements, and plan applications, statements of purpose and timelines.', points: ['Course & university shortlisting', 'Application & SOP guidance', 'Student visa document readiness'] },
  { key: 'careers', number: '02', label: 'Careers', title: 'Overseas careers', image: 'service-careers.jpg', body: 'Make your profile ready for international job markets: CV format, credential evaluation, and country-specific work-route research. This is guidance only, not job placement.', points: ['International CV & LinkedIn review', 'Work-route research by country', 'Interview preparation'] },
  { key: 'visit', number: '03', label: 'Visit', title: 'Visitor guidance', image: 'service-visit.jpg', body: 'Get organised for tourist and family visits: documents, itineraries and a clear checklist before you apply.', points: ['Document checklists', 'Itinerary & financial-proof planning', 'Appointment preparation'] },
  { key: 'business', number: '04', label: 'Business', title: 'Global business', image: null, body: 'Early-stage guidance on exploring a new market: research, business-visit preparation and introductions to qualified local advisors.', points: ['Market-entry research', 'Business-visit preparation', 'Referral to local legal & tax advisors'] },
];
export const servicesCta = { title: 'Not sure which service fits?', body: 'Answer three quick questions in the pathway finder and we will suggest a starting point.', label: 'Open the pathway finder', href: '#finder' };

export const destinations = [
  { name: 'Canada', code: 'CAN', region: 'North America', image: 'dest-canada.jpg', paths: ['Study', 'Work', 'Visit'], note: 'Popular for colleges and universities with co-op options.', official: 'https://www.canada.ca/en/immigration-refugees-citizenship.html' },
  { name: 'United Kingdom', code: 'GBR', region: 'Europe', image: 'dest-uk.jpg', paths: ['Study', 'Work', 'Visit'], note: 'One-year master’s programmes and historic universities.', official: 'https://www.gov.uk/browse/visas-immigration' },
  { name: 'Australia', code: 'AUS', region: 'Oceania', image: 'dest-australia.jpg', paths: ['Study', 'Work', 'Visit'], note: 'Strong vocational and university pathways in a relaxed lifestyle.', official: 'https://immi.homeaffairs.gov.au/' },
  { name: 'United States', code: 'USA', region: 'North America', image: 'dest-usa.jpg', paths: ['Study', 'Business', 'Visit'], note: 'The widest choice of universities and specialisations.', official: 'https://travel.state.gov/content/travel/en/us-visas.html' },
  { name: 'Germany', code: 'DEU', region: 'Europe', image: 'dest-germany.jpg', paths: ['Study', 'Work'], note: 'Public universities and a growing demand for skilled professionals.', official: 'https://www.make-it-in-germany.com/en/' },
  { name: 'Ireland', code: 'IRL', region: 'Europe', image: 'dest-ireland.jpg', paths: ['Study', 'Work', 'Visit'], note: 'An English-speaking tech and pharma hub in the EU.', official: 'https://www.irishimmigration.ie/' },
];

export const destinationNote = 'Rules, fees and timelines change often. Always confirm current requirements on the official government site linked on each card.';

// Pathway finder: 3 questions → recommendation. Keys must match services[].key.
export const finder = {
  questions: [
    { id: 'goal', label: 'What are you planning?', options: [
      { value: 'study', label: 'Study abroad' }, { value: 'careers', label: 'Build a career abroad' }, { value: 'visit', label: 'Visit family or travel' }, { value: 'business', label: 'Expand a business' } ] },
    { id: 'stage', label: 'Where are you right now?', options: [
      { value: 'exploring', label: 'Just exploring' }, { value: 'shortlisting', label: 'Comparing options' }, { value: 'ready', label: 'Ready to apply' } ] },
    { id: 'timeline', label: 'When do you want to go?', options: [
      { value: 'soon', label: 'Within 6 months' }, { value: 'year', label: '6–12 months' }, { value: 'later', label: 'More than a year' } ] },
  ],
  advice: {
    exploring: 'Start with a 30-minute discovery call to map your options and a realistic timeline.',
    shortlisting: 'Book a comparison session: we line up two or three countries or courses side by side.',
    ready: 'Book a document-readiness review so nothing is missing when you apply.',
  },
  timelineNote: {
    soon: 'Your timeline is tight. Some intakes and appointments fill early, so it is worth starting this week.',
    year: 'A comfortable window to research, prepare documents and apply without rushing.',
    later: 'Plenty of time. Use it to strengthen your profile, test scores or savings.',
  },
  resultTitle: 'Your suggested starting point',
  bookLabel: 'Book this consultation',
  restartLabel: 'Start again',
  next: 'Next',
  back: 'Back',
  seeResult: 'See my suggestion',
  pickFirst: 'Choose one option to continue.',
  progressText: (n: number, total: number) => `Question ${n} of ${total}`,
  resultProgress: 'Your suggestion',
  adviceLabel: 'Where you are now',
  timingLabel: 'Timing',
};

// Generic preparation checklists. Not legal advice; exact documents depend on the country and visa type.
export const checklists = [
  { key: 'study', tab: 'Study', items: ['Valid passport', 'Academic transcripts and certificates', 'English test score (if required)', 'Statement of purpose', 'Letters of recommendation', 'Proof of funds', 'Offer or admission letter'] },
  { key: 'careers', tab: 'Careers', items: ['Valid passport', 'Updated international-format CV', 'Degree and experience certificates', 'Credential evaluation (where required)', 'Reference letters', 'Job offer (for most work routes)'] },
  { key: 'visit', tab: 'Visit', items: ['Valid passport', 'Travel itinerary', 'Proof of funds / bank statements', 'Invitation letter (for family visits)', 'Employment or study proof', 'Travel insurance'] },
  { key: 'business', tab: 'Business', items: ['Valid passport', 'Company registration documents', 'Invitation from overseas business contact', 'Business plan or meeting agenda', 'Financial statements'] },
];
export const checklistNote = 'A general starting point, not legal advice. Exact documents depend on the country and visa type.';
export const checklistUi = {
  copy: 'Copy checklist',
  copied: 'Copied to your clipboard.',
  copyFailed: 'Copy failed. Select the list and copy it manually.',
  progress: (done: number, total: number) => `${done} of ${total} ready`,
  intro: 'Tick items off as you gather them. Progress stays on this page only and resets when you reload.',
};

export const process = [
  { step: '01', title: 'Tell us your goals', body: 'Share your destination ideas, background, budget and timeline.' },
  { step: '02', title: 'Review your options', body: 'We compare realistic pathways, requirements, costs and timelines with you.' },
  { step: '03', title: 'Prepare your roadmap', body: 'You get a written checklist of next steps and documents, with dates.' },
  { step: '04', title: 'Move ahead informed', body: 'We support you within the agreed scope as you apply and prepare to travel.' },
];

export const testimonials = [
  { quote: 'They told me honestly which universities were a stretch and which were realistic. That saved me months.', name: 'Illustrative client', role: 'Master’s applicant' },
  { quote: 'The document checklist was so clear my parents could follow it too.', name: 'Illustrative client', role: 'Visitor visa applicant' },
  { quote: 'Practical advice on reshaping my CV for European employers. No false promises.', name: 'Illustrative client', role: 'Software engineer' },
]; // illustrative, not real reviews
export const testimonialsLabel = 'Illustrative client stories';
// Section switch. Off by default: the section is not rendered at all.
// Set PUBLIC_SHOW_TESTIMONIALS=true at build time to show it; every card then carries a "Sample" tag.
export const showTestimonials = (import.meta.env?.PUBLIC_SHOW_TESTIMONIALS ?? 'false') === 'true';

// Indexing gate. No real domain (unset, or *.vercel.app) means noindex, no sitemap and robots Disallow.
// Keep this rule identical to astro.config.mjs.
export const siteUrl = import.meta.env?.PUBLIC_SITE_URL || '';
export const indexable = siteUrl !== '' && !siteUrl.includes('vercel.app');

export const faqs = [
  { q: 'Can you guarantee my visa or admission?', a: 'No one can. Decisions are made by universities, employers and immigration authorities. We help you understand requirements and prepare a complete, honest application.' },
  { q: 'Do you place people in jobs abroad?', a: 'No. Our careers service is guidance only: profile preparation, research and interview practice. In India, recruitment for overseas jobs requires a government licence, so check any agency offering placements.' },
  { q: 'What happens in the first conversation?', a: 'We listen to your goals, explain the realistic options and agree on what to do next. If we suggest a paid service, its scope and fees are explained before you decide.' },
  { q: 'Can we meet online?', a: 'Yes. Video consultations work just as well as office visits.' },
  { q: 'Where do your requirements come from?', a: 'We work from official government and university sources and link to them so you can check for yourself.' },
];

export const consult = {
  eyebrow: 'Book a consultation',
  lead: 'Tell us where you are heading. We reply with honest next steps, not a sales pitch.',
  steps: ['About you', 'Your plans', 'Contact'],
  stepIntro: ['Start with how we can reach you.', 'Tell us what you have in mind. Every field is optional except the first question.', 'Choose how you would like to talk and confirm consent.'],
  labels: {
    name: 'Full name',
    email: 'Email address',
    phone: 'Mobile or WhatsApp number',
    interest: 'What do you need help with?',
    destination: 'Where are you considering?',
    timeline: 'When would you like to go?',
    message: 'Anything we should know? (optional)',
    mode: 'Preferred way to talk',
    consent: 'I agree that Global Horizons may contact me about this enquiry.',
  },
  placeholders: { name: 'Your full name', email: 'you@example.com', phone: '+91 98765 43210', message: 'Destination, background, budget or questions' },
  interests: ['Study abroad', 'Overseas careers', 'Visitor guidance', 'Global business', 'Not sure yet'],
  interestByService: { study: 'Study abroad', careers: 'Overseas careers', visit: 'Visitor guidance', business: 'Global business' } as Record<string, string>,
  destinations: ['Canada', 'United Kingdom', 'Australia', 'United States', 'Germany', 'Ireland', 'Undecided'],
  timelines: ['Within 6 months', '6–12 months', 'More than a year', 'Not sure yet'],
  contactModes: ['Phone call', 'WhatsApp', 'Video call', 'Office visit'],
  privacy: 'Your details are used only to reply to this enquiry.',
  errors: {
    required: 'Please fill in this field.',
    email: 'Enter an email address like name@example.com.',
    phone: 'Enter a phone number with at least 10 digits.',
    mode: 'Choose how you would like us to contact you.',
    consent: 'Please tick the box so we can reply to your enquiry.',
  },
  back: 'Back',
  next: 'Next',
  submit: 'Send enquiry',
  choose: 'Choose one',
  requiredTag: 'required',
  optionalTag: 'optional',
  notGiven: 'Not given',
  sending: 'Sending…',
  sendError: 'We could not send the form just now. Please try WhatsApp instead.',
  fixFields: (n: number) => (n === 1 ? 'Please fix the highlighted field.' : `Please fix the ${n} highlighted fields.`),
  stepText: (n: number, total: number, title: string) => `Step ${n} of ${total}: ${title}`,
  successTitle: 'Thank you. Your enquiry is ready.',
  successBody: 'If a live form endpoint is connected, we will reply to your enquiry. Otherwise your summary has opened in WhatsApp so you can send it.',
};

export const footer = {
  links: [...nav, navCta],
  builtBy: 'Website by Smanv Info Tech',
};
