# Al's AI Drop Ship

UK Amazon Associate site (tag `alsaidropship-21`). Shop pages, guides, and Ask Al all send buyers to tagged amazon.co.uk listings.

## Affiliate click tracking

Every outbound Amazon link renders through `AmazonOutboundLink` (`src/components/amazon-outbound-link.tsx`), which calls `track()` from `@vercel/analytics`.

| | |
| --- | --- |
| Event | `affiliate_click` |
| Properties | `asin` (when known), `product` (slug or name), `page` (pathname), `placement` |

`placement` values: `shop-buy`, `shop-image`, `guide-card`, `guide-inline`, `guide-image`, `guide-source`, `ask-al-search`.

`<Analytics />` is mounted in the root document. Custom events only appear in production — the package does not send in development.

To verify: Vercel project → Analytics → Custom Events, filter on `affiliate_click`. Custom events need a Pro or Enterprise plan.
