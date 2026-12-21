import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/privacy', '/terms'].map(path => ({ url: 'https://www.plumflow.io' + path }));
}
