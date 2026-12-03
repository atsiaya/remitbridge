# RemitBridge

Marketing site and developer docs for RemitBridge: a self-custody USD wallet on a global payment rail, with remittance, local payments and virtual cards.
Next.js 16 (App Router), React 19, Tailwind CSS 4.

## Run it

```bash
pnpm install
cp .env.example .env.local   # optional: set the site URL
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production
```

## Where to edit things

| What | File |
| --- | --- |
| Brand name, contact details, nav, footer links, app link, API base URL, licence notice | `lib/site.ts` |
| API docs content | `lib/docs.ts` |
| Fees (transfer %, minimum, card price) | `lib/pricing.ts` |
| Countries and payout methods | `lib/corridors.ts` |
| Exchange-rate source (mid-market, cached 1 hour) | `lib/rates.ts` |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |

Pricing, FAQ answers and the calculator all read from `lib/pricing.ts`, so a fee change
only needs editing once.

## Get the app flow

Every "Get the app" button goes to `/app`, which sends phones to the OneLink in `lib/site.ts`
(`appDownloadUrl`) and everyone else to `/download` (QR code + button).

## Developer docs

`/developers` renders from `lib/docs.ts` (endpoints, parameters, curl/Node/Python samples,
webhook events). The API described there is a proposed design: edit it to match your backend
and set `apiBaseUrl` in `lib/site.ts`.

## Before you launch

- Fill `licenseNotice` in `lib/site.ts` with your real licence or registration details.
- Confirm every number in `lib/pricing.ts` and every country in `lib/corridors.ts`.
- Have a lawyer review `/terms-of-service` and `/privacy-policy`.
- Set `NEXT_PUBLIC_SITE_URL` to your production domain.
