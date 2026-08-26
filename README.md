# AikenAdventures Redesign

Editable JSON-powered Next.js rebuild for AikenAdventures.

## Edit Content

- Site settings, navigation, hero, social links, and footer links live in `content/site.json`.
- Homepage/category tiles live in `content/categories.json`.
- Blog previews and post pages live in `content/posts.json`.
- Images live in `public/images`. Add a new image there, then reference it as `/images/file-name.png` in JSON.

## Add A Post

Add a new object to `content/posts.json`:

```json
{
  "title": "New Florida Guide",
  "slug": "new-florida-guide",
  "date": "2026-08-26",
  "category": "floridaguides",
  "image": "/images/category-florida-guides.png",
  "sourceUrl": "https://aikenadventures.com/new-florida-guide/",
  "excerpt": "Short preview text for archive pages.",
  "body": ["First paragraph.", "Second paragraph."]
}
```

The `category` value must match a category `slug` from `content/categories.json`.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
