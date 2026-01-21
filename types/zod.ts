import { z } from "zod";

export const PageContentSchema = z.object({
  title: z.string(),
  intro: z.string(),
  description: z.string(),
});

export const GeneratedPageSchema = z.object({
  city: z.string(),
  service: z.string(),
  content: PageContentSchema,
});

export const PagesResponseSchema = z.object({
  pages: z.array(GeneratedPageSchema),
});

export type PagesResponse = z.infer<typeof PagesResponseSchema>;
