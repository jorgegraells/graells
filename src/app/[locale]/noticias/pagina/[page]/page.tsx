import { notFound } from "next/navigation";
import NewsIndex, { newsArticles, newsMetadata } from "@/components/blog/NewsIndex";
import { extraPages, parsePage } from "@/lib/pagination";

// Páginas 2..N de noticias en castellano: /es/noticias/pagina/<n>
export function generateStaticParams() {
  return extraPages(newsArticles("es").length).map((page) => ({ locale: "es", page }));
}

type Props = { params: Promise<{ locale: string; page: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "es" ? parsePage(page, newsArticles("es").length) : undefined;
  return n ? newsMetadata("es", n) : {};
}

export default async function NewsPagedPage({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "es" ? parsePage(page, newsArticles("es").length) : undefined;
  if (!n) notFound();
  return <NewsIndex locale="es" page={n} />;
}
