import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { pagePath } from "@/lib/pagination";

/** Enlaces "Más recientes / Ver más" al pie de un listado. No pinta nada si solo
 *  hay una página. */
export default function Pager({
  base,
  locale,
  page,
  pages,
  dict,
  variant,
}: {
  base: string;
  locale: Locale;
  page: number;
  pages: number;
  dict: Dictionary;
  variant: "arcade" | "dossier";
}) {
  if (pages <= 1) return null;
  const t = dict.pager;
  const newer = page > 1 ? pagePath(base, locale, page - 1) : null;
  const older = page < pages ? pagePath(base, locale, page + 1) : null;
  const where = `${t.page} ${page} ${t.of} ${pages}`;

  if (variant === "dossier") {
    return (
      <nav className="dx-topics dx-lab" aria-label={t.label}>
        {newer && <Link href={newer}>← {t.newer}</Link>}
        {newer && " · "}
        <span>{where}</span>
        {older && " · "}
        {older && <Link href={older}>{t.older} →</Link>}
      </nav>
    );
  }
  return (
    <nav
      aria-label={t.label}
      className="mt-12 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest"
    >
      {newer ? (
        <Link href={newer} className="text-neon-cyan hover:underline">← {t.newer}</Link>
      ) : (
        <span />
      )}
      <span className="text-muted">{where}</span>
      {older ? (
        <Link href={older} className="text-neon-lime hover:underline">{t.older} →</Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
