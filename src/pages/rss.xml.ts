import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { guide } from '../data/guide';
import { SITE } from '../data/site';

export function GET(context: APIContext) {
  return rss({
    title: 'Guide di Foglio Pratico',
    description: 'Guide in italiano su Excel e Fogli Google: errori, formule e casi pratici.',
    site: context.site ?? SITE.url,
    items: guide.map((voce) => ({
      title: voce.h1,
      description: voce.description,
      link: `/guide/${voce.slug}/`,
      pubDate: new Date(voce.data),
    })),
    customData: '<language>it</language>',
  });
}
