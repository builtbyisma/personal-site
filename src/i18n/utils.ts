import { en } from "./en";
import { type Dictionary, es } from "./es";

export type Locale = "es" | "en";

export const defaultLocale: Locale = "es";
export const locales: Locale[] = ["es", "en"];

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return "en";
  }
  return "es";
}

export type RouteKey = "home" | "projects" | "about" | "contact";

const routeMap: Record<RouteKey, Record<Locale, string>> = {
  home: { es: "/", en: "/en/" },
  projects: { es: "/proyectos/", en: "/en/projects/" },
  about: { es: "/sobre-mi/", en: "/en/about/" },
  contact: { es: "/contacto/", en: "/en/contact/" },
};

export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  return routeMap[route][locale];
}

export function getProjectPath(slug: string, locale: Locale): string {
  return locale === "en" ? `/en/projects/${slug}/` : `/proyectos/${slug}/`;
}

/**
 * Translates any known path in the site to its counterpart in the target locale.
 */
export function getAlternatePath(
  pathname: string,
  targetLocale: Locale,
): string {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;

  if (normalized === "/" || normalized === "/en/") {
    return routeMap.home[targetLocale];
  }
  if (normalized === "/sobre-mi/" || normalized === "/en/about/") {
    return routeMap.about[targetLocale];
  }
  if (normalized === "/contacto/" || normalized === "/en/contact/") {
    return routeMap.contact[targetLocale];
  }
  if (normalized === "/proyectos/" || normalized === "/en/projects/") {
    return routeMap.projects[targetLocale];
  }

  const esProjectMatch = normalized.match(/^\/proyectos\/([^/]+)\/$/);
  if (esProjectMatch) {
    return getProjectPath(esProjectMatch[1], targetLocale);
  }

  const enProjectMatch = normalized.match(/^\/en\/projects\/([^/]+)\/$/);
  if (enProjectMatch) {
    return getProjectPath(enProjectMatch[1], targetLocale);
  }

  return routeMap.home[targetLocale];
}
