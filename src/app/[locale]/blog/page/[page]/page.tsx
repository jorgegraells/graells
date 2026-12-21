import { notFound } from "next/navigation";
import BlogIndex, { blogArticles, blogMetadata } from "@/components/blog/BlogIndex";
import { extraPages, parsePage } from "@/lib/pagination";

// Páginas 2..N del blog en inglés: /en/blog/page/<n>
export function generateStaticParams() {
  return extraPages(blogArticles("en").length).map((page) => ({ locale: "en", page }));
}

type Props = { params: Promise<{ locale: string; page: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "en" ? parsePage(page, blogArticles("en").length) : undefined;
  return n ? blogMetadata("en", n) : {};
}

export default async function BlogPagedPage({ params }: Props) {
  const { locale, page } = await params;
  const n = locale === "en" ? parsePage(page, blogArticles("en").length) : undefined;
  if (!n) notFound();
  return <BlogIndex locale="en" page={n} />;
}
