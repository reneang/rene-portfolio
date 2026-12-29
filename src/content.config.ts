import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const node = z.object({ icon: z.string(), title: z.string(), text: z.string() });
const step = node.extend({ stops: z.string().optional() });

const solutions = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/solutions' }),
  schema: z.object({
    number: z.string(),
    title: z.string(),
    icon: z.string(),
    summary: z.string(),
    problem: z.object({ heading: z.string(), bad: z.string(), idea: z.string() }).optional(),
    diagram: z.object({
      columns: z.array(z.object({ name: z.string(), nodes: z.array(node) })),
      links: z.array(z.string()),
      base: z.string(),
    }).optional(),
    walkthrough: z.object({ title: z.string(), record: z.string(), steps: z.array(step) }).optional(),
    second: z.object({ label: z.string(), title: z.string(), text: z.string(), layers: z.array(node) }).optional(),
    phases: z.array(step).optional(),
    questions: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    tools: z.array(z.object({ title: z.string(), names: z.array(z.string()), text: z.string() })).optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/articles' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    summary: z.string(),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { solutions, articles };
