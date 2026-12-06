import { track } from "@vercel/analytics";

/** Vercel Web Analytics custom event for tagged Amazon UK outbound clicks. */
export const AFFILIATE_CLICK_EVENT = "affiliate_click";

export const AFFILIATE_PLACEMENTS = [
  "shop-buy",
  "shop-image",
  "guide-card",
  "guide-inline",
  "guide-image",
  "guide-source",
  "ask-al-search",
] as const;

export type AffiliatePlacement = (typeof AFFILIATE_PLACEMENTS)[number];

export type AffiliateClickInput = {
  href: string;
  placement: AffiliatePlacement;
  asin?: string;
  product?: string;
  page?: string;
};

const ASIN_RE = /\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:[/?]|$)/i;

/** Pull an Amazon ASIN from a product URL when the caller did not pass one. */
export function extractAsin(href: string): string | undefined {
  const match = href.match(ASIN_RE);
  return match?.[1]?.toUpperCase();
}

/** Flat string props for `track()` — Vercel rejects nested objects and `undefined`. */
export function affiliateClickProperties(input: AffiliateClickInput): Record<string, string> {
  const asin = input.asin ?? extractAsin(input.href);
  const page =
    input.page ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const properties: Record<string, string> = {
    page,
    placement: input.placement,
  };
  if (asin) properties.asin = asin;
  if (input.product) properties.product = input.product;
  return properties;
}

/**
 * Fire `affiliate_click` through Vercel Analytics.
 * Safe on the server (no-op) and in development (the package does not send).
 * Links open in a new tab, so the beacon is not cancelled by navigation.
 */
export function trackAffiliateClick(input: AffiliateClickInput) {
  track(AFFILIATE_CLICK_EVENT, affiliateClickProperties(input));
}
