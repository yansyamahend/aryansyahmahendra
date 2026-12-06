import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeWriteupLayout } from './src/lib/rehype-writeup-layout.mjs';

export default defineConfig({
  output: 'static',
  site: process.env.PAGES_ORIGIN || undefined,
  base: process.env.PAGES_BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { processor: unified({ rehypePlugins: [rehypeWriteupLayout] }) },
});
