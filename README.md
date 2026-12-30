# [joelhans.com](https://joelhans.com)

My little home on the internet. Built with Astro, MDX, and Tailwind.

- [home.md](src/content/home.md) holds the homepage introduction. Links in the text open the entries under `notes`, which are matched by `href`, so change the address in both places.
- [The homepage](src/pages/index.astro) shows one note at a time, in the margin on wide screens and at the bottom of the screen on phones. A link without a matching note works as an ordinary link.
- [Posts](src/content/blog) appear in [Thoughts](src/pages/blog/index.astro), grouped by year. [BlogPost](src/layouts/BlogPost.astro) provides the reading layout.
- [content.config.ts](src/content.config.ts) defines the post settings:
  - `draft: true` shows a post in development and leaves it out of the production build.
  - `restored: true` keeps an older post out of RSS.
  - `archive: true` leaves a post out of Thoughts but keeps its page.
  - `image` sets the social preview image, as a path under `public/`.

Run `bun install`, then `bun run dev` to work on the site locally.
