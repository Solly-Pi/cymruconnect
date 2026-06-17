import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Full Astro configuration with Tailwind integration.
// Site is statically generated, ready for Netlify's static hosting.
export default defineConfig({
  integrations: [tailwind({ applyBaseStyles: false })],
  site: 'https://cymruconnect.co.uk',
});
