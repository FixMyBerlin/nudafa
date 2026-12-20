import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroImprintPageDefinition = defineCollection({
  loader: loader('src/content/imprintpage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string().optional(),
    }),
})
