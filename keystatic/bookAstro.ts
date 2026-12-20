import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroBookPageDefinition = defineCollection({
  loader: loader('src/content/bookpage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string().optional(),
    }),
})
