export const profile = {
  name: 'Paulo Figueroa',
  title: 'Shopify Developer & E-commerce Solutions Specialist',
  location: 'Philippines · Remote',
  email: 'pauloofigueroa@gmail.com',
  // WhatsApp & Viber number: digits only for the links, plus a readable version
  phone: '639264087050',
  phoneDisplay: '+63 926 408 7050',
  // Add Paulo's profile URLs here — links are hidden while empty
  linkedin: '',
  // Hero photo: just add public/paulo.jpg (or .jpeg/.png/.webp). Set this only to use a different file name, e.g. '/me.jpg'
  photo: '',
};

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#about', label: 'About' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
  { href: '/resume', label: 'Resume' },
];

export const stats = [
  { value: '2+', label: 'Years of Experience', note: 'Building and optimizing Shopify stores' },
  // value 'STORE_COUNT' is replaced with the number of projects below
  { value: 'STORE_COUNT', label: 'Live Shopify Stores', note: 'Worked on for real brands, all still selling' },
  { value: 'UK & US', label: 'International Clients', note: 'Remote collaboration across time zones' },
  { value: 'Figma', label: 'to Pixel-Perfect Shopify', note: 'Designs built exactly as intended' },
];

export const services = [
  {
    title: 'Custom Shopify Development',
    desc: 'Custom Liquid sections, blocks and Online Store 2.0 themes, built so you can edit everything from the theme editor without touching code.',
    icon: 'code',
  },
  {
    title: 'Landing & Product Pages',
    desc: 'Figma designs turned into pixel-perfect landing and product pages, built to convert on mobile and desktop.',
    icon: 'layout',
  },
  {
    title: 'Speed, SEO & Tracking',
    desc: 'Faster pages, better Core Web Vitals, technical SEO, and GA4 / Google Tag Manager tracking you can trust.',
    icon: 'gauge',
  },
  {
    title: 'Apps & Integrations',
    desc: 'Klaviyo, subscriptions, reviews and bundle apps set up and connected properly, plus custom code when an app isn’t enough.',
    icon: 'plug',
  },
];

// Shown under the hero, in the "Tools I work with" row
export const heroTools = ['Shopify', 'Liquid', 'Klaviyo', 'Recharge', 'Okendo', 'Google Analytics 4'];

export const stack = [
  {
    category: 'Shopify Development',
    items: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'Shopify CLI', 'Git'],
  },
  { category: 'Page Builders', items: ['Replo', 'PageFly', 'GemPages'] },
  {
    category: 'Analytics & CRO',
    items: ['Google Analytics 4', 'Google Tag Manager', 'Microsoft Clarity', 'Google Search Console', 'PageSpeed Insights'],
  },
  {
    category: 'Marketing & Integrations',
    items: ['Klaviyo', 'Skio', 'Recharge', 'Okendo', 'Reviews.io', 'Matrixify', 'Rise.ai'],
  },
];

export const projectFilters = ['All Projects', 'Health & Beauty', 'Lifestyle & Gifts', 'Fashion & Jewelry'];

/*
 * Live Shopify stores Paulo has worked on.
 * image: screenshot in /public/work. contributions: fill in what you built or fixed
 * on each store (the card hides that row while it's empty).
 */
