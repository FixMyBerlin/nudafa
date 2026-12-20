import { defineCollection, z } from 'astro:content'
import { loader } from './utils/loader'

export const astroMeasuretypesDefinition = defineCollection({
  loader: loader('src/content/measuretypes/', 'yaml'),
  schema: () =>
    z.object({
      title: z.string(),
    }),
})
