import type { Dictionary, Locale, NavDict } from "@/i18n/dictionaries";
import NavClient from "@/components/NavClient";

/** Envoltorio de servidor: el menú es de cliente y todo lo que recibe se serializa
 *  en cada página, así que aquí se recorta el diccionario a lo que usa. */
export default function Nav({
  locale,
  dict,
  themeToggle = false,
}: {
  locale: Locale;
  dict: Dictionary;
  /** Solo en páginas que ya tienen versión expediente (modo claro) */
  themeToggle?: boolean;
}) {
  const slim: NavDict = {
    nav: dict.nav,
    theme: dict.theme,
    aboutHref: dict.aboutPage.href,
    newsletterHref: dict.newsletterPage.href,
  };
  return <NavClient locale={locale} dict={slim} themeToggle={themeToggle} />;
}
