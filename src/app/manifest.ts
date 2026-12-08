import type { MetadataRoute } from 'next';
import { featureFlags, siteConfig } from '@/config';

export default function manifest(): MetadataRoute.Manifest {
  if (!featureFlags.pwa) {
    return {
      name: siteConfig.name,
      short_name: siteConfig.shortName,
    };
  }

  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f172a',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
