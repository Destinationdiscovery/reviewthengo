# AGENTS.md

- Claim Pack checkout runs on Supabase edge functions (see docs/stripe-setup.md), not TanStack server routes. Why: the existing checkout, webhook and download code was built and documented that way.
- `supabase/functions/_shared/claimPackBundle.js` is generated from `src/lib/claim-pack/edge.ts` with `bun run build:pack-bundle`; never edit it by hand, rebuild and redeploy the three checkout functions after generator changes. Why: edge functions cannot import app source, and one generator must serve both.
