# Dawatio — Project Overview

Dawatio is a frontend-only digital invitation platform for creating and sharing beautiful event invitations (weddings, birthdays, etc.). There is no backend — all data is mock/dummy, auth is client-side only, and state persists via `localStorage`.

---

## Tech Stack

| Layer       | Technology             | Version       |
| ----------- | ---------------------- | ------------- |
| Framework   | Next.js (App Router)   | 16.2.6        |
| Language    | TypeScript             | 5.x           |
| Styling     | Tailwind CSS v4        | ^4.3.0        |
| Animations  | Motion (Framer Motion) | 12.40.0       |
| Icons       | lucide-react           | 1.16.0        |
| Toasts      | Sonner                 | 2.0.7         |
| QR Codes    | qrcode.react           | 4.2.0         |
| Confetti    | canvas-confetti        | 1.9.4         |
| Class utils | clsx + tailwind-merge  | 2.1.1 / 3.6.0 |
| Runtime     | React 19               | 19.2.4        |

---

## Design System

### Color Palette (`src/app/globals.css`)

| Token                  | Hex       | Usage                         |
| ---------------------- | --------- | ----------------------------- |
| `--color-cream` | `#FBF6F9` | Page background |
| `--color-surface`      | `#FFFFFF` | Cards, panels                 |
| `--color-ink` | `#3B0F2E` | Primary text (same as `plum`) |
| `--color-ink-muted` | `#6E4F63` | Secondary text |
| `--color-ink-light` | `#866C7C` | Placeholders, disabled |
| `--color-border` | `#EADFE7` | Borders, dividers |
| `--color-accent` | `#C8102E` | Main buttons and links (same as `alta`) |
| `--color-accent-hover` | `#A00C24` | Accent hover state |
| `--color-accent-light` | `#FDE9EC` | Accent tint for badges |
| `--color-gold` | `#F7A81B` | Highlights (same as `marigold`) |
| `--color-success`      | `#3D7A5A` | Success states                |
| `--color-danger`       | `#C03B3B` | Error states                  |

**Occasion colours.**

| Token | Hex | Used for |
|---|---|---|
| `marigold` | `#F7A81B` | Holud, highlights |
| `alta` | `#C8102E` | Weddings, menu button |
| `paan` | `#0F7B4F` | Nikah, festive |
| `rani` | `#D81B72` | Bou-bhat, engagement |
| `peacock` | `#0B5C8A` | Birthdays |
| `plum` / `plum-muted` | `#3B0F2E` / `#6E4F63` | Text |

### Language
- Bangla by default. The menu switch saves the choice in a `lang` cookie, which the root layout reads (`getLang()` in `src/lib/i18n/server.ts`).
- Wording lives in `src/lib/i18n/bn.ts` and `en.ts`. TypeScript reports any text missing from `en.ts`.
- In client components, use `const { t, lang, num } = useLanguage()`. `num(27)` gives ২৭ in Bangla.
- Every page is translated. Text the host types (titles, venues) stays as typed. Common ceremony names are translated by `ceremonyName()`.

### Typography

New look: `font-festive` (Anek Bangla) for headings and `font-reading` (Hind Siliguri) for text, in both languages. Don't add letter spacing to Bangla.


All font files are in `public/fonts`, and `src/app/fonts.css` lists them, so builds don't need the internet. Each font has a CSS variable. The main ones:

| Variable          | Font             | Usage                                |
| ----------------- | ---------------- | ------------------------------------ |
| `--font-playfair` | Playfair Display | Headings, hero text (`font-display`) |
| `--font-dm-sans`  | DM Sans          | Body text, UI (`font-body`)          |
| `--font-dm-mono`  | DM Mono          | Codes, tags (`font-mono`)            |

All `h1`–`h6` default to Playfair Display via `globals.css` base layer.

### Shadows

```css
--shadow-card:
  0 1px 3px rgba(26, 23, 20, 0.06), 0 4px 16px rgba(26, 23, 20, 0.04);
--shadow-float: 0 8px 32px rgba(26, 23, 20, 0.12);
--shadow-modal: 0 24px 64px rgba(26, 23, 20, 0.18);
```

