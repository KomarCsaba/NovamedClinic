import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NOVAMED Clinic – demonstration website',
    short_name: 'NOVAMED',
    description: 'Fictional private clinic website concept.',
    start_url: '/hu',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#176B87',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    lang: 'hu',
  };
}
