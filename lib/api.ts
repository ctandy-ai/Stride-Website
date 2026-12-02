/**
 * Lead API endpoint — reads from env so staging branch can point to /staging/lead
 * Set NEXT_PUBLIC_LEAD_ENDPOINT in Vercel preview env to override.
 */
export const LEAD_ENDPOINT =
  process.env.NEXT_PUBLIC_LEAD_ENDPOINT ||
  "https://api.stridephysiohealth.com.au/lead";