### Border Radius Conventions

| Element        | Class          |
| -------------- | -------------- |
| Cards          | `rounded-2xl`  |
| Buttons        | `rounded-full` |
| Inputs         | `rounded-xl`   |
| Badges / pills | `rounded-full` |

### Motion Tokens (`src/lib/motion.ts`)

```ts
ease    = [0.25, 0.1, 0.25, 1]     // default cubic-bezier
easeOut = [0, 0, 0.3, 1]           // fast exit
spring  = { stiffness: 380, damping: 30 }
stagger = { staggerChildren: 0.06 }

fadeUp  = hidden(opacity 0, y 16) → visible(opacity 1, y 0, 0.4s)
fadeIn  = hidden(opacity 0)       → visible(opacity 1, 0.3s)
scaleIn = hidden(opacity 0, scale 0.95) → visible(opacity 1, scale 1, 0.3s)
```

---

## File Structure (Annotated)

```
src/
├── app/
│   ├── fonts.css                    # Every font and its CSS variable (files in public/fonts)
│   ├── layout.tsx                   # Root layout — AuthProvider, Sonner toaster
│   ├── globals.css                  # Design tokens, Tailwind theme, base styles
│   ├── not-found.tsx                # 404 page with Dawatio branding
│   │
│   ├── (marketing)/                 # Public routes, no auth
│   │   ├── layout.tsx               # Passthrough layout
│   │   ├── page.tsx                 # Landing page (Hero, OccasionStrip, TemplatesPreview, TryNames, HowItWorks, Pricing, Footer)
│   │   ├── templates/page.tsx       # Full template gallery with category filter tabs
│   │   └── pricing/page.tsx         # Pricing page
│   │
│   ├── (auth)/                      # Auth routes
│   │   ├── layout.tsx               # Metadata, renders AuthClient
│   │   ├── AuthClient.tsx           # Form on the left, a playing design on the right
│   │   ├── login/page.tsx           # Login form with dummy auth
│   │   └── register/page.tsx        # Register form (any input → demo session)
│   │
│   ├── dashboard/
│   │   ├── layout.tsx               # Protected layout (useRequireAuth + Sidebar)
│   │   ├── page.tsx                 # Event list
│   │   ├── account/page.tsx         # Name, email, language, log out
│   │   ├── welcome/page.tsx         # First screen after registering
│   │   ├── create/page.tsx          # Create in 2 or 3 steps: design, details, photos and sections
│   │   └── events/[id]/
│   │       ├── page.tsx             # Event page: replies, people coming to each ceremony, buttons
│   │       ├── edit/page.tsx        # Edit in 5 tabs with a live preview
│   │       ├── guests/page.tsx      # RSVP list with filters
│   │       └── share/page.tsx       # Share link, WhatsApp, QR code
│   │
│   └── i/
│       └── [slug]/page.tsx          # Public invite page — routes to correct template
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx               # Button, and buttonClass() for links that look like one
│   │   ├── Input.tsx                # Label, error, helper text; focus ring on accent
│   │   ├── Badge.tsx                # variants: default, success, warning, danger, gold, muted
│   │   ├── Modal.tsx                # Animated backdrop modal with AnimatePresence
│   │   ├── Countdown.tsx            # Live DD:HH:MM:SS countdown, updates every second
│   │   ├── LanguageSwitch.tsx       # Bangla / English
│   │   ├── DemoNote.tsx             # Yellow note that says what is only a demo
│   │   └── PlanGate.tsx             # Not used now. Kept for when payments exist
│   │
│   ├── create/                      # Create-flow components (used only by dashboard/create/page.tsx)
│   │   ├── TemplateGallery.tsx      # Step 1: design cards, colour and next bar; exports ColorChoice
│   │   ├── TemplatePreviewSheet.tsx # Shared bottom-sheet preview (used by create flow + landing pages)
│   │   ├── DetailsForm.tsx          # Step 2: names, date, ceremonies; exports CeremonyList
│   │   ├── CustomizeForm.tsx        # Step 3: photos and which sections show
│   │   ├── GalleryUploader.tsx      # Up to 6 photos
│   │   ├── fields.tsx               # LanguageChoice, NameFields, SectionToggles (create and edit)
│   │   ├── LivePreview.tsx          # The invitation in a phone, view only; exports CreateFormState, formToEvent
│   │   ├── StickyPreviewMobile.tsx  # Phones: small preview strip, opens full screen
│   │   ├── CeremonyCard.tsx         # Collapsible sub-event card (name/date/time/venue + Hijri date)
│   │   ├── DateTimePicker.tsx       # Custom calendar widget with Gregorian + Hijri secondary line
│   │   ├── CoverUpload.tsx          # Cover photo, older designs only
│   │   └── SuccessScreen.tsx        # After creating: link, WhatsApp, view
│   │
│   ├── dashboard/
│   │   ├── Sidebar.tsx              # Desktop sidebar + mobile bottom nav
│   │   ├── EventCard.tsx            # Picture, date, days left, replies, edit/send/view
│   │   ├── InviteThumb.tsx          # Any invitation as a small picture
│   │   ├── ReplyList.tsx            # Guest replies
│   │   ├── ShareLink.tsx            # Link, copy, WhatsApp; exports LinkButtons (also for one guest)
│   │   └── EmptyState.tsx           # Empty state with CTA to create first event
│   │
│   ├── landing/
│   │   ├── Hero.tsx                 # Whole-screen occasion colour, alpona and ডালা (Alpona, Dala, dala-items)
│   │   ├── HowItWorks.tsx           # Four steps beside a phone (PhoneFrame)
│   │   ├── TemplatesPreview.tsx     # Design cards with category filter. Home: animated designs; /templates (`full`): earlier ones below
│   │   ├── Pricing.tsx              # 4-tier pricing table (Free/Basic/Wedding/Premium)
│   │   └── Footer.tsx               # Dark footer, 2-column links, branding
│   │
│   └── templates/                   # Invite designs: eleven animated ones and 36 earlier static ones
│       ├── TemplateRenderer.tsx     # Resolves template + color scheme → renders correct component
│       ├── animated/                # The eleven animated designs, in Bangla and English
│       │   ├── AnimatedInvite.tsx   # Cover → tap → scene → details. SCENES maps design id → scene and name font
│       │   ├── InviteDetails.tsx    # Message, countdown, schedule, gallery, RSVP below the scene
│       │   ├── stage.tsx            # Shared pieces: Layer, Piece, Names, OpenWords, TapHint, go()
│       │   └── scenes/              # One drawing per design
│       ├── wedding/
│       │   ├── BloomTemplate.tsx    # Free — cream/terracotta, countdown, gallery, RSVP
│       │   ├── MidnightTemplate.tsx # Premium — dark/gold, 3 color schemes
│       │   ├── MinimaaTemplate.tsx  # Premium — minimal black/white, 3 color schemes
│       │   ├── GardenTemplate.tsx   # Premium — botanical green, 3 color schemes
│       │   └── RoyalTemplate.tsx    # Premium — deep purple/gold, 3 color schemes
│       ├── birthday/
│       │   ├── ConfettiTemplate.tsx # Free — pink/yellow, canvas-confetti on load
│       │   ├── NeonTemplate.tsx     # Premium — neon pink/cyan, 3 color schemes
│       │   ├── PastelDreamTemplate.tsx # Premium — soft pastels, 3 color schemes
│       │   ├── BoldLoudTemplate.tsx # Premium — orange/lime, 3 color schemes
│       │   └── ElegantAgeTemplate.tsx  # Premium — dark navy/gold, 3 color schemes
│       ├── corporate/
│       │   ├── CleanDeskTemplate.tsx   # Free — navy/blue, clean layout
│       │   ├── SummitTemplate.tsx      # Premium — dark/cyan, 3 color schemes
│       │   ├── BoardroomTemplate.tsx   # Premium — dark/gold, 3 color schemes
│       │   ├── LaunchTemplate.tsx      # Premium — teal/orange, 3 color schemes
│       │   └── GalaNightTemplate.tsx   # Premium — gold/champagne, 3 color schemes
│       ├── engagement/
│       │   ├── FirstYesTemplate.tsx    # Free — rose/gold
│       │   ├── GoldenRingTemplate.tsx  # Premium — champagne/gold, 3 color schemes
│       │   ├── ModernLoveTemplate.tsx  # Premium — terracotta/green, 3 color schemes
│       │   ├── StoryTemplate.tsx       # Premium — warm brown, 3 color schemes
│       │   └── CelestialTemplate.tsx   # Premium — periwinkle/blush, 3 color schemes
│       ├── festive/
│       │   ├── CrescentTemplate.tsx      # Free — green/gold (Eid)
│       │   ├── LanternTemplate.tsx       # Premium — teal/amber, 3 color schemes (Eid)
│       │   ├── IftarTableTemplate.tsx    # Premium — terracotta/amber, 3 color schemes (Eid)
│       │   ├── GeometricTemplate.tsx     # Premium — green/gold geometric, 3 color schemes (Eid)
│       │   ├── FestiveNightTemplate.tsx  # Premium — gold/crimson, 3 color schemes (Eid)
│       │   ├── DiyasTemplate.tsx         # Premium — saffron/vermillion, 3 color schemes (Puja)
│       │   ├── FloralMandapTemplate.tsx  # Premium — marigold/crimson, 3 color schemes (Puja)
│       │   ├── GoldenPrayerTemplate.tsx  # Premium — maroon/gold, 3 color schemes (Puja)
│       │   ├── MidnightGalaTemplate.tsx  # Premium — black/champagne, 3 color schemes (NYE)
│       │   ├── FireworksNightTemplate.tsx # Premium — dark navy/gold, 3 color schemes (NYE)
│       │   └── MidnightGlamTemplate.tsx  # Premium — black/silver, 3 color schemes (NYE)
│       ├── other/
│       │   ├── SimpleTemplate.tsx      # Free — clean black/white
│       │   ├── ReunionTemplate.tsx     # Premium — warm brown/gold, 3 color schemes
│       │   ├── GraduationTemplate.tsx  # Premium — navy/gold, 3 color schemes
│       │   ├── HousewarmingTemplate.tsx # Premium — terracotta/green, 3 color schemes
│       │   └── AnniversaryTemplate.tsx # Premium — crimson/gold, 3 color schemes
│       └── shared/
│           ├── RSVPForm.tsx            # Shared RSVP form (validation, sub-event checkboxes, success)
│           ├── CountdownTimer.tsx      # Live countdown used by templates
│           ├── DawatBranding.tsx       # "Made with Dawatio" badge for free plan
│           ├── Gallery.tsx             # Image gallery grid
│           ├── MapEmbed.tsx            # Venue map embed
│           ├── ShareBar.tsx            # Share buttons row
│           └── SubEventCard.tsx        # Sub-event card in schedule sections
│
└── lib/
    ├── dummy-data.ts                # All mock data and types (see Data Layer section)
    ├── templates-data.ts            # TEMPLATE_CONFIGS — color schemes + TemplateProps type
    ├── template-utils.tsx           # TemplateRenderer component + getPreviewEvent helper
    ├── template-content.ts          # resolveContent() — merges user overrides over per-template defaults
    ├── events-store.ts              # localStorage CRUD for events + draft helpers
    ├── auth-context.tsx             # AuthProvider + useAuth + useRequireAuth
    ├── motion.ts                    # Shared animation variants/tokens
    ├── useCreateDraft.ts            # Hook: autosave create-form state to localStorage
    ├── useHijriDate.ts              # gregorianToHijri() + formatHijriDate()
    ├── resize-image.ts              # Shrinks a photo to 1200px before saving
    └── utils.ts                     # cn(), daysUntil()
```

