import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ es: z.string(), ca: z.string(), en: z.string() });
// Un texto puede ser igual en todos los idiomas (string) o traducido (es/ca/en).
const text = z.union([z.string(), localized]);

// Tarjeta de la portada. El nombre del fichero es el slug de la página del proyecto.
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    name: text,
    order: z.number(),
    featured: z.boolean().default(false),
    // Ocupa todo el ancho de la rejilla, pero sin el acento del destacado.
    wide: z.boolean().default(false),
    live: z.boolean().default(false),
    status: localized,
    description: localized,
    badges: z.array(text),
    links: z.array(z.object({ label: text, href: z.string() })).default([]),
    closedSource: z.boolean().default(false),
  }),
});

// Página de detalle: un fichero por idioma (`es/<slug>.md`) con el cuerpo en Markdown.
const projectPages = defineCollection({
  loader: glob({ base: './src/content/project-pages', pattern: '**/*.md' }),
  schema: z.object({
    lead: z.string(),
    role: z.string(),
    period: z.string(),
    stack: z.array(z.string()),
    flowTitle: z.string().optional(),
    flow: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
  }),
});

export const collections = { projects, projectPages };
