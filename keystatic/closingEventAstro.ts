import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroClosingEventPageDefinition = defineCollection({
  loader: loader('src/content/closingeventpage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string().optional(),
    }),
})
