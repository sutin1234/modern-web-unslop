# SEO and Metadata

## Goal

Every indexable page should describe itself accurately in the initial HTML, and
every page that should stay out of search should say so explicitly. Metadata is
part of the content, not a tag list added at the end.

## First rule: derive metadata from the page

Write the title and description from what the page actually contains. A unique,
honest title beats a keyword-optimized template applied to every route.

## Titles and descriptions

- Give every indexable page a unique title that names its primary topic first.
- Keep titles concise. Search engines truncate them, so put the distinctive part
  before the brand suffix.
- Write descriptions as accurate summaries for a person deciding whether to
  click. They are not a keyword field and may be rewritten by the search engine.
- Keep the title template consistent across the site, and avoid repeating the
  brand twice.
- Do not keyword-stuff, stack synonyms, or write titles that do not match the
  visible page.

## Canonical URLs and URL hygiene

- Emit one absolute canonical URL per page, self-referencing on indexable pages.
- Normalize the host, protocol, trailing slash, letter case, and tracking
  parameters so one page has one URL.
- Redirect duplicate variants with a permanent redirect instead of maintaining
  several canonicals.
- Do not canonicalize every locale to one language, and do not canonicalize
  paginated pages to page one.
- Never point a canonical at a URL that redirects, errors, or does not exist.

## Indexing control

- `robots.txt` controls crawling, not indexing. To keep a page out of the index,
  use a `noindex` meta tag or response header.
- Do not block CSS, JavaScript, or images that the page needs to render.
- Keep staging, preview, and admin deployments out of the index with
  authentication or `noindex`, and verify it after deploy.
- Apply `noindex` deliberately to thin, duplicate, private, or temporary pages.
- List only canonical, indexable, successful URLs in the sitemap.

## Social preview

- Provide `og:title`, `og:description`, `og:image`, `og:url`, and `og:type` for
  pages that will be shared.
- Use absolute image URLs, a stable aspect ratio such as 1200x630, and text that
  stays readable in a small card.
- Add a Twitter/X card only when the project actually uses it; do not ship
  stale duplicates of the Open Graph tags.
- Generate preview data from the page instead of copying a single site-wide
  image and description.
- Check the deployed URL, because most social crawlers do not run client-side
  JavaScript.

## Structured data

- Use JSON-LD and describe the entity that actually exists on the page.
- Common types: `Organization` and `WebSite` at the root, `BreadcrumbList` for
  navigation, `Product` with `Offer`, `Article` or `BlogPosting` for editorial
  content, and `Event` where relevant.
- Structured data must match visible content. Never mark up reviews, ratings,
  prices, or availability that a user cannot see.
- Include required properties first, then the recommended ones that are true.
- Validate with the Rich Results Test and the Schema Markup Validator. Rich
  results are never guaranteed and eligibility rules change.

## Sitemaps and robots

- Generate the sitemap from the same source of truth as the routes so it cannot
  drift.
- Include canonical URLs only, with `lastmod` when it is meaningful.
- Split at the protocol limits, roughly 50,000 URLs or 50 MB per file, and use a
  sitemap index when needed.
- Reference the sitemap from `robots.txt`.
- Treat the sitemap as a discovery aid, not a ranking factor or a guarantee of
  indexing.

## Rendering and frameworks

- Metadata must be present in the server-rendered HTML. Social crawlers and
  many bots do not execute client-side JavaScript.
- In a client-rendered shell, set metadata during server rendering or
  prerendering rather than after hydration.
- Next.js App Router: use `metadata` or `generateMetadata`, set `metadataBase`,
  and declare `alternates.canonical`, `openGraph`, plus `sitemap.ts` and
  `robots.ts` conventions.
- SvelteKit: set tags in `<svelte:head>` from server-loaded data, and keep one
  source of truth for canonical and social data.
- Angular: use the `Title` and `Meta` services; Vue and Nuxt: use the framework's
  head or metadata composable. Do not mix hand-written tags with the framework's
  output.
- Keep one owner for metadata per route. Duplicate or conflicting canonical and
  `og:url` tags are worse than none.

## Localization

- Set `lang` on the root element to the page's actual language.
- Use `hreflang` for translated pages, including an `x-default` entry.
- Make `hreflang` reciprocal: each locale links to the others and to itself.
- Give each locale its own self-referencing canonical that agrees with its
  `hreflang` entry.
- Localize titles, descriptions, and social images, not only the body text.

## Anti-patterns

- The same title and description on every route.
- Keyword-stuffed titles that no longer describe the page.
- A canonical on every page pointing at the homepage.
- Using `robots.txt` disallow as if it were `noindex`.
- A forgotten `noindex` left on a production page, or a missing one on staging.
- Open Graph images that are an unreadable logo on a transparent background.
- Structured data for ratings or prices that do not exist.
- Sitemaps containing redirects, errors, and non-canonical URLs.
- Metadata written only after hydration.
- Absolute URLs built from `localhost` or a preview host.

## Review checklist

- [ ] Every indexable page has a unique, accurate title and description.
- [ ] Canonical URLs are absolute, correct, and self-referencing.
- [ ] Host, protocol, trailing slash, and duplicate parameters are normalized.
- [ ] Indexing intent is explicit: sitemap for public pages, `noindex` for the rest.
- [ ] `robots.txt` does not block assets required to render the page.
- [ ] Open Graph and card tags use absolute, readable images.
- [ ] Structured data matches visible content and passes validation.
- [ ] The sitemap lists only canonical, successful URLs and is referenced in `robots.txt`.
- [ ] Metadata is present in the server-rendered HTML, not only after hydration.
- [ ] The result was checked on a deployed or preview URL, not only in code.
