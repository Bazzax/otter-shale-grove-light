export const PRICE_LOCALE = "en-GB";
export const PRICE_CURRENCY = "GBP";

export function formatPrice(amount: number) {
  const pence = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat(PRICE_LOCALE, {
    style: "currency",
    currency: PRICE_CURRENCY,
    minimumFractionDigits: pence ? 2 : 0,
    maximumFractionDigits: pence ? 2 : 0,
  }).format(amount);
}

/** Whole-bay display helper. Amazon picks are GBP listing snapshots. */
export function formatProductPrice(product: { price?: number; affiliateUrl?: string }) {
  if (product.price == null) {
    return product.affiliateUrl == null ? "No longer listed" : "Check price on Amazon";
  }
  return formatPrice(product.price);
}
