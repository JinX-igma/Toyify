# Toyify

Toyify turns a photo into a Pixel bead pattern, desk figure, or acrylic keychain
preview. The interface includes Chinese/English switching, mouse-reactive motion,
and a provider-neutral generator API hook.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

## Generator API hook

The upload flow calls `POST /api/toyify` with a multipart form containing:

- `image`: the uploaded image file
- `product`: `bead`, `figure`, or `keychain`
- `language`: `zh` or `en`

Without configuration, the route returns a safe local-preview response. For the
first-party OpenAI path, set `OPENAI_API_KEY` and optionally
`TOYIFY_OPENAI_MODEL` (defaults to `gpt-image-2`) in the local runtime. The
route keeps the key server-side and sends uploaded photos to the Image API edit
endpoint. If `OPENAI_API_KEY` is absent, the route can still forward the same
multipart payload to `TOYIFY_GENERATOR_API_URL` with an optional
`TOYIFY_GENERATOR_API_KEY`.

Provider secrets and local API configuration are excluded by `.gitignore`.
Only `.env.example` is intended to be committed.

## Pixel grid and showcase assets

Pixel previews are quantized in the browser to a fixed default `24 × 24` grid
with 576 cells. The workbench also supports `16 × 16` and `32 × 32` presets,
keeps every cell assigned to a fixed Toyify palette color, and allows painting,
erasing, grid toggling, undo/redo, and reset directly in the browser. The
palette lists every HEX value and its exact point count.

Uploaded photos use a square crop selector. The initial frame is centered, the
user can drag it over the visible image, and the selected square is used both
for the generation request and for local pixel sampling. `Center crop` restores
the automatic centered range.

The Pixel Lab also loads a playable bead-pattern demo before any upload. Users
can edit the demo immediately, then replace it with their own cropped photo at
any time.

The workbench exports a crisp SVG pattern, a row/column CSV quantity list, and
JSON pattern data. `PRINT / PDF` opens the browser print flow, where the user
can save the clear grid and color key as a PDF.

The inspiration wall currently shows three form studies under
`public/demos/community/`: a pixel bead pattern, an acrylic keychain engineering
sheet, and a white desk-pet prototype. These are static showcase assets today
and can later be replaced by records from a popular-work feed.

This site does not use `wrangler.jsonc`.

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

Signed-in visitors receive both `oai-authenticated-user-id` and `oai-authenticated-user-email`. Private Sites require every visitor to sign in; public Sites may also have anonymous visitors, for whom neither header is present.

The user ID is stable for the same user on the same Site and different across Sites. Email and name are intended for display or contact purposes.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const userId = requestHeaders.get("oai-authenticated-user-id");
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the starter and verify its rendered loading skeleton
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)
