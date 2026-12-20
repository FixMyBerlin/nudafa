import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroPartnerCommunesPageDefinition = defineCollection({
  loader: loader('src/content/partnercommunespage/', 'mdx'),
  schema: () =>
    z.object({
      title: z.string(),
      subTitle: z.string(),
    }),
})
