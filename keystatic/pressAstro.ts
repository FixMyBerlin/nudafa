import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroPressPageDefinition = defineCollection({
  loader: loader('src/content/presspage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string(),
      mediaLinks: z.array(z.object({ url: z.string(), display: z.string() })),
    }),
})