---

## Data Layer

### Authentication (`src/lib/auth-context.tsx`)

Client-side only. No API calls.

- **Demo credentials:** `demo@example.com` / `demo1234`
- `AuthProvider` wraps the entire app in `layout.tsx`
- Login stores `isLoggedIn = 'true'` in `localStorage`
- `useAuth()` — returns `{ user, isLoading, login, logout }`
- `useRequireAuth()` — redirects to `/login` if not authenticated; used in dashboard layout

### Events Store (`src/lib/events-store.ts`)

Hybrid localStorage store. Seed data (DUMMY_EVENTS) is always present; user-created events are stored in `localStorage` under key `dawat_events`. Edits to dummy events are stored separately under `dawat_event_updates`.

| Function               | Purpose                                                           |
| ---------------------- | ----------------------------------------------------------------- |
| `getAllEvents()`       | Own events (newest first), then DUMMY_EVENTS with their edits     |
| `getEventById(id)`     | Lookup by id                                                      |
| `getEventBySlug(slug)` | Lookup by URL slug (for public invite page)                       |
| `getRsvps(eventId)`    | Replies, newest first (samples for `evt_01`)                      |
| `addRsvp(eventId, form)` | Saves a guest's reply under `dawat_rsvps`                       |
| `countPeople(replies)` | People coming, adding up the number each guest gave               |
| `canDelete(id)` / `deleteEvent(id)` | Own events only. Deletes its replies too             |
| `saveEvent(event)`     | Updates existing event (handles dummy vs. user events separately) |
| `addNewEvent(event)`   | Appends new event to localStorage                                 |
| `saveDraft(data)`      | Saves create-form draft to `dawat_draft_create` key               |
| `loadDraft<T>()`       | Loads draft; returns null if missing or parse fails               |
| `clearDraft()`         | Removes draft key                                                 |

