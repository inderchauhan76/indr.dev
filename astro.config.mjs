import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';
import { globSync, readFileSync } from 'node:fs';
const demos = new Set(
  [...globSync('**/*.{md,mdx}', { cwd: 'src/content/articles' })]
    .filter((file) =>
      /^demo:\s*true\s*$/m.test(
        readFileSync(`src/content/articles/${file}`, 'utf8'),
      ),
    )
    .map(
      (file) =>
        `https://indr.dev/articles/${file.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '')}/`,
    ),
);

export default defineConfig({
  site: 'https://indr.dev',
  integrations: [
    sitemap({ filter: (page) => !demos.has(page) }),
    mdx(),
    react(),
  ],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: { themes: { dark: 'github-dark', light: 'github-light' } },
  },
});
