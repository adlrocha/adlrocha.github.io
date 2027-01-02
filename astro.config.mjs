// @ts-check
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://adlrocha.com',
  output: 'static',
  // Dev server is reachable from other machines on the tailnet/LAN
  // (e.g. http://lily:8080) — allow those Host headers through Vite's check.
  server: {
    allowedHosts: ['lily', '.ts.net']
  },
  markdown: {
    // Astro's default processor turns the posts' dashes and some quotes into different ones.
    processor: unified(),
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
