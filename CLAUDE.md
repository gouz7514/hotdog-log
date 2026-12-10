# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`hotdog-log` is Hakjae Kim's personal dev blog (https://hakjae.dev), deployed on Vercel. It's a Next.js 16 **App Router** site that renders bilingual (Korean/English) Markdown posts as statically generated pages.

## Commands

Package manager is **pnpm** (other package managers are blocked via `only-allow` in `preinstall`).

- `pnpm dev` — run dev server on **port 7514**
- `pnpm build` / `pnpm start` — production build / serve
- `pnpm lint` / `pnpm lint:fix` — ESLint (also runs on `pre-commit` via Husky)
- `pnpm write:posts` — same as `pnpm dev`. In dev, saving any file under `src/content` re-renders the open page without a full reload: `ContentReloader` (rendered only in development by the locale layout) listens to the dev-only SSE route `src/app/api/dev/content-reload` (404 in production), which `fs.watch`es `src/content` — content is read with `fs`, so Next's HMR doesn't see it

- `pnpm test` — Vitest unit tests (`*.test.ts`): locale path switching (`src/lib/translations.test.ts`), proxy redirect/rewrite (`src/proxy.test.ts`), and old-URL redirects (`next.config.test.ts`). Note that prerendered pages see the **rewritten** path (`/ko/...`) from `usePathname`, which `next dev` doesn't reproduce — keep path logic in pure functions and test it.

## Architecture

### Content pipeline (MDX posts, Markdown work)

Posts are **MDX** files under `src/content/posts/{ko,en}/`, with the filename (minus `.mdx`) as the post `id`. Frontmatter fields (parsed by `gray-matter`): `title`, `summary`, `tags` (string array), `date` (`'YYYY-MM-DD HH:mm:ss'`, used for descending sort). Optional `series` (string): posts sharing it form a series (episodes ordered by `date`) — `src/lib/series.ts` folds them into one expandable `[시리즈]` row in `PostList` and the post page shows `SeriesNavigation` under the title.

- `src/lib/posts.ts` — `getAllPostData`, `getPostData`, `getAllPostTags`. The **Korean directory is the source of truth**: every `ko/*.mdx` defines a post; the matching `en/*.mdx` is used only when locale is `en` and that file exists, otherwise it falls back to Korean.
- `src/lib/mdx.tsx` — `compilePostMdx` renders a post with `next-mdx-remote/rsc` (`compileMDX`) into React (`content`), using the same remark/rehype plugins as below. It maps every Markdown link `[text](url)` to `MdxLink`, which renders external URLs with the `ExternalLink` atom (`target=_blank`); components in its `components` map (e.g. `<ExternalLink>`) can also be used directly in MDX. MDX is stricter than Markdown: self-close tags (`<br />`, `<img />`), use `className` not `style="..."`, and escape `{`/`}` in prose (JS expressions are blocked and silently dropped).
- `src/lib/directoryToHtml.ts` — the `unified`/`remark`/`rehype` pipeline used only by work items; turns a Markdown file into `{ id, contentHtml, ...frontmatter }`. Headings get ids and `#` anchor links via `rehype-slug`/`rehype-autolink-headings`. Code highlighting uses `rehype-pretty-code` with the `one-dark-pro` theme; external links get `target=_blank`.

Everything is statically generated at build time. `src/app/[locale]/post/[id]/page.tsx` (URL `/post/<id>`; old `/posts/*` and `/blog/*` URLs permanently redirect via `next.config.ts`) builds params from the Korean filenames and emits **both `ko` and `en` routes for every post** via `generateStaticParams` (`dynamicParams = false`). Avoid dynamic APIs (`cookies()`, `headers()`) in pages, or they stop being static.

### i18n

All routes live under `src/app/[locale]/` (`ko` | `en`). Public URLs keep the old Pages Router shape — Korean has no prefix, English is `/en/...` — via `src/proxy.ts`: unprefixed paths are rewritten to `/ko/...`, `/ko/...` redirects to the unprefixed URL, and `/` redirects to `/en` based on the `NEXT_LOCALE` cookie or `Accept-Language`. Build internal links with `localePath(locale, path)`; never hardcode `/ko`. The proxy matcher excludes static files by extension (post ids may contain dots), so add an extension there when serving a new static file type from `public/`. Unmatched URLs hit `[locale]/[...rest]` → `notFound()` → `[locale]/not-found.tsx`. UI string translation is a custom lookup, not a library: `src/lib/translations.ts` exposes `t(locale, 'dot.path.key')` reading from `src/locales/{ko,en}.json` (falls back to the key itself if missing). Post-body translation is the file-fallback logic in `posts.ts` described above.

### Styling & theming

- **Tailwind CSS v4** (CSS-first config, no `tailwind.config`). Tokens, base styles and custom utilities (`page-container`) live in `src/styles/globals.css` under `@theme static`.
- All styles live in the single file `src/styles/globals.css`. Heading font sizes are defined only in `@layer base`; the rendered post HTML (`.markdown-body`, used by blog posts and work detail) is styled in `@layer components` of the same file (spacing/code/table, plus a smaller body `h2`; emphasis is by font weight only, no accent colors), since utility classes can't be applied to `dangerouslySetInnerHTML` output. Post paragraphs use `white-space: pre-wrap`, so a single newline in Markdown renders as a line break.
- Fonts: Pretendard (`pretendard` package, imported in `layout.tsx`) is the default `font-sans` everywhere. `--font-mono` (D2Coding, `d2coding` package also imported in `layout.tsx`) is reserved for code — `.markdown-body` `pre`/`code` only; don't use `font-mono` elsewhere.
- Dark mode: `data-theme` on `<html>`, set before paint by an inline script in `src/app/[locale]/layout.tsx` and toggled by `DarkMode`. Theme-dependent colors are CSS variables overridden under `[data-theme='dark']`; the `dark:` variant targets the same attribute. No React state or context for theme — icons use `currentColor`.
- Metadata (canonical, hreflang, Open Graph) is built per page with `pageMetadata()` in `src/lib/metadata.ts`. `src/app/sitemap.ts` generates the sitemap.

### Components

- `src/components/` follows **Atomic Design**: `Atom/`, `Molecule/`, `Organism/`, `Template/`, plus `Icon/`. Each folder re-exports through an `index.ts` barrel; import via the barrel (e.g. `@/components/Template`).
- Components are server components by default; only interactive ones (`BackButton`, `DarkMode`, `LanguageToggler`, `LottieAnimation`, `MarkdownBody` (blog post body with click-to-zoom images)) are `'use client'`. Pass `locale` down as a prop rather than reading it on the client.

Path alias `@/*` → `src/*`.

## Conventions

- Prettier: **no semicolons**, single quotes, trailing commas (`all`), `printWidth` 80, `arrowParens: avoid`.
- ESLint enforces ordered/alphabetized imports with `newlines-between` groups (builtin → external → internal → parent → sibling → index → object → type). Run `pnpm lint:fix` to auto-sort before committing.
- To add a post: create `src/content/posts/ko/<id>.mdx` (required) and optionally `src/content/posts/en/<id>.mdx` with matching frontmatter.
- To add a work project: create `src/content/work/ko/<id>.md` (required, optional `en/<id>.md`) with frontmatter `title`, `summary`, `category` (`web` | `app` | `etc`), optional `image` (put files in `public/images/work/`), `links` (`[{ label, url }]`), `date` (sort key). Loaded by `src/lib/work.ts`; empty categories are hidden on `/work` (old `/portfolio/*` URLs redirect), and items without `image` get a text tile.