`addNewEvent` and `saveEvent` return `false` when the browser has no room left. Show an error then.

Replies and events live only in one browser. A guest on another phone can't open a new invitation or reply to it until there is a server.

SSR-safe — all functions check `typeof window` before accessing `localStorage`.

### Animated designs (`src/components/templates/animated/`)

Eleven designs: `salam`, `holud`, `nouka`, `nikah`, `boubhat`, `paan`, `nagordola`, `chandraat`, `kashphul`, `kantha`, `udbodhon`.

- `DawatEvent.language` (`bn` | `en`, default `bn`) sets the language of the invitation. The host picks it in the create form and the edit page. Wording is in `src/lib/i18n/invite.ts`.
- **The host's own words:** `DawatEvent.wording` keeps only the lines the host changed: greeting, headings, reply form, last line, WhatsApp text. `inviteWords(event)` puts them over our wording, and `WordingFields.tsx` is the form for it. `WORD_GROUPS` lists what can be changed. An emptied line disappears if it is in `CAN_HIDE`; the others go back to our wording, so no button is ever blank.
- **Greeting:** each design has its own default (`greeting` in `designText`), shown by `<Greeting>` in `stage.tsx`. `salam` also has `arabic`, live text in Amiri that a pen writes from right to left.
- `play` on `TemplateRenderer`: `tap` (a guest opens it), `loop` (design cards), `still` (already open, no movement; used with `disableEffects`), `cover` (like `still`, first screen only, for small pictures).
- **A guest's name:** `/i/<slug>#to=<name>` greets that guest on the cover and inside, and fills in the reply form. The Send page makes these links (`getInviteUrl(slug, guest)` in `src/lib/site.ts`). The name comes after `#`, so it never reaches a server.
- **Plays by itself:** 5 seconds after opening, the page scrolls slowly to the end (`useAutoScroll.ts`). Any touch, click, key or scroll stops it for good. It is off when the phone is set to reduce motion.
- **Photos and video:** `coverImage` is the main photo, shown first after the opening. `templateContent.video` is the id of a video kept in IndexedDB (`src/lib/video-store.ts`, up to 50 MB). It plays without sound while on screen.
- **Parents:** `coupleParents` shows under the couple's names, on designs with `coupleNames`.
- Scenes are drawn on a 400×720 sheet. `u(n)` is n units of that sheet, so a scene scales to any size. A frame sets its height with `--stage-h` (default: the screen).
- `go(open, closed, opened, seconds, delay)` gives the style for each opening movement. Every scene must end as a finished picture, because reduced motion shows only that.

