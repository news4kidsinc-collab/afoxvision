# afoxvision

Portfolio hub at **https://www.afoxvision.com** — a fast, animated Astro site
that showcases multiple website demos, each living under `/projects/`.

Stack: **Astro 5 (LTS) + Tailwind v4 + Motion**, deployed static on **Netlify**,
with optional **Supabase** for the contact form.

> Pinned to the Astro 5.x line on purpose: as of June 2026, `@tailwindcss/vite`
> doesn't yet build cleanly against the Rolldown-based Vite in Astro 6. Astro 5
> is the stable, well-documented Tailwind v4 path. Bump to 6 once that settles.

---

## Quickstart

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

Add your two fonts to `public/fonts/` (see `public/fonts/README.txt`). The site
runs without them using system fallbacks.

---

## Add a new website demo

Two supported workflows. Both end with one entry in `src/data/projects.ts`,
which is the single source of truth for the hub grid.

**A. Drop a finished standalone build (recommended for single-file apps)**

1. Put the build in `public/projects/<slug>/` with an `index.html`.
   It's instantly live at `/projects/<slug>/` and fully isolated.
2. Add an object to the `projects` array in `src/data/projects.ts`.

**B. Build the demo in Astro**

1. Create `src/pages/projects/<slug>/index.astro` (copy
   `kingdom-cars/index.astro` as a template).
2. Give the page heading `style="view-transition-name: card-<slug>"` so the
   hub card morphs into it on navigation.
3. Add the matching object to `src/data/projects.ts`.

That's the whole ritual: one folder, one data row.

---

## Animations

- **Entrances / scroll reveals / stagger** — the Motion library, wired once in
  `src/layouts/BaseLayout.astro`. Add `data-reveal` to any element, or
  `data-stagger` to a container with `data-stagger-item` children.
- **Page transitions** — Astro `<ClientRouter />`; shared `view-transition-name`
  values create card-to-page morphs.
- **Hover / micro-interactions** — Tailwind transition utilities on buttons and
  cards.

All of it respects `prefers-reduced-motion` and degrades gracefully without JS.

---

## Deploy to Netlify

1. Push to a GitHub repo.
2. Netlify → Add new site → Import from Git. It auto-detects Astro
   (build `npm run build`, publish `dist`). `netlify.toml` is included.
3. Domain management → add `www.afoxvision.com` as primary; connect Namecheap
   via Netlify DNS (nameservers) or manual A/CNAME records.

---

## Supabase (optional)

Powers contact-form submissions. Without keys, the form shows a friendly
"backend not connected" message and the rest of the site works normally.

1. Create a Supabase project; copy the Project URL and anon public key.
2. Copy `.env.example` to `.env` and fill both `PUBLIC_*` values. Add the same
   two vars in Netlify env settings.
3. Run this SQL:

   ```sql
   create table contacts (
     id uuid primary key default gen_random_uuid(),
     name text not null,
     email text not null,
     message text not null,
     created_at timestamptz default now()
   );

   alter table contacts enable row level security;

   create policy "anon can submit" on contacts
     for insert to anon with check (true);
   ```

The anon key can only insert, never read — submissions are viewed in the
Supabase dashboard.
# afoxvision
