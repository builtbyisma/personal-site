import { type CollectionEntry, getCollection } from "astro:content";
import type { Locale } from "@/i18n/utils";

export type ProjectEntry = CollectionEntry<"projects">;

export function getProjectSlug(entry: ProjectEntry): string {
  return entry.id.replace(/^(es|en)\//, "").replace(/\.(md|mdx)$/, "");
}

export async function getProjectsByLocale(
  locale: Locale,
): Promise<ProjectEntry[]> {
  const entries = await getCollection(
    "projects",
    ({ data }) => data.locale === locale,
  );
  return entries.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export async function getFeaturedProjects(
  locale: Locale,
): Promise<ProjectEntry[]> {
  const entries = await getProjectsByLocale(locale);
  return entries.filter((entry) => entry.data.featured);
}