**To add one:** a scene in `scenes/`, a line in `SCENES`, its words in `designText`, an entry in `ANIMATED_CONFIGS`, and an entry in `TEMPLATES` with `animated: true`.

### Template Config (`src/lib/templates-data.ts`)

`TEMPLATE_CONFIGS` — one entry per template. Each config has:

- `id` — matches `DawatEvent.template`
- `name` — display name
- `colorSchemes: ColorScheme[]` — 3 schemes for premium templates, `[]` for free

**`ColorScheme` interface:**

```ts
interface ColorScheme {
  id: number; // 1 | 2 | 3
  label: string; // e.g. "Classic", "Warm", "Midnight"
  bg: string; // main background
  surface: string; // card / secondary section bg
  primary: string; // main accent (buttons, headings)
  secondary: string;
  text: string; // body text
  muted: string; // captions / secondary text
}
```

**`TemplateProps` interface** (passed to every template component):

```ts
interface TemplateProps {
  event: DawatEvent;
  branding?: boolean;
  onRsvpSubmit?: (data: RSVPData) => void;
  colors?: ColorScheme; // resolved active scheme; undefined = use template defaults
}
```

### Template Utils (`src/lib/template-utils.tsx`)

- `TemplateRenderer` — resolves `event.colorScheme` index → looks up `ColorScheme` from `TEMPLATE_CONFIGS` → passes as `colors` prop to the correct template component. Accepts `disableEffects?: boolean` for thumbnail renders.
- `getPreviewEvent(template)` — builds a sample `DawatEvent` for gallery thumbnails and previews.

