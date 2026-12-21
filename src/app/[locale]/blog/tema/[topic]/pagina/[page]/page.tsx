import { notFound } from "next/navigation";
import TopicIndex, { topicArticles, topicMetadata } from "@/components/blog/TopicIndex";
import { topicFromSlug, topicParams } from "@/lib/topic-pages";
import { extraPages, parsePage } from "@/lib/pagination";

// Páginas 2..N de un tema en castellano: /es/blog/tema/<slug>/pagina/<n>
export function generateStaticParams() {
  return topicParams("es").flatMap(({ locale, topic }) => {
    const id = topicFromSlug("es", topic);
    return id ? extraPages(topicArticles("es", id).length).map((page) => ({ locale, topic, page })) : [];
  });
}

type Props = { params: Promise<{ locale: string; topic: string; page: string }> };

async function resolve({ params }: Props) {
  const { locale, topic, page } = await params;
  const id = locale === "es" ? topicFromSlug("es", topic) : undefined;
  const n = id ? parsePage(page, topicArticles("es", id).length) : undefined;
  return id && n ? { id, n } : undefined;
}

export async function generateMetadata(props: Props) {
  const r = await resolve(props);
  return r ? topicMetadata("es", r.id, r.n) : {};
}

export default async function TopicPagedPage(props: Props) {
  const r = await resolve(props);
  if (!r) notFound();
  return <TopicIndex locale="es" id={r.id} page={r.n} />;
}
