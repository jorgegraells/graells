import type { Metadata } from "next";
import { Courier_Prime, Geist, Geist_Mono, Science_Gothic, UnifrakturMaguntia } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import {
  locales,
  isLocale,
  getDictionary,
  sameAsProfiles,
  siteLinks,
  type Locale,
} from "@/i18n/dictionaries";
import { THEME_SCRIPT } from "@/components/theme/theme";
import ThemeKeeper from "@/components/theme/ThemeKeeper";
import SiteAnalytics from "@/components/SiteAnalytics";
import "../globals.css";
import "../dossier.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Tipografías del modo claro (expediente). Redaction aún no está en next/font/google:
// se sirve desde @fontsource (OFL). El grado 35 imita una copia de varias generaciones.
const redaction = localFont({
  variable: "--font-redaction",
  src: [
    { path: "../../../node_modules/@fontsource/redaction/files/redaction-latin-400-normal.woff2", weight: "400" },
    { path: "../../../node_modules/@fontsource/redaction/files/redaction-latin-700-normal.woff2", weight: "700" },
  ],
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const redaction35 = localFont({
  variable: "--font-redaction-35",
  src: [{ path: "../../../node_modules/@fontsource/redaction-35/files/redaction-35-latin-400-normal.woff2", weight: "400" }],
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const scienceGothic = Science_Gothic({
  variable: "--font-science",
  subsets: ["latin"],
  axes: ["wdth"],
  preload: false,
  // next/font no tiene métricas de Science Gothic para generar el fallback
  adjustFontFallback: false,
});

// Etiquetas del expediente, a máquina de escribir
const courierPrime = Courier_Prime({
  variable: "--font-typewriter",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
  // next/font no tiene métricas de Courier Prime para generar el fallback
  adjustFontFallback: false,
});

// Cabecera de las portadas de noticias, en gótica de periódico
const masthead = UnifrakturMaguntia({
  variable: "--font-masthead",
  subsets: ["latin"],
  weight: "400",
  preload: false,
  adjustFontFallback: false,
});

const SITE = "https://jorgegraells.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  const title = isEs
    ? "Jorge Graells | Ingeniero de software · Industria, IA y ciberseguridad"
    : "Jorge Graells | Software engineer · Industry, AI & cybersecurity";
  const description = isEs
    ? "Ingeniero de software especializado en industria, IA y ciberseguridad. IA aplicada a empresas (RAG, agentes, LLMs), formación en ciberseguridad e IA y un mundo 3D jugable."
    : "Software engineer specialising in industry, AI and cybersecurity. Applied AI for businesses (RAG, agents, LLMs), cybersecurity and AI training, and a playable 3D world.";

  return {
    metadataBase: new URL(SITE),
    title,
    description,
    keywords: isEs
      ? [
          "Jorge Graells",
          "Graells",
          "ingeniero IA",
          "ingeniero de inteligencia artificial",
          "desarrollador full-stack",
          "contratar desarrollador IA",
          "desarrollo de software con IA",
          "RAG",
          "agentes IA",
          "LLM",
          "Next.js",
          "España",
        ]
      : [
          "Jorge Graells",
          "Graells",
          "AI engineer",
          "artificial intelligence engineer",
          "full-stack developer",
          "hire AI developer",
          "AI software development",
          "RAG",
          "AI agents",
          "LLM",
          "Next.js",
          "Spain",
        ],
    authors: [{ name: "Jorge Graells", url: SITE }],
    creator: "Jorge Graells",
    verification: {
      google: "XEnp1fS5vMfANKqkk72g2EPt0XwEGjZdiIZbrPpBtdY",
    },
    // En la etiqueta genérica (no solo en googlebot) para que Bing y los demás
    // también usen la imagen grande y el fragmento completo
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    alternates: {
      canonical: `/${locale}`,
      // La raíz redirige según el idioma del navegador: es la versión por defecto
      languages: { es: "/es", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title,
      description,
      url: `${SITE}/${locale}`,
      siteName: "Jorge Graells",
      locale: isEs ? "es_ES" : "en_US",
      type: "profile",
      images: [
        {
          url: `${SITE}/og.jpg`,
          width: 1200,
          height: 630,
          alt: "Jorge Graells, ingeniero de software · industria, IA y ciberseguridad",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE}/og.jpg`],
    },
  };
}

/** JSON-LD: Person + WebSite + proyectos. Refleja el contenido visible de la
 *  página (regla de Google) y da a los buscadores/IA la entidad "Jorge Graells". */
function buildJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  const isEs = locale === "es";

  const person = {
    "@type": "Person",
    "@id": `${SITE}/#jorge`,
    name: "Jorge Graells",
    alternateName: "Graells",
    jobTitle: isEs
      ? "Ingeniero de software · Industria, IA y ciberseguridad"
      : "Software engineer · Industry, AI & cybersecurity",
    description: dict.about.paragraphs[0],
    url: SITE,
    mainEntityOfPage: `${SITE}${dict.aboutPage.href}`,
    image: `${SITE}/jorge-graells.webp`,
    email: `mailto:${siteLinks.email}`,
    sameAs: sameAsProfiles,
    nationality: { "@type": "Country", name: isEs ? "España" : "Spain" },
    knowsAbout: [
      "Artificial Intelligence",
      "LLM",
      "RAG",
      "AI agents",
      "Full-stack development",
      "Next.js",
      "React",
      "TypeScript",
      "C++",
      "Cybersecurity",
      "EU Cyber Resilience Act",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: SITE,
    name: "Jorge Graells",
    inLanguage: isEs ? "es" : "en",
    author: { "@id": `${SITE}/#jorge` },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${SITE}/${locale}#page`,
    url: `${SITE}/${locale}`,
    mainEntity: { "@id": `${SITE}/#jorge` },
    isPartOf: { "@id": `${SITE}/#website` },
  };

  const projects = {
    "@type": "ItemList",
    "@id": `${SITE}/${locale}#projects`,
    name: dict.projects.title,
    itemListElement: dict.projects.items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.name,
        description: p.description,
        creator: { "@id": `${SITE}/#jorge` },
        ...(p.links?.[0] ? { url: p.links[0].href } : {}),
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage, projects],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale satisfies Locale}
      className={`${geistSans.variable} ${geistMono.variable} ${redaction.variable} ${redaction35.variable} ${scienceGothic.variable} ${courierPrime.variable} ${masthead.variable} h-full antialiased`}
      // THEME_SCRIPT fija data-theme antes de hidratar
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Aquí y no en metadata.alternates: cada página define los suyos y lo pisaría */}
        <link rel="alternate" type="application/rss+xml" title={dict.feed.title} href={dict.feed.href} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(locale)),
          }}
        />
        {children}
        <ThemeKeeper key={locale} />
        <SiteAnalytics />
      </body>
    </html>
  );
}