### Template Content (`src/lib/template-content.ts`)

`resolveContent(event: DawatEvent)` — merges `event.templateContent` user overrides over per-template hardcoded defaults. All template components call this at the top of their render function.

### Dummy Data (`src/lib/dummy-data.ts`)

**DUMMY_USER**

```ts
{ email: 'demo@example.com', password: 'demo1234', name: 'Jabid Rahman', avatar: null }
```

**DUMMY_EVENTS** — 2 seed events:

- `evt_01` — "নাদিয়া ও রাফিকের বিয়ে" (slug `nadia-rafiq`, design `nouka`, wedding plan, 3 ceremonies). The home page links to it
- `evt_02` — "আরিয়ানের প্রথম জন্মদিন" (design `nagordola`, free plan, 1 ceremony)

**`DawatEvent` key fields:**

```ts
{
  template: string       // template id
  colorScheme?: number   // 1 | 2 | 3 — which ColorScheme to apply (default 1)
  subEvents: SubEvent[]
  plan: 'free' | 'basic' | 'wedding' | 'premium'
  // ...
}
```

**DUMMY_RSVPS** — 15 sample RSVPs for `evt_01`

**TEMPLATES** — eleven animated designs and 36 older static ones. **The older ones are hidden for now:** `VISIBLE_TEMPLATES` lists only the animated designs, and every place where people choose a design uses it. Invitations that already use an older design still open. To bring the older ones back, remove `t.animated &&` from `VISIBLE_TEMPLATES`. Nine of them stay out even then (`hidden`), because they show invented details. The older designs:

