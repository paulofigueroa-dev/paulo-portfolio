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
];

export const stats = [
  { value: '2+', label: 'Years of Experience', note: 'Building and optimizing Shopify stores' },
  { value: 'Shopify', label: 'Development Specialist', note: 'Liquid, OS 2.0 & custom themes' },
  { value: 'Global', label: 'International Clients', note: 'Remote collaboration across time zones' },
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

export const projectFilters = [
  'All Projects',
  'Shopify Development',
  'Custom Development',
  'E-commerce Solutions',
];

/*
 * All projects are anonymized for client confidentiality.
 * No client names, domains, logos or identifiable branding are shown.
 * Previews are abstract, recreated UI illustrations — not client screenshots.
 * Review each entry and adjust the role / contributions so they match your actual work.
 */
export const projects = [
  {
    title: 'Custom Shopify Store',
    category: 'Shopify Development',
    industry: 'Lifestyle & Apparel',
    desc: 'A fully custom Shopify storefront built from design files, with bespoke sections and a flexible structure the merchant can manage on their own.',
    role: 'Shopify Developer',
    contributions: ['Figma-to-Liquid implementation', 'Custom sections & snippets', 'Responsive QA across devices'],
    tech: ['Shopify', 'Liquid', 'JavaScript', 'CSS3'],
    preview: 'store',
    tone: 'sand',
    featured: true,
  },
  {
    title: 'E-commerce Storefront',
    category: 'E-commerce Solutions',
    industry: 'Health & Wellness',
    desc: 'A subscription-ready storefront connecting product pages, reviews and email marketing into one consistent shopping experience.',
    role: 'E-commerce Developer',
    contributions: ['Subscription app integration', 'Reviews & email platform setup', 'Product page enhancements'],
    tech: ['Shopify', 'Klaviyo', 'Recharge', 'Okendo'],
    preview: 'storefront',
    tone: 'sage',
  },
  {
    title: 'Custom Shopify Theme',
    category: 'Shopify Development',
    industry: 'Home & Living',
    desc: 'An Online Store 2.0 theme built around reusable sections, custom blocks and metafield-driven content for easy merchandising.',
    role: 'Theme Developer',
    contributions: ['OS 2.0 section architecture', 'Metafield & dynamic content', 'Theme customization'],
    tech: ['Liquid', 'Shopify CLI', 'Git', 'JavaScript'],
    preview: 'theme',
    tone: 'stone',
  },
  {
    title: 'Product Landing Page',
    category: 'Custom Development',
    industry: 'Beauty & Personal Care',
    desc: 'A campaign landing page translated pixel-for-pixel from Figma, focused on clear product storytelling and a frictionless path to purchase.',
    role: 'Frontend / Shopify Developer',
    contributions: ['Pixel-perfect Figma build', 'Conversion-focused layout', 'Mobile-first responsiveness'],
    tech: ['Liquid', 'HTML5', 'CSS3', 'Replo'],
    preview: 'landing',
    tone: 'blush',
  },
  {
    title: 'B2B Shopify Platform',
    category: 'E-commerce Solutions',
    industry: 'Wholesale & Distribution',
    desc: 'A wholesale-focused store experience with structured catalogs, bulk ordering flows and data management for large product sets.',
    role: 'Shopify Developer',
    contributions: ['Wholesale catalog structure', 'Bulk product data with Matrixify', 'Custom storefront functionality'],
    tech: ['Shopify', 'Liquid', 'Matrixify', 'JavaScript'],
    preview: 'b2b',
    tone: 'slate',
  },
  {
    title: 'Shopify Store Optimization',
    category: 'E-commerce Solutions',
    industry: 'Consumer Goods',
    desc: 'A technical review and clean-up of an existing store covering speed, Core Web Vitals, SEO fundamentals and analytics tracking.',
    role: 'Optimization Specialist',
    contributions: ['Performance & Core Web Vitals work', 'Structured data & technical SEO', 'GA4 / GTM event tracking'],
    tech: ['PageSpeed Insights', 'GA4', 'GTM', 'Search Console'],
    preview: 'optimization',
    tone: 'mint',
  },
  {
    title: 'Custom Liquid Sections',
    category: 'Shopify Development',
    industry: 'Multiple Brands',
    desc: 'A library of reusable, merchant-editable Liquid sections — from product comparisons to bundles — built to drop into any OS 2.0 theme.',
    role: 'Liquid Developer',
    contributions: ['Reusable section library', 'Custom block schemas', 'Clean, maintainable code'],
    tech: ['Liquid', 'JavaScript', 'CSS3', 'Shopify CLI'],
    preview: 'sections',
    tone: 'lilac',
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
    'Shopify Developer from the Philippines. I turn designs and ideas into fast, custom Shopify stores, built with clean Liquid code and focused on conversions.',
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
