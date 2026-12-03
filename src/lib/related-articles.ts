import type { Article } from "@/content/articles";

/** Artículos para "Sigue la historia" al final de cada artículo: los más
 *  cercanos al actual, no los más recientes de la web. Cuenta los enlaces
 *  entre los dos (en cualquier sentido), las etiquetas y los temas en común;
 *  a igualdad, gana el más reciente. Si ninguno se parece, salen los últimos. */

const LINKED = 6;
const SHARED_TAG = 3;
const SHARED_TOPIC = 1;

function links(from: Article, to: Article): boolean {
  return from.body.includes(`/blog/${to.slug})`) || from.body.includes(`/blog/${to.slug}#`);
}

function score(current: Article, other: Article, tags: Set<string>): number {
  let s = 0;
  if (links(current, other) || links(other, current)) s += LINKED;
  for (const t of other.tags) if (tags.has(t.toLowerCase())) s += SHARED_TAG;
  for (const id of other.topics) if (current.topics.includes(id)) s += SHARED_TOPIC;
  return s;
}

export function relatedArticles(current: Article, all: Article[], limit = 4): Article[] {
  const tags = new Set(current.tags.map((t) => t.toLowerCase()));
  return all
    .filter((a) => a.slug !== current.slug)
    .map((a) => ({ a, s: score(current, a, tags) }))
    .sort((x, y) => y.s - x.s || y.a.published.localeCompare(x.a.published))
    .slice(0, limit)
    .map(({ a }) => a);
}
