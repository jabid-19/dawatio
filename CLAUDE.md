# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build (also the main type/compile check)
- `npm run lint` — ESLint (flat config, `eslint-config-next`)
- `npx tsc --noEmit` — typecheck only

There is no test suite. Verify changes with `tsc`/`build` and by viewing pages in the browser. Both `package-lock.json` and `yarn.lock` exist; either npm or yarn works.

Demo login: `demo@example.com` / `demo1234`.

## Architecture

Dawatio is a **frontend-only** digital invitation app (Next.js 16 App Router, React 19, Tailwind v4, `motion`, zod). There is no backend or API: auth, events, and drafts all live in `localStorage`, seeded from mock data. `overview.md` holds the full design-system tokens, route table, and feature status. Read it for design or UI work.

### Data layer (`src/lib/`)
- `dummy-data.ts` — `DawatEvent` type, `DUMMY_USER`, `DUMMY_EVENTS`, `DUMMY_RSVPS`, plans and `planSatisfies`, and a lightweight `TEMPLATES` list (used for galleries/cards).
- `events-store.ts` — localStorage CRUD. `DUMMY_EVENTS` are always merged in, with their edits (`dawat_event_updates`) applied. User events go under `dawat_events` and guest replies under `dawat_rsvps`. Every function guards `typeof window`.
- `video-store.ts` — uploaded videos, kept in IndexedDB because they don't fit in localStorage. Events only store the id.
- `auth-context.tsx` — `AuthProvider` (in the root layout), `useAuth`, and `useRequireAuth` (guards `app/dashboard/layout.tsx`).
- `schemas/event.ts` — zod `createEventSchema` and `SECTION_KEYS` (`about | countdown | schedule | location | gallery | rsvp`).

### Template system (the core of the app)
Rendering path: `DawatEvent` → `components/templates/TemplateRenderer.tsx` → one template component.

1. `TemplateRenderer` adapts a `DawatEvent` into `TemplateProps['event']`, filling identity fields (`coupleNames`, `personName`, `companyName`, `hostName`) and merging content overrides through `resolveContent()` (`lib/template-content.ts`).
2. It looks up the template's `TemplateConfig` in `TEMPLATE_CONFIGS` (`lib/templates-data.ts`), picks `colorSchemes[event.colorScheme - 1]`, and passes it as `colors`.
3. A `switch` on `event.template` (the template id) picks the component. Unknown ids fall back to `SimpleTemplate`.
4. Each template calls `resolveColors(colors, localDefaults)` (`lib/template-colors.ts`), which overrides only the six standard keys (`bg, surface, primary, secondary, text, muted`) and keeps template-specific keys.
5. Templates build on the shared pieces in `components/templates/shared/` (RSVPForm, CountdownTimer, Gallery, CoverPhoto, DawatBranding, …). They respect `event.sections` visibility and `disableEffects` (used for thumbnail/preview renders). They use Tailwind container queries (`@sm:`, `@md:`) rather than viewport breakpoints, so the same component renders correctly in small previews.

`lib/template-utils.tsx` re-exports `TemplateRenderer` and provides `getPreviewEvent(template)`, which builds sample events for gallery thumbnails.

**Adding a template** touches three places: an entry in `TEMPLATE_CONFIGS` (including `colorSchemes`, `supportedSections`, and `supportedFields`), an entry in `TEMPLATES` in `dummy-data.ts`, and an import plus `case` in `TemplateRenderer.tsx`. The component goes in `components/templates/<category>/`. The eleven animated Bangla/English designs work differently: they share `components/templates/animated/AnimatedInvite.tsx` and each adds a scene (see "Animated designs" in `overview.md`).

### Routes
- `(marketing)/` — landing, `/templates`, `/pricing` (public)
- `(auth)/` — `/login`, `/register`
- `dashboard/` — protected. `create/` is a flow of two or three steps (design → details with live preview → photos and sections) that autosaves a draft through `useCreateDraft`. `events/[id]/` has edit, guests, and share.
- `i/[slug]` — public invite page. It renders `TemplateRenderer` for the event found by slug.

Create-flow components live in `components/create/`. Plans (`free | basic | wedding | premium`) lock nothing yet: `components/ui/PlanGate.tsx` is kept but unused. Free-plan events show `DawatBranding`. The older static designs are hidden through `VISIBLE_TEMPLATES`.
