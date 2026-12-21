import { notFound } from "next/navigation";
import BlogIndex, { blogArticles, blogMetadata } from "@/components/blog/BlogIndex";
import { extraPages, parsePage } from "@/lib/pagination";

// Páginas 2..N del blog en castellano: /es/blog/pagina/<n>
export function generateStaticParams() {
  return extraPages(blogArticles("es").length).map((page) => ({ locale: "es", page }));
}

type Props = { params: Promise<{ locale: string; page: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "es" ? parsePage(page, blogArticles("es").length) : undefined;
  return n ? blogMetadata("es", n) : {};
}

export default async function BlogPagedPage({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "es" ? parsePage(page, blogArticles("es").length) : undefined;
  if (!n) notFound();
  return <BlogIndex locale="es" page={n} />;
}
