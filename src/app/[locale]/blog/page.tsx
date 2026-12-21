import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/dictionaries";
import BlogIndex, { blogMetadata } from "@/components/blog/BlogIndex";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? blogMetadata(locale) : {};
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BlogIndex locale={locale} />;
}
