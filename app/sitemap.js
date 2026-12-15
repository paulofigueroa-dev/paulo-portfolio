import { siteUrl } from '@/lib/site';

export default function sitemap() {
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/resume`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
