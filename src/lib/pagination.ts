import type { Locale } from "@/i18n/dictionaries";

/** Los listados (blog, noticias, temas) se sirven por páginas para que ninguna
 *  página pese cientos de KB: la primera vive en la dirección de siempre y las
 *  siguientes en <base>/pagina/2 (castellano) o <base>/page/2 (inglés). */
export const PAGE_SIZE = 20;

export const PAGE_SEGMENT: Record<Locale, string> = { es: "pagina", en: "page" };

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function slicePage<T>(items: T[], page: number): T[] {
  return items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

export function pagePath(base: string, locale: Locale, page: number): string {
  return page <= 1 ? base : `${base}/${PAGE_SEGMENT[locale]}/${page}`;
}

/** Número de página a partir del tramo de la dirección; undefined si no es válido
 *  (la 1 tampoco vale aquí: su dirección es la base, sin número). */
export function parsePage(raw: string, total: number): number | undefined {
  if (!/^[1-9][0-9]*$/.test(raw)) return undefined;
  const n = Number(raw);
  return n >= 2 && n <= pageCount(total) ? n : undefined;
}

/** Páginas 2..N como parámetros estáticos. */
export function extraPages(total: number): string[] {
  return Array.from({ length: pageCount(total) - 1 }, (_, i) => String(i + 2));
}
