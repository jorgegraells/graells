import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { getArticles } from "@/content/articles";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/blog/ArticleCard";
import TopicLinks from "@/components/blog/TopicLinks";
import DossierTabs, { innerTabs } from "@/components/dossier/DossierTabs";
import DossierFolio from "@/components/dossier/DossierFolio";
import DossierNewspaper from "@/components/dossier/DossierNewspaper";
import SubscribeForm from "@/components/SubscribeForm";
import { subscribeEnabled } from "@/lib/subscribe";
import Pager from "@/components/blog/Pager";
import { pageCount, pagePath, slicePage } from "@/lib/pagination";

/** Página "Noticias": solo los artículos marcados como noticia, del más
 *  reciente al más antiguo. Vive en /es/noticias y /en/news (la URL de cada
 *  noticia sigue en /blog/<slug>). */

const SITE = "https://jorgegraells.com";
const NEON = ["#ff3d9a", "#22d3ee", "#a855f7", "#c6ff2e"];
export const NEWS_PATH: Record<Locale, string> = { es: "/es/noticias", en: "/en/news" };

/** Noticias publicadas de un idioma, de la más reciente a la más antigua. */
export function newsArticles(locale: Locale) {
  return getArticles(locale)
    .filter((a) => a.type === "news")
    .sort((a, b) => b.published.localeCompare(a.published));
}

export function newsMetadata(locale: Locale, page = 1): Metadata {
  const isEs = locale === "es";
  const suffix = page > 1 ? ` · ${getDictionary(locale).pager.page} ${page}` : "";
  const title = (isEs ? "Noticias de ciberseguridad e IA" : "Cybersecurity and AI news") + suffix + " | Jorge Graells";
  const other: Locale = isEs ? "en" : "es";
  const path = pagePath(NEWS_PATH[locale], locale, page);
  const description = isEs
    ? "Noticias de ciberseguridad e inteligencia artificial: qué ha pasado, con fuentes oficiales, y qué deben hacer personas y empresas."
    : "Cybersecurity and artificial intelligence news: what happened, with official sources, and what people and companies should do.";
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { [locale]: path, [other]: pagePath(NEWS_PATH[other], other, page) },
    },
    openGraph: { title, description, url: `${SITE}${path}`, type: "website", images: [`${SITE}/og.jpg`] },
  };
}

export default function NewsIndex({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const dict = getDictionary(locale);
  const all = newsArticles(locale);
  const pages = pageCount(all.length);
  const news = slicePage(all, page);
  const otherLocale: Locale = locale === "es" ? "en" : "es";

  return (
    <main className="flex-1">
      <div className="theme-arcade">
        <Nav locale={locale} dict={dict} themeToggle />
      <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-32">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-neon-pink">
          ● {dict.news.tag}
        </p>
        <h1 className="text-gradient neon-text mt-3 text-5xl font-black uppercase tracking-tight sm:text-6xl">
          {dict.news.title}
        </h1>
        <p className="mt-3 font-mono text-sm uppercase tracking-widest text-muted">
          {dict.news.subtitle}
        </p>
        <TopicLinks locale={locale} dict={dict} variant="arcade" className="mt-4" />
        {news.length === 0 ? (
          <p className="mt-12 text-muted">{dict.news.empty}</p>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {news.map((a, i) => (
              <ArticleCard key={a.slug} article={a} locale={locale} dict={dict} color={NEON[i % NEON.length]} />
            ))}
          </div>
        )}
        <Pager base={NEWS_PATH[locale]} locale={locale} page={page} pages={pages} dict={dict} variant="arcade" />
        {subscribeEnabled && (
          <div className="mx-auto max-w-3xl">
            <SubscribeForm locale={locale} dict={{ subscribe: dict.subscribe, privacy: { href: dict.privacy.href, title: dict.privacy.title } }} variant="arcade" />
          </div>
        )}
      </section>
        <Footer dict={dict} />
      </div>

      <div className="theme-dossier">
        <div className="dx">
          <DossierTabs
            locale={locale}
            dict={dict}
            tabs={innerTabs(locale, dict, "news")}
            localeHref={pagePath(NEWS_PATH[otherLocale], otherLocale, page)}
          />
          <DossierFolio
            head={`${dict.dossier.file} · ${dict.dossier.ledger.newsSection}`}
            folio={`${all.length} ${dict.dossier.ledger.entries}`}
            foot={dict.dossier.ledger.footer}
          >
            <p className="dx-h1" role="heading" aria-level={1}>{dict.news.title}</p>
            <p className="dx-resumen">{dict.news.subtitle}</p>
            <TopicLinks locale={locale} dict={dict} variant="dossier" />
            {news.length === 0 && <p>{dict.news.empty}</p>}
            {subscribeEnabled && <SubscribeForm locale={locale} dict={{ subscribe: dict.subscribe, privacy: { href: dict.privacy.href, title: dict.privacy.title } }} variant="dossier" />}
          </DossierFolio>
          {news.length > 0 && <DossierNewspaper articles={news} locale={locale} dict={dict} />}
          <Pager base={NEWS_PATH[locale]} locale={locale} page={page} pages={pages} dict={dict} variant="dossier" />
        </div>
      </div>
    </main>
  );
}