| Category   | Free       | Premium                                                                                                                            |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Wedding    | Bloom      | Midnight, Minimaa, Garden, Royal                                                                                                   |
| Birthday   | Confetti   | Neon, Pastel Dream, Bold & Loud, Elegant Age                                                                                       |
| Corporate  | Clean Desk | Summit, Boardroom, Launch, Gala Night                                                                                              |
| Engagement | First Yes  | Golden Ring, Modern Love, Story, Celestial                                                                                         |
| Festive    | Crescent   | Lantern, Iftar Table, Geometric, Festive Night, Diyas, Floral Mandap, Golden Prayer, Midnight Gala, Fireworks Night, Midnight Glam |
| Other      | Simple     | Reunion, Graduation, Housewarming, Anniversary                                                                                     |

**Plan Tiers:**

| Plan    | Price |
| ------- | ----- |
| free    | ৳0    |
| basic   | ৳299  |
| wedding | ৳599  |
| premium | ৳999  |

`planSatisfies(currentPlan, requiredPlan)` — returns `true` if current plan meets or exceeds required plan tier.

---

## Pages & Routes

| Route                           | Auth | Component                               | Description           |
| ------------------------------- | ---- | --------------------------------------- | --------------------- |
| `/`                             | No   | `(marketing)/page.tsx`                  | Landing page          |
| `/templates`                    | No   | `(marketing)/templates/page.tsx`        | Full template gallery |
| `/login`                        | No   | `(auth)/login/page.tsx`                 | Login form            |
| `/register`                     | No   | `(auth)/register/page.tsx`              | Register form         |
| `/dashboard`                    | Yes  | `dashboard/page.tsx`                    | Event list            |
| `/dashboard/create`             | Yes  | `dashboard/create/page.tsx`             | Create an invitation  |
| `/dashboard/account`            | Yes  | `dashboard/account/page.tsx`            | Profile + logout      |
| `/dashboard/welcome`            | Yes  | `dashboard/welcome/page.tsx`            | After registering     |
| `/dashboard/events/[id]`        | Yes  | `dashboard/events/[id]/page.tsx`        | Event overview        |
| `/dashboard/events/[id]/edit`   | Yes  | `dashboard/events/[id]/edit/page.tsx`   | Edit event (5 tabs)   |
| `/dashboard/events/[id]/guests` | Yes  | `dashboard/events/[id]/guests/page.tsx` | Guest replies         |
| `/dashboard/events/[id]/share`  | Yes  | `dashboard/events/[id]/share/page.tsx`  | Share tools           |
| `/i/[slug]`                     | No   | `i/[slug]/page.tsx`                     | Public invite page    |

---

## Feature Implementation Status

### Phase 1 — Foundation & Landing Page

- [x] Next.js + TypeScript + Tailwind v4 + App Router
- [x] Motion installed and configured
- [x] Fonts kept in the project (`public/fonts`)
- [x] CSS variables in `globals.css`
- [x] `/lib/dummy-data.ts` with all mock data
- [x] `/lib/motion.ts` with animation tokens
- [x] Hero section (alpona, ডালা for Holud, Nikah and Bou-bhat, CTAs)
- [x] How It Works section (four steps beside a phone)
- [x] Try two names on a real design before signing up
- [x] Templates showcase — home page preview (first 6) + full gallery page with filter tabs
- [x] Pricing table (4 tiers, Wedding highlighted)
- [x] Footer (dark, links, branding)

### Phase 2 — Auth

- [x] Login page (dummy auth, error state, redirect)
- [x] Register page (validation, success animation, redirect)
- [x] Auth guard via `useRequireAuth` in dashboard layout
- [x] `AuthProvider` + `useAuth` context
- [x] Form beside a playing design

### Phase 3 — Dashboard

- [x] Dashboard layout with Sidebar (desktop + mobile bottom nav)
- [x] Events list with a picture of each invitation, empty state
- [x] Event page: replies, people coming (total and for each ceremony), schedule, latest replies
- [x] Edit page: details, ceremonies, design and colour, photos and sections, link and delete
- [x] Replies page: filter by coming or not. A reply on the invitation arrives here (same browser only)
- [x] Share page — copy link, WhatsApp share, QR code (qrcode.react)
- [x] Account page: name, email, language, log out

