import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getDictionary,
  isLocale,
  sameAsProfiles,
  type Locale,
} from "@/i18n/dictionaries";
import {
  getArticle,
  getArticles,
  getAllArticleParams,
} from "@/content/articles";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Markdown from "@/components/blog/Markdown";
import { articleFigures } from "@/components/blog/figures";
import TopicLinks from "@/components/blog/TopicLinks";
import { topicPath } from "@/lib/topic-pages";
import DossierTabs, { innerTabs } from "@/components/dossier/DossierTabs";
import DossierLedger from "@/components/dossier/DossierLedger";
import SubscribeForm from "@/components/SubscribeForm";
import { subscribeEnabled } from "@/lib/subscribe";
import { relatedArticles } from "@/lib/related-articles";
import ShareButton from "@/components/blog/ShareButton";

const SITE = "https://jorgegraells.com";

export function generateStaticParams() {
  return getAllArticleParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getArticle(locale, slug);
  if (!article) return {};
  const metaDescription = article.seoDescription || article.description;
  return {
    // El sufijo solo si cabe: Google corta los títulos a partir de ~65 caracteres
    title:
      article.title.length + 16 <= 65
        ? `${article.title} | Jorge Graells`
        : article.title,
    description: metaDescription,
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: {
        es: `/es/blog/${article.slugs.es}`,
        en: `/en/blog/${article.slugs.en}`,
      },
    },
    openGraph: {
      title: article.title,
      description: metaDescription,
      url: `${SITE}/${locale}/blog/${slug}`,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: ["Jorge Graells"],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const article = getArticle(locale, slug);
  if (!article) notFound();

  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const fmtUpdated = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  });
  // Solo se muestra si hubo una edición posterior al día de publicación
  const wasUpdated =
    article.updated.length > 10 &&
    Date.parse(article.updated) - Date.parse(article.published) > 10 * 60_000;
  // Las noticias muestran la hora de publicación, como cualquier medio
  const backHref = article.type !== "news" ? `/${locale}/blog` : locale === "es" ? "/es/noticias" : "/en/news";
  const shownDate =
    article.type === "news" && article.published.length > 10
      ? `${fmtUpdated.format(new Date(article.published))} UTC`
      : fmt.format(new Date(article.date));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": article.type === "news" ? "NewsArticle" : "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: locale,
    keywords: article.tags.join(", "),
    author: {
      "@type": "Person",
      name: "Jorge Graells",
      url: `${SITE}${dict.aboutPage.href}`,
      jobTitle: locale === "es" ? "Ingeniero de software · Industria, IA y ciberseguridad" : "Software engineer · Industry, AI & cybersecurity",
      sameAs: sameAsProfiles,
    },
    publisher: { "@type": "Person", name: "Jorge Graells", url: SITE },
    image: `${SITE}/${locale}/blog/${slug}/opengraph-image`,
    mainEntityOfPage: `${SITE}/${locale}/blog/${slug}`,
  };

  const related = relatedArticles(article, getArticles(locale));
  const shareLabels = { share: dict.blog.share, copied: dict.blog.copied };
  const articleUrl = `${SITE}/${locale}/blog/${slug}`;
  const d = dict.dossier.article;
  const otherLocale: Locale = locale === "es" ? "en" : "es";
  const fmtShort = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // Dos cabeceras y dos pies (arcade y expediente) alrededor de un único
  // cuerpo: el texto del artículo no se duplica en el HTML.
  return (
    <main className="flex-1">
      <div className="theme-arcade">
        <Nav locale={locale as Locale} dict={dict} themeToggle />
      </div>
      <div className="theme-dossier">
        <div className="dx dx-strip">
          <DossierTabs
            locale={locale}
            dict={dict}
            tabs={innerTabs(locale, dict, article.type === "news" ? "news" : "blog")}
            localeHref={`/${otherLocale}/blog/${article.slugs[otherLocale]}`}
          />
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="doc-shell">
        <article className="doc mx-auto w-full max-w-3xl px-6 pb-24 pt-32">
          <div className="theme-arcade">
            <Link
              href={`/${locale}/blog`}
              className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-neon-cyan"
            >
              ← {dict.blog.back}
            </Link>

            <div className="mt-6 flex flex-wrap gap-2">
              {article.type === "news" && (
                <Link
                  href={locale === "es" ? "/es/noticias" : "/en/news"}
                  className="rounded-full bg-neon-pink/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neon-pink"
                >
                  ● {dict.blog.newsBadge}
                </Link>
              )}
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-neon-cyan/50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neon-cyan"
                >
                  {t}
                </span>
              ))}
            </div>
            <TopicLinks locale={locale} dict={dict} ids={article.topics} variant="arcade" className="mt-3" />

            <h1 className="text-gradient neon-text mt-4 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">
              {dict.blog.by}{" "}
              <Link href={dict.aboutPage.href} rel="author" className="text-foreground/80 hover:text-neon-cyan">
                Jorge Graells
              </Link>{" "}
              · {shownDate} · {article.readingMinutes} {dict.blog.minRead}
            </p>
            {wasUpdated && (
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-neon-lime">
                {dict.blog.updated}:{" "}
                <time dateTime={article.updated}>{fmtUpdated.format(new Date(article.updated))} UTC</time>
              </p>
            )}

            <p className="mt-8 border-l-2 border-neon-cyan/50 pl-4 text-lg leading-relaxed text-foreground/90">
              {article.description}
            </p>
          </div>

          <div className="theme-dossier">
            <div className="dx-fh dx-lab">
              <span>
                {dict.dossier.file} · {d.section}
              </span>
              <Link href={backHref}>{article.type === "news" ? d.backNews : d.back}</Link>
            </div>
            {article.type === "news" && (
              <div className="dx-stamp dx-stamp--recv" aria-hidden="true">
                {d.received}
                <small>{fmtShort.format(new Date(article.published))}</small>
              </div>
            )}
            <p className="dx-doc-title dx-h1" role="heading" aria-level={1}>{article.title}</p>
            <dl className="dx-fields dx-doc-fields">
              <dt className="dx-lab">{d.fields.type}</dt>
              <dd className="dx-f-sep">
                {article.type === "news" ? (
                  <Link href={locale === "es" ? "/es/noticias" : "/en/news"}>{d.news}</Link>
                ) : (
                  d.guide
                )}
              </dd>
              <dt className="dx-lab">{d.fields.author}</dt>
              <dd>
                <Link href={dict.aboutPage.href} rel="author">
                  Jorge Graells
                </Link>
              </dd>
              <dt className="dx-lab">{d.fields.date}</dt>
              <dd className="dx-f-date dx-f-sep">
                <time dateTime={article.published}>
                  <span className="dx-f-long">{shownDate}</span>
                  <span className="dx-f-short">{fmtShort.format(new Date(article.published))}</span>
                </time>
              </dd>
              {wasUpdated && (
                <>
                  <dt className="dx-lab dx-f-updated">{d.fields.updated}</dt>
                  <dd className="dx-f-updated">
                    <time dateTime={article.updated}>
                      <span className="dx-f-long">{fmtUpdated.format(new Date(article.updated))} UTC</span>
                      <span className="dx-f-short">{fmtShort.format(new Date(article.updated))}</span>
                    </time>
                  </dd>
                </>
              )}
              <dt className="dx-lab">{d.fields.reading}</dt>
              <dd className="dx-f-read">
                {article.readingMinutes} {dict.blog.minRead}
              </dd>
              <dt className="dx-lab">{dict.topics.label}</dt>
              <dd className="dx-f-topics dx-topics">
                {article.topics.map((id, i) => (
                  <span key={id}>
                    {i > 0 && ", "}
                    <Link href={topicPath(locale, id)}>{dict.topics.items[id].name}</Link>
                  </span>
                ))}
              </dd>
              <dt className="dx-lab">{d.fields.subjects}</dt>
              <dd className="dx-f-tags">{article.tags.join(", ")}</dd>
            </dl>
            <p className="dx-lab dx-graph" style={{ margin: "0 0 4px" }}>
              {d.summary}
            </p>
            <p className="dx-resumen">{article.description}</p>
          </div>

          <div className="md mt-6">
            <Markdown figures={articleFigures(dict)}>{article.body}</Markdown>
          </div>

          {/* Final: compartir, seguir leyendo lo relacionado y, después, el boletín */}
          <div className="theme-arcade">
            <hr className="mt-14 border-white/10" />
            <ShareButton
              title={article.title}
              url={articleUrl}
              labels={shareLabels}
              className="mt-8 rounded-full border border-neon-cyan/60 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-neon-cyan transition-colors hover:bg-neon-cyan/10"
            />

            {related.length > 0 && (
              <section className="mt-12">
                <h2 className="font-mono text-xs uppercase tracking-widest text-neon-pink">{dict.blog.related}</h2>
                <ul className="mt-4 grid gap-3">
                  {related.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/${locale}/blog/${a.slug}`}
                        className="hud-panel clip-corner block p-4 transition-transform hover:-translate-y-0.5 sm:p-5"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                          {a.type === "news" && <span className="text-neon-pink">● {dict.blog.newsBadge} · </span>}
                          <time dateTime={a.published}>{fmtShort.format(new Date(a.published))}</time>
                        </p>
                        <p className="mt-1 font-bold leading-snug text-foreground">{a.title}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {subscribeEnabled && <SubscribeForm locale={locale as Locale} dict={{ subscribe: dict.subscribe, privacy: { href: dict.privacy.href, title: dict.privacy.title } }} variant="arcade" />}

            <Link
              href={`/${locale}/blog`}
              className="mt-10 inline-block font-mono text-xs uppercase tracking-widest text-neon-cyan hover:underline"
            >
              ← {dict.blog.back}
            </Link>
          </div>

          <div className="theme-dossier">
            <p style={{ margin: "28px 0 0" }}>
              <ShareButton title={article.title} url={articleUrl} labels={shareLabels} className="dx-btn" />
            </p>
            {related.length > 0 && (
              <>
                <h2 className="dx-ledger-h">{d.related}</h2>
                <DossierLedger articles={related} locale={locale} dict={dict} />
              </>
            )}
            {subscribeEnabled && <SubscribeForm locale={locale as Locale} dict={{ subscribe: dict.subscribe, privacy: { href: dict.privacy.href, title: dict.privacy.title } }} variant="dossier" />}
            <div className="dx-ff dx-lab">
              <span>{d.end}</span>
              <Link href={backHref}>{article.type === "news" ? d.backNews : d.back}</Link>
            </div>
          </div>
        </article>
      </div>
      <div className="theme-arcade">
        <Footer dict={dict} />
      </div>
    </main>
  );
}
