import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { getArticles } from "@/content/articles";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DossierTabs, { innerTabs } from "@/components/dossier/DossierTabs";
import DossierFolio from "@/components/dossier/DossierFolio";
import DossierLedger from "@/components/dossier/DossierLedger";
import ArticleCard from "@/components/blog/ArticleCard";
import TopicLinks from "@/components/blog/TopicLinks";
import Pager from "@/components/blog/Pager";
import { pageCount, pagePath, slicePage } from "@/lib/pagination";

const SITE = "https://jorgegraells.com";
const NEON = ["#22d3ee", "#a855f7", "#ff3d9a", "#c6ff2e"];

/** Guías (las noticias tienen su propia sección). */
export function blogArticles(locale: Locale) {
  return getArticles(locale).filter((a) => a.type !== "news");
}

export function blogMetadata(locale: Locale, page = 1): Metadata {
  const isEs = locale === "es";
  const other: Locale = isEs ? "en" : "es";
  const suffix = page > 1 ? ` · ${getDictionary(locale).pager.page} ${page}` : "";
  const title = (isEs ? "Artículos sobre IA y ciberseguridad" : "Articles on AI and cybersecurity") + suffix + " | Jorge Graells";
  const description = isEs
    ? "Artículos de Jorge Graells sobre inteligencia artificial, ciberseguridad para empresas y posicionamiento en buscadores e IAs (GEO)."
    : "Articles by Jorge Graells on artificial intelligence, cybersecurity for businesses and visibility in search engines and AI answers (GEO).";
  const path = pagePath(`/${locale}/blog`, locale, page);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { [locale]: path, [other]: pagePath(`/${other}/blog`, other, page) },
    },
    openGraph: { title, description, url: `${SITE}${path}`, type: "website", images: [`${SITE}/og.jpg`] },
  };
}

export default function BlogIndex({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const dict = getDictionary(locale);
  const all = blogArticles(locale);
  const pages = pageCount(all.length);
  const guides = slicePage(all, page);
  const base = `/${locale}/blog`;
  const otherLocale: Locale = locale === "es" ? "en" : "es";

  return (
    <main className="flex-1">
      <div className="theme-arcade">
        <Nav locale={locale} dict={dict} themeToggle />
        <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-32">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-neon-cyan">
            <span className="text-neon-pink">◢</span> {dict.blog.tag}
          </p>
          <h1 className="text-gradient neon-text mt-3 text-5xl font-black uppercase tracking-tight sm:text-6xl">
            {dict.blog.title}
          </h1>
          <p className="mt-3 font-mono text-sm uppercase tracking-widest text-muted">
            {dict.blog.subtitle}
          </p>
          <TopicLinks locale={locale} dict={dict} variant="arcade" className="mt-4" />

          {guides.length === 0 ? (
            <p className="mt-12 text-muted">{dict.blog.empty}</p>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {guides.map((a, i) => (
                <ArticleCard
                  key={a.slug}
                  article={a}
                  locale={locale}
                  dict={dict}
                  color={NEON[i % NEON.length]}
                />
              ))}
            </div>
          )}
          <Pager base={base} locale={locale} page={page} pages={pages} dict={dict} variant="arcade" />
        </section>
        <Footer dict={dict} subscribe={locale} />
      </div>

      <div className="theme-dossier">
        <div className="dx">
          <DossierTabs
            locale={locale}
            dict={dict}
            tabs={innerTabs(locale, dict, "blog")}
            localeHref={pagePath(`/${otherLocale}/blog`, otherLocale, page)}
          />
          <DossierFolio
            head={`${dict.dossier.file} · ${dict.dossier.ledger.blogSection}`}
            folio={`${all.length} ${dict.dossier.ledger.entries}`}
            foot={dict.dossier.ledger.footer}
          >
            <p className="dx-h1" role="heading" aria-level={1}>{dict.dossier.ledger.blogSection}</p>
            <p className="dx-resumen">{dict.blog.subtitle}</p>
            <TopicLinks locale={locale} dict={dict} variant="dossier" />
            <DossierLedger articles={guides} locale={locale} dict={dict} />
            <Pager base={base} locale={locale} page={page} pages={pages} dict={dict} variant="dossier" />
          </DossierFolio>
        </div>
      </div>
    </main>
  );
}
