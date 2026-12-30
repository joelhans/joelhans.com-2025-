import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
    archive: z.boolean().optional(),
    restored: z.boolean().optional(),
    // Drafts show in `astro dev` but are left out of production builds.
    draft: z.boolean().optional(),
    // Path under `public/` for the social preview image.
    image: z.string().optional(),
	}),
});

export const collections = { blog };
