import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ashutosh & Khushi Wedding',
    short_name: 'A & K Vivah',
    description: 'Shubh Vivah invitation of Ashutosh Gupta & Khushi Gupta in Prayagraj',
    start_url: '/',
    display: 'standalone',
    background_color: '#09060c',
    theme_color: '#09060c',
    orientation: 'portrait',
    icons: [
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
