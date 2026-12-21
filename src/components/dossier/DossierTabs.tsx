import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import ThemeToggle from "@/components/theme/ThemeToggle";
import LocaleSwitch from "@/components/LocaleSwitch";

export type DossierTab = { href: string; label: string; current?: boolean };

/** Pestañas de carpeta del expediente, fijas arriba, con idioma y cambio de modo */
export default function DossierTabs({
  locale,
  dict,
  tabs,
  localeHref,
}: {
  locale: Locale;
  dict: Dictionary;
  tabs: DossierTab[];
  /** Misma página en el otro idioma (por defecto, su portada) */
  localeHref?: string;
}) {
  const t = dict.dossier;
  const otherLocale: Locale = locale === "es" ? "en" : "es";
  return (
    <nav className="dx-tabs dx-lab" aria-label={t.file}>
      <div className="dx-tablist">
        {tabs.map((tab) =>
          tab.href.startsWith("#") ? (
            <a key={tab.href} href={tab.href} aria-current={tab.current ? "page" : undefined}>
              {tab.label}
            </a>
          ) : (
            <Link key={tab.href} href={tab.href} aria-current={tab.current ? "page" : undefined}>
              {tab.label}
            </Link>
          ),
        )}
      </div>
      <div className="dx-tools">
        <span className="dx-cls">{t.classification}</span>
        <LocaleSwitch to={otherLocale} fallback={localeHref ?? `/${otherLocale}`} className="dx-tool" ariaLabel={t.switchLocale}>
          {otherLocale}
        </LocaleSwitch>
        <ThemeToggle to="arcade" dict={{ theme: dict.theme }} className="dx-tool" />
      </div>
    </nav>
  );
}

/** Pestañas de las páginas interiores (blog, noticias, artículos…) */
export function innerTabs(
  locale: Locale,
  dict: Dictionary,
  current?: "home" | "blog" | "news" | "training" | "newsletter",
): DossierTab[] {
  const p = dict.dossier.pages;
  return [
    { href: `/${locale}`, label: p.home, current: current === "home" },
    { href: `/${locale}/blog`, label: p.blog, current: current === "blog" },
    { href: locale === "es" ? "/es/noticias" : "/en/news", label: p.news, current: current === "news" },
    { href: `/${locale}/training`, label: p.training, current: current === "training" },
    { href: dict.newsletterPage.href, label: p.newsletter, current: current === "newsletter" },
    { href: `/${locale}#dx-close`, label: p.contact },
  ];
}
