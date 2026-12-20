import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroBicyclenetworkpagesDefinition = defineCollection({
  loader: loader('src/content/bicyclenetworkpages/', 'mdx'),
  schema: () =>
    z.object({
      menu: z.string(),
      order: z.number(),
      title: z.string(),
      sources: z.string().optional(),
      links: z.array(z.object({ url: z.string(), display: z.string() })).optional(),
    }),
})
