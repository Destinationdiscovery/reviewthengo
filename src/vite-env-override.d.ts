/// <reference types="vite/client" />

// Declare the env vars this app reads so that strict
// noPropertyAccessFromIndexSignature allows dot access on import.meta.env.
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string;
  readonly VITE_SUPABASE_PROJECT_ID: string;
  // Stripe Payment Links for the Claim Pack and the Money Guide.
  // Public link URLs, not secret keys. Empty until Tommy connects Stripe.
  readonly VITE_STRIPE_PACK_PAYMENT_LINK?: string;
  readonly VITE_STRIPE_GUIDE_PAYMENT_LINK?: string;
}
