import { notFound } from "next/navigation";
import NewsIndex, { newsArticles, newsMetadata } from "@/components/blog/NewsIndex";
import { extraPages, parsePage } from "@/lib/pagination";

// Páginas 2..N de noticias en inglés: /en/news/page/<n>
export function generateStaticParams() {
  return extraPages(newsArticles("en").length).map((page) => ({ locale: "en", page }));
}

type Props = { params: Promise<{ locale: string; page: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "en" ? parsePage(page, newsArticles("en").length) : undefined;
  return n ? newsMetadata("en", n) : {};
}

export default async function NewsPagedPage({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "en" ? parsePage(page, newsArticles("en").length) : undefined;
  if (!n) notFound();
  return <NewsIndex locale="en" page={n} />;
}
