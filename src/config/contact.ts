/**
 * Centralised contact & domain configuration for WORLDBUILDING.
 * Leave unconfigured values empty so personal data is never collected
 * or routed to placeholder channels.
 */

export const SITE_CONFIG = {
  brandName: "WORLDBUILDING",
  tagline: "From the first click to the daily clock-in.",
  // Set NEXT_PUBLIC_SITE_URL when a production domain is connected.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, ""),
  // Owner-provided digits-only international WhatsApp number (e.g. "9198XXXXXXXX").
  whatsappDigits: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  // Optional verified server endpoint for direct brief submission.
  briefEndpoint: (process.env.NEXT_PUBLIC_BRIEF_ENDPOINT ?? "").trim(),
  // Optional public business email if configured.
  contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim(),
} as const;

export function hasWhatsAppConfigured(): boolean {
  return SITE_CONFIG.whatsappDigits.length >= 10;
}

export function buildWhatsAppHref(briefText: string): string | null {
  if (!hasWhatsAppConfigured()) return null;
  const encoded = encodeURIComponent(briefText);
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encoded}`;
}
