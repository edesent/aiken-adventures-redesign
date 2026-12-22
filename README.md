# AikenAdventures — Redesign

A Next.js rebuild of [aikenadventures.com](https://aikenadventures.com), built from
the live site's own WordPress content. Every page is statically generated; there
is no database and no server to keep running.

**This build is `noindex` on purpose.** It re-hosts AikenAdventures' real
articles, so letting search engines crawl it would put a duplicate of their
content in the index competing with the original. `src/app/robots.ts` disallows
everything and the root layout sets `noindex, nofollow`. Remove both only when
this becomes the live site on their own domain.

## Videos come straight from YouTube

The blog's last post is from 2023, but the channel posts most weeks, so the homepage
and `/videos` read YouTube's public feeds (no API key) and re-check them every hour.
A new upload shows up on the site by itself.

- Channel id, subscriber/video counts and the list of shows (playlists) live in
  `content/site.json` under `channel`. The two counts are typed in by hand; update
  them now and then.
- `content/videos.json` is a saved copy served only if YouTube can't be reached.
  Refresh it with `npm run videos:snapshot`.

## The two pages that earn money

- **`/best-deals-attraction-tickets`** is built from the WordPress page of the same
  name: each H2 becomes a park, and every affiliate link is used exactly as written
  there (`src/lib/deals.ts`). The homepage ticket strip, the header button and the
  ticket box on each article all read from it, so editing that one page updates them all.
- **`/work-with-us`** is the brand-partnership page. Partners, quotes, case-study and
  media-kit links are in `content/partners.json`; the headline numbers come from
  `channel` in `content/site.json` (`totalViews`, `subscribers`, `videoCount`).

## The Florida map

`content/places.json` lists each pin: name, latitude, longitude, region, and the
slugs of the guides that belong to it. Add a place or a slug there and the map,
the "Where this is" box on that article, and the region counts all follow.
`src/lib/florida-shape.ts` is the state outline and should not need editing.

## Demo tracking

`src/app/layout.tsx` loads `https://www.elijahdesent.com/demo.js` while this is a
demo. Delete that script and its comment when the site is paid for or goes live on
its own domain.

## Editing content

All copy and imagery is JSON, no code required:

| File | What lives there |
| --- | --- |
| `content/site.json` | Site name, tagline, hero, navigation, homepage tiles, "read these first" list, About panel, channel + shows, work-with-us band, social links, footer links, affiliate disclosure |
| `content/posts.json` | Every article |
| `content/pages.json` | Standalone pages (About, Contact, Work With Us, Privacy Policy…) |
| `content/categories.json` | Category names and descriptions |
| `content/tags.json` | Tags |

Images live in `public/images`. Add a file there and reference it as
`/images/file-name.png`.

### Adding a post

Append an object to `content/posts.json`:

```json
{
  "id": 9001,
  "title": "New Florida Guide",
  "slug": "new-florida-guide",
  "date": "2026-08-26",
  "modified": "2026-08-26",
  "category": "floridaguides",
  "categories": ["floridaguides"],
  "tags": [],
  "image": "/images/posts/new-florida-guide.webp",
  "sourceUrl": "",
  "excerpt": "Short preview text for cards and the meta description.",
  "contentHtml": "<p>First paragraph.</p><p>Second paragraph.</p>"
}
```

`category` must match a `slug` in `content/categories.json`. A category with zero
posts is hidden from the navigation and footer automatically.

## Refreshing from WordPress

```bash
npm run import:wp        # pull posts, pages, categories, tags from the live site
npm run images:mirror    # download the new featured images locally
npm run images:optimize  # re-encode them as capped-width WebP
```

Run all three in that order. The import overwrites `content/*.json`, so any hand
edits to imported posts are lost — make lasting changes on the WordPress side, or
stop importing once this build goes live.

## How imported content is cleaned

The WordPress export needs repairs, all applied at build time so re-importing
never reintroduces them:

- **YouTube embeds** arrive as a lazy-load placeholder whose only visible content
  is the raw share URL. `src/lib/article.ts` turns each into a click-to-play
  poster card (`src/components/youtube-embed.tsx`), so a post with a dozen videos
  still loads fast.
- **`[caption]` shortcodes** in category and tag descriptions are stripped.
- **Excerpts** are trimmed to a sentence boundary, and email addresses are removed
  so they can't leak into a meta description.
- **Email addresses** in article bodies are split across data attributes and
  reassembled in the browser, so the served HTML holds nothing a scraper matches.
- **Dead internal links** are unwrapped to plain text. Several articles link to a
  nested category scheme (`/category/theme-parks/...`) that 404s on the live
  WordPress site too; `internalPaths` in `src/lib/content.ts` is the allowlist.
- **Theme demo pages** (`sample-page`, `full-width-page`, `project-24`) and empty
  categories are excluded.

Body images inside articles still load from `aikenadventures.com`. Featured
images are mirrored locally.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
