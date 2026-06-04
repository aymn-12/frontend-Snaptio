import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://snaptio.com'; // Replace with actual domain
  
  // Dynamic SEO routes we are going to build
  const platforms = ['youtube', 'tiktok', 'instagram', 'twitter', 'facebook'];
  
  const platformRoutes = platforms.map((platform) => ({
    url: `${baseUrl}/download/${platform}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/history`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    ...platformRoutes,
  ];
}
