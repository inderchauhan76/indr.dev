import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { createElement as h } from 'react';
import { publishedArticles } from '../../lib/articles';
export async function getStaticPaths() {
  return [
    {
      params: { id: 'default' },
      props: {
        title: 'Making sense of a world running on AI.',
        category: 'HUMAN CURIOSITY. MACHINE INTELLIGENCE.',
      },
    },
    ...(await publishedArticles()).map((entry) => ({
      params: { id: entry.id },
      props: {
        title: entry.data.title,
        category: entry.data.category.toUpperCase(),
      },
    })),
  ];
}
export async function GET({
  props,
}: {
  props: { title: string; category: string };
}) {
  const font = await readFile(
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff',
  );
  const svg = await satori(
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          width: 1200,
          height: 630,
          backgroundColor: '#111413',
          color: '#F0F2EC',
          padding: '56px 65px',
          fontFamily: 'Mono',
        },
      },
      h(
        'div',
        { style: { display: 'flex', fontSize: 27, letterSpacing: -1 } },
        'always in beta',
        h('span', { style: { color: '#B8ED91' } }, '.'),
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 65,
            fontSize: 15,
            color: '#B8ED91',
            letterSpacing: 2,
          },
        },
        props.category,
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 22,
            fontSize: 50,
            lineHeight: 1.25,
            letterSpacing: -2,
            width: 870,
          },
        },
        props.title,
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 'auto',
            borderTop: '1px solid #303630',
            paddingTop: 23,
            color: '#A8B2A7',
            fontSize: 15,
            justifyContent: 'space-between',
          },
        },
        h('span', {}, 'INDEPENDENT PERSPECTIVES / indr.dev'),
        h('span', {}, 'ALWAYS CURIOUS.'),
      ),
      h(
        'svg',
        {
          viewBox: '0 0 100 120',
          width: 118,
          height: 142,
          style: { position: 'absolute', right: 52, bottom: 115 },
        },
        h('path', { d: 'M50 20V7', stroke: '#B8ED91', strokeWidth: 3 }),
        h('circle', { cx: 50, cy: 5, r: 4, fill: '#B8ED91' }),
        h('rect', {
          x: 12,
          y: 20,
          width: 76,
          height: 55,
          rx: 14,
          fill: '#c3cdbd',
          stroke: '#63785b',
          strokeWidth: 2,
        }),
        h('rect', {
          x: 20,
          y: 28,
          width: 60,
          height: 35,
          rx: 9,
          fill: '#1c2820',
        }),
        h('path', {
          d: 'M34 40v8m32-8v8m-23 8h14',
          stroke: '#B8ED91',
          strokeWidth: 4,
          strokeLinecap: 'round',
        }),
        h('rect', {
          x: 28,
          y: 78,
          width: 44,
          height: 31,
          rx: 8,
          fill: '#c3cdbd',
        }),
        h('path', {
          d: 'M22 85l-8 15m64-15 8 15m-48 9v8m24-8v8',
          stroke: '#63785b',
          strokeWidth: 6,
          strokeLinecap: 'round',
        }),
      ),
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Mono', data: font, weight: 400 }],
    },
  );
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