### Phase 4 — Create Event Flow

- [x] Step 1: design cards by occasion, preview, colour
- [x] Step 2: language, title, names, date (Hijri secondary), ceremonies, words for guests
- [x] Step 3: photos and which sections show (skippable)
- [x] Live preview: beside the form, or a strip above it on phones
- [x] Autosave draft to localStorage; restore-on-return toast with Discard action
- [x] Success screen: link, WhatsApp, view
- [x] Hijri date support — tabular algorithm, shown alongside Gregorian in ceremony cards and date picker
- [x] Colour choice, kept from the preview and changeable later

### Phase 5 — Templates (11 animated, 36 older)

- [x] Eleven animated designs in Bangla and English (Islamic calligraphy, wedding, holud, nikah, bou-bhat, engagement, birthday, Eid, puja, aqiqah, opening)
- [x] 36 static template components across 6 categories (wedding/birthday/corporate/engagement/festive/other)
- [x] 30 premium templates support 3 color schemes each via `colors?: ColorScheme` prop
- [x] 6 free templates render with hardcoded colors (no scheme picker shown)
- [x] `TemplateRenderer` resolves active scheme from event and passes to template
- [x] `TemplatePreviewSheet` — shared bottom-sheet component used by create flow, `/templates`, and home page; scheme swatches + labels in header; mobile/desktop view toggle; footer with select/cancel only in create flow
- [x] RSVPForm (shared: name, coming or not, how many people, which ceremonies, message)
- [x] "Made with Dawatio" branding on free plan invites

### Phase 6 — Plan Gates & Upgrade

- [ ] Plan limits. Plans show prices only; nothing is locked. `PlanGate` and its upgrade window are kept but not used
- [x] `planSatisfies()` utility for plan comparison
- [ ] Actual payment integration (intentionally out of scope)

### Phase 7 — Polish & Micro-interactions

- [x] Page-level entrance animations (Motion fadeUp/stagger)
- [x] Button hover/tap scale animations
- [x] Card hover lift effect (EventCard)
- [x] Toast notifications (Sonner — success/info/error)
- [x] Countdown timer (Countdown component)
- [x] AnimatePresence on modals and sheets
- [x] whileInView on landing sections
- [x] Responsive layout (mobile sidebar → bottom nav)
- [ ] Page transition AnimatePresence between routes

---

## Known Gaps / Not Implemented

| Item                   | Notes                                      |
| ---------------------- | ------------------------------------------ |
| Accounts               | Only the demo account. Registering opens it too |
| Server                 | Events, photos and replies stay in one browser |
| Payment and plan limits | Not built                                 |
| Guest list, reminders, export | Not built. Their buttons were removed |
| Page route transitions | AnimatePresence not wired at layout level  |

---

## Dev Notes

- **Test login:** `demo@example.com` / `demo1234`
- **Image placeholders:** `https://picsum.photos/` used as default gallery images — overridable via Content tab
- **No API calls anywhere** — all data from `dummy-data.ts` or `localStorage`
- **Theme:** Light only — no dark mode
- **AGENTS.md / CLAUDE.md note:** Read `node_modules/next/dist/docs/` before writing Next.js code — this version may differ from training data
- **Tailwind v4:** No `tailwind.config.*` file — theme defined entirely in `globals.css` via `@theme {}` and PostCSS via `postcss.config.mjs`
- **`cn()` utility:** Always use for conditional Tailwind classes to avoid conflicts
- **SSR safety:** Any code touching `localStorage` must check `typeof window !== 'undefined'`
- **Color schemes:** Free templates have `colorSchemes: []` in TEMPLATE_CONFIGS — no picker is shown. Premium templates have 3 schemes; `DawatEvent.colorScheme` is 1-indexed (1/2/3), converted to 0-indexed array access in `TemplateRenderer`
- **Category rename:** `'eid'` → `'festive'` everywhere (types, data, UI). Festive covers Eid, Puja, NYE, and future festive occasions. Template folder is `src/components/templates/festive/`
