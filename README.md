# Haseeb Ur Rehman — Portfolio

A premium, production-grade personal portfolio built with Next.js 15 (App Router),
TypeScript, and Tailwind CSS v4. Design language: Linear / Vercel / Raycast —
near-black dark mode with a signature violet aurora, plus a clean, individually
designed light mode.

> **Build status:** **Complete (Phases 1–4).** Full portfolio with a 3D hero
> object, custom cursor, ⌘K command palette, intro loader, complete SEO
> (OG/Twitter/JSON-LD/robots/sitemap), PWA manifest, dynamic OG image, a 404
> page, and Vercel-ready deployment.

---

## Quick start

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
#    (Phase 1 runs fine with the defaults; the email vars matter in Phase 3.)

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build       # production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run type-check  # tsc --noEmit
```

---

## ⚠️ Two things to personalize

Everything on the site comes straight from your résumé. Two values aren't in the
résumé text, so they're marked with `TODO` — update them in
`src/constants/site.ts`:

```ts
socials: {
  github: "https://github.com/your-username",     // ← your real URL
  linkedin: "https://www.linkedin.com/in/your-handle", // ← your real URL
},
```

Optional, when you have them: add the **Live Demo** URL for WorkHubs and the
**GitHub** URLs for the other projects in the same file (the fields already exist,
they're just empty strings for now). Your résumé PDF is already wired up at
`public/Haseeb_Ur_Rehman.pdf` and served by the "Download résumé" buttons.

Your headshot is already integrated in the hero and About sections
(`public/haseeb.jpg`, referenced via `siteConfig.avatar`). To change it, replace
that file or point `avatar` in `src/constants/site.ts` at a new image.

---

## Tech stack

| Area        | Choice                                            |
| ----------- | ------------------------------------------------- |
| Framework   | Next.js 15 (App Router)                           |
| Language    | TypeScript (strict, no `any`)                     |
| Styling     | Tailwind CSS v4 (CSS-first `@theme`)              |
| Animation   | Framer Motion (+ GSAP arrives with later phases)  |
| Theming     | next-themes (class strategy, system detection)    |
| Fonts       | Geist Sans + Geist Mono                           |
| Icons       | lucide-react                                      |
| 3D          | React Three Fiber + drei (Phase 4)               |
| Forms/email | React Hook Form + Zod + Resend (Phase 3)         |

### About shadcn/ui

`components.json` is preconfigured (new-york, Tailwind v4, `@/components/ui`), so
you can add components later with `npx shadcn@latest add <name>`. The `Button`
already included follows the same conventions and the shared `cn()` helper, so it
drops in cleanly alongside anything you generate.

---

## Project structure

```
src/
├── app/                # App Router entry
│   ├── layout.tsx      # fonts, metadata, ThemeProvider, skip-link
│   ├── page.tsx        # composes the sections
│   └── globals.css     # Tailwind v4 theme — both palettes live here
├── animations/         # reusable Framer Motion variants
├── components/
│   ├── layout/         # navbar, mobile-nav
│   ├── shared/         # aurora background, typing text, section shells
│   ├── ui/             # button, magnetic (reusable primitives)
│   └── theme-toggle.tsx
├── constants/          # site.ts (résumé data), nav.ts
├── hooks/              # use-active-section, use-scroll-state, use-mouse-position, use-mounted
├── lib/                # utils (cn)
├── providers/          # theme-provider
├── sections/           # hero (more sections added per phase)
└── types/              # shared TypeScript types
```

---

## Design system

- **Colors** — defined once as CSS variables in `globals.css` (`:root` for light,
  `.dark` for dark) and mapped to Tailwind tokens (`bg-background`,
  `text-foreground`, `text-primary`, …). Dark mode is a bespoke palette, not an
  inversion.
  - Primary `#6C63FF` · Accent `#8B5CF6` · Secondary `#A855F7` · Dark `#0A0A0F`
- **Signature** — mouse-reactive violet aurora over a faint dot-grid
  (`components/shared/aurora-background.tsx`), plus mono "spec-sheet" labels.
- **Motion** — soft `easeOutExpo` reveals, magnetic CTAs, animated scroll
  progress, scroll-spy nav indicator. All effects honor
  `prefers-reduced-motion`.
- **Accessibility** — semantic landmarks, visible focus rings, a skip link, ARIA
  labels on icon buttons, and a screen-reader-friendly theme switch.

---

## Making the contact form + GitHub panel live (Phase 3)

Both features degrade gracefully — the site runs without them — but here's how to
switch them on.

### Contact form (Resend email)

1. Create a free account at <https://resend.com> and grab an API key.
2. In `.env.local` set:
   ```bash
   RESEND_API_KEY="re_xxxxxxxx"
   CONTACT_TO_EMAIL="haseeburrehmanofficial18@gmail.com"   # where messages land
   CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"  # works with no domain
   ```
   `onboarding@resend.dev` sends immediately with no setup. To send from your own
   domain, verify it in Resend and change `CONTACT_FROM_EMAIL` accordingly.
3. Restart `npm run dev`. Submitting the form now delivers a real email (with the
   sender's address set as reply-to). Validation is handled by Zod on both the
   client and the server, and a hidden honeypot field blocks basic spam bots.

If `RESEND_API_KEY` is missing, the form returns a clear "not configured" message
instead of crashing.

### GitHub panel

The GitHub section reads your handle from `socials.github` in
`src/constants/site.ts`. Once that points at your real profile, `/api/github`
fetches your stats, top repositories, and a real contribution graph — no token
required. For higher rate limits, optionally add `GITHUB_TOKEN` to `.env.local`.
Until the handle is set, the section shows a tidy placeholder rather than an error.

---



## Deploying to Vercel (Phase 4)

1. Push the project to a GitHub repository.
2. Import it at <https://vercel.com/new> — Vercel auto-detects Next.js; no build
   settings needed.
3. Add environment variables in **Project → Settings → Environment Variables**:
   ```
   NEXT_PUBLIC_SITE_URL   https://your-domain.com   # your live URL
   RESEND_API_KEY         re_xxxxxxxx               # for the contact form
   CONTACT_TO_EMAIL       haseeburrehmanofficial18@gmail.com
   CONTACT_FROM_EMAIL     Portfolio <onboarding@resend.dev>
   GITHUB_TOKEN           (optional — higher GitHub rate limit)
   ```
4. Deploy. Set `NEXT_PUBLIC_SITE_URL` to the final domain so canonical URLs, the
   sitemap, robots, and the Open Graph image all resolve correctly.

## Performance & accessibility notes

- The 3D hero bundle (three/fiber/drei) is **dynamically imported, client-only,
  and rendered only on desktop pointers** — mobile and reduced-motion users never
  download or run it, keeping mobile fast and battery-friendly.
- Images use `next/image`; fonts use `next/font` (zero layout shift); the custom
  cursor, intro loader, and all motion are disabled under
  `prefers-reduced-motion`.
- Keyboard support throughout: skip link, visible focus rings, an accessible ⌘K
  palette (arrow keys + Enter), and ESC-to-close dialogs.
- Favicon, apple-touch icon, and PWA icons are generated from the brand mark;
  `manifest.ts` makes the site installable.

---



## Roadmap

- **Phase 1 ✅** setup · theme · layout · navbar · hero
- **Phase 2 ✅** About · Skills · Experience · Education
- **Phase 3 ✅** Projects · GitHub integration · Contact form · Resend email
- **Phase 4 ✅** 3D hero · command palette · custom cursor · loader · full SEO ·
  PWA · dynamic OG image · 404 · Vercel deployment
