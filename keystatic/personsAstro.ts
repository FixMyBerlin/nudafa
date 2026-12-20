import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroPersonsDefinition = defineCollection({
  loader: loader('src/content/persons/', 'mdx'),
  schema: ({ image }) =>
    z.object({
      personImage: image(),
      name: z.string(),
      firstName: z.string(),
      position: z.string(),
      email: z.string().optional(),
      institution: z.string().optional(),
    }),
})
