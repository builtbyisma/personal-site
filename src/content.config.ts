import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    description: z.string(),
    locale: z.enum(["es", "en"]),
    category: z.string(),
    tags: z.array(z.string()),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    accent: z
      .enum(["vermilion", "violet", "lime", "yellow", "cream"])
      .default("cream"),
    badge: z.string().optional(),
    award: z.string().optional(),
    role: z.string(),
    status: z.string(),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
  }),
});

export const collections = { projects };
