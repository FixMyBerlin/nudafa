import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroResearchPageDefinition = defineCollection({
  loader: loader('src/content/researchpage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string().optional(),
    }),
})
