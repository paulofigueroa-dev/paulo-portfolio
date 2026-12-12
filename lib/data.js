export const profile = {
  name: 'Paulo Figueroa',
  title: 'Shopify Developer & E-commerce Solutions Specialist',
  location: 'Philippines · Remote',
  email: 'pauloofigueroa@gmail.com',
  // Add Paulo's profile URLs here — links are hidden while empty
  linkedin: '',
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
  { value: '1+', label: 'Year of Experience', note: 'Building and shipping for the web' },
  { value: 'Shopify', label: 'Development Specialist', note: 'Liquid, OS 2.0 & custom themes' },
  { value: 'Global', label: 'International Clients', note: 'Remote collaboration across time zones' },
  { value: 'Full-Stack', label: 'Development Background', note: 'Frontend, backend, databases & APIs' },
];

export const services = [
  {
    title: 'Custom Shopify Development',
    desc: 'Custom Shopify storefronts, Liquid development, custom sections, snippets, templates, and advanced functionality.',
    icon: 'code',
  },
  {
    title: 'Shopify Theme Development',
    desc: 'Shopify 2.0 themes, reusable sections, custom blocks, dynamic content, metafields, and theme customization.',
    icon: 'layers',
  },
  {
    title: 'Landing Page Development',
    desc: 'Pixel-perfect implementation of Figma designs, custom landing pages, product detail pages, and conversion-focused shopping experiences.',
    icon: 'layout',
  },
  {
    title: 'Conversion Rate Optimization',
    desc: 'Product page improvements, cart optimization, user experience enhancements, offer optimization, and conversion-focused development.',
    icon: 'trend',
  },
  {
    title: 'Shopify Store Optimization',
    desc: 'Website performance, mobile responsiveness, technical SEO, Core Web Vitals, structured data, and page speed improvements.',
    icon: 'gauge',
  },
  {
    title: 'Analytics and Tracking',
    desc: 'Google Analytics 4, Google Tag Manager, conversion tracking, event implementation, and Microsoft Clarity.',
    icon: 'chart',
  },
  {
    title: 'E-commerce Integrations',
    desc: 'Klaviyo, subscription applications, review platforms, bundle applications, third-party integrations, and custom API connections.',
    icon: 'plug',
  },
  {
    title: 'Full-Stack Development',
    desc: 'Custom web applications, backend integrations, database-driven solutions, and API development.',
    icon: 'server',
  },
];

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
  { category: 'Other Development', items: ['PHP', 'Angular', 'MySQL', 'REST APIs'] },
];

export const projectFilters = [
  'All Projects',
  'Shopify Development',
  'Custom Development',
  'E-commerce Solutions',
  'Full-Stack Development',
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
  {
    title: 'Full-Stack Web Application',
    category: 'Full-Stack Development',
    industry: 'Business Operations',
    desc: 'A database-driven web application with a custom admin dashboard, backend logic and REST API integrations.',
    role: 'Full-Stack Developer',
    contributions: ['Frontend in Angular', 'PHP backend & MySQL database', 'REST API integrations'],
    tech: ['Angular', 'PHP', 'MySQL', 'REST APIs'],
    preview: 'webapp',
    tone: 'ink',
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

export const strengths = [
  {
    title: 'Technical Expertise',
    desc: 'Strong Shopify and Liquid development capabilities, with full-stack knowledge.',
    icon: 'code',
  },
  {
    title: 'Pixel-Perfect Implementation',
    desc: 'Ability to transform Figma designs, references, and screenshots into accurate, responsive storefronts.',
    icon: 'layout',
  },
  {
    title: 'Business-Oriented Development',
    desc: 'Understanding that e-commerce development should support business objectives, user experience, and conversions.',
    icon: 'trend',
  },
  {
    title: 'Problem-Solving Mindset',
    desc: 'Comfortable troubleshooting complex Shopify issues, integrations, and custom functionality.',
    icon: 'puzzle',
  },
  {
    title: 'Maintainable Solutions',
    desc: 'Focus on clean code, reusable components, and scalable development practices.',
    icon: 'layers',
  },
  {
    title: 'International Collaboration',
    desc: 'Experience working remotely with international teams and clients.',
    icon: 'globe',
  },
];
