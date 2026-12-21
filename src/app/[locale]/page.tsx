import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n/dictionaries";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import TrainingTeaser from "@/components/TrainingTeaser";
import BlogTeaser from "@/components/BlogTeaser";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import DossierHome from "@/components/dossier/DossierHome";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  // Dos temáticas con el mismo contenido: arcade (oscuro) y expediente (claro).
  // Se pintan las dos y el CSS muestra la de <html data-theme>, sin parpadeo.
  return (
    <main className="flex-1">
      <div className="theme-arcade">
        <Nav locale={locale} dict={dict} themeToggle />
        <Hero locale={locale} dict={{ hero: dict.hero }} />
        <About dict={dict} />
        <Projects dict={{ projects: dict.projects }} />
        <Skills dict={{ skills: dict.skills }} />
        <Journey dict={dict} />
        <TrainingTeaser locale={locale} dict={dict} />
        <BlogTeaser locale={locale} dict={dict} />
        <Contact dict={dict} />
        <Footer dict={dict} subscribe={locale} />
      </div>
      <div className="theme-dossier">
        <DossierHome locale={locale} dict={dict} />
      </div>
    </main>
  );
}