export const projects = [
  {
    title: 'ParoPet',
    url: 'https://paropet.co.uk/',
    category: 'Lifestyle & Gifts',
    industry: 'Pet Products · UK',
    desc: 'UK pet brand selling no-pull dog harnesses and walking gear, with reviews, bundles and a free bungee lead offer.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'GemPages', 'Klaviyo', 'Loox', 'GA4 / GTM'],
    image: '/work/paropet.png',
  },
  {
    title: 'The Successful Man',
    url: 'https://thesuccessfulman.co.uk/',
    category: 'Lifestyle & Gifts',
    industry: 'Self-Development · UK',
    desc: 'Men’s self-development journal brand built around a 90-day program, with subscriptions and seasonal gifting sales.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'PageFly', 'GemPages', 'Recharge', 'Klaviyo', 'Judge.me'],
    image: '/work/thesuccessfulman.png',
  },
  {
    title: 'Eupholic',
    url: 'https://eupholic.com/',
    category: 'Health & Beauty',
    industry: 'Hair Care',
    desc: 'Hair care brand selling leave-in capsules and treatments for damaged and curly hair.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'GemPages', 'Klaviyo', 'Judge.me'],
    image: '/work/eupholic.png',
  },
  {
    title: 'ALMASIKA',
    url: 'https://www.almasika.com/',
    category: 'Fashion & Jewelry',
    industry: 'Fine Jewelry · Chicago',
    desc: 'Chicago designer brand selling sculptural 18K gold and diamond fine jewelry online and by appointment.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'Klaviyo'],
    image: '/work/almasika.png',
  },
  {
    title: 'Konjoun',
    url: 'https://konjoun.com/',
    category: 'Health & Beauty',
    industry: 'Health & Wellness',
    desc: 'Wellness brand selling compression and circulation socks, with custom product bundles.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'GemPages', 'Klaviyo', 'Judge.me', 'GA4 / GTM'],
    image: '/work/konjoun.png',
  },
  {
    title: 'LoudCup',
    url: 'https://www.loudcup.com/',
    category: 'Lifestyle & Gifts',
    industry: 'Novelty & Events',
    desc: 'Single-product store for the LoudCup, a cup with a built-in horn for sports fans and parties.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'Replo', 'Klaviyo', 'Judge.me', 'GA4 / GTM'],
    image: '/work/loudcup.png',
  },
  {
    title: 'Cosmedical',
    url: 'https://cosmedical.co/',
    category: 'Health & Beauty',
    industry: 'Private Label Skincare',
    desc: 'B2B private label skincare manufacturer offering dermatologist-developed formulas, branding and fulfillment.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'Dawn theme', 'Microsoft Clarity'],
    image: '/work/cosmedical.png',
  },
  {
    title: 'BEIIN',
    url: 'https://beiin.co/',
    category: 'Health & Beauty',
    industry: 'Body Care',
    desc: 'Body care brand selling everyday essentials like body wash, lotion and oil, with subscribe-and-save bundles.',
    role: 'Shopify Developer',
    contributions: [],
    tech: ['Shopify', 'Horizon theme', 'Recharge', 'Judge.me'],
    image: '/work/beiin.png',
  },
];

export const process = [
  {
    title: 'Discover',
    desc: 'Understand the business, requirements, goals, project references, and technical needs.',
  },
  {
    title: 'Plan',
    desc: 'Define the technical approach, structure, functionality, and implementation strategy.',
  },
  {
    title: 'Develop',
    desc: 'Build, customize, test, and optimize the Shopify experience with clean and maintainable code.',
  },
  {
    title: 'Deliver',
    desc: 'Perform quality assurance, responsiveness checks, functionality testing, and final deployment.',
  },
];

/*
 * Resume page (/resume). Fill these in when ready — empty lists show a
 * "coming soon" note instead of a blank section.
 * Experience entry shape:
 *   { role: 'Shopify Developer', company: 'Client or Company', type: 'Freelance',
 *     start: 'Jan 2024', end: 'Present', points: ['What you built or fixed', '...'] }
 */
export const resume = {
  summary:
    'Shopify Developer from the Philippines with 2+ years of experience on 8 live Shopify stores for UK and US brands in pet products, health and beauty, fine jewelry and lifestyle. I turn designs and ideas into fast, custom Shopify stores, built with clean Liquid code and focused on conversions.',
  experience: [],
  education: [
    {
      degree: 'Bachelor of Science in Business Administration, Major in Marketing Management',
      school: 'Polytechnic University of the Philippines, San Pedro Campus',
      dates: '2019 – 2023',
      note: 'Graduated with honors',
    },
  ],
  certifications: [],
};
