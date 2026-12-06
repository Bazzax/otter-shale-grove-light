import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { trackAffiliateClick, type AffiliatePlacement } from "@/lib/affiliate-click";

export const AMAZON_OUTBOUND_REL = "sponsored nofollow noopener";

type AmazonOutboundLinkProps = {
  href: string;
  placement: AffiliatePlacement;
  asin?: string;
  product?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target">;

function emitClick({
  href,
  placement,
  asin,
  product,
}: Pick<AmazonOutboundLinkProps, "href" | "placement" | "asin" | "product">) {
  trackAffiliateClick({ href, placement, asin, product });
}

/**
 * Every tagged Amazon UK outbound link. Click (and middle-click) fires
 * `affiliate_click` before the new tab opens.
 */
export function AmazonOutboundLink({
  href,
  placement,
  asin,
  product,
  rel = AMAZON_OUTBOUND_REL,
  children,
  onClick,
  onAuxClick,
  ...rest
}: AmazonOutboundLinkProps) {
  const record = () => emitClick({ href, placement, asin, product });

  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel={rel}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        record();
        onClick?.(event);
      }}
      onAuxClick={(event: MouseEvent<HTMLAnchorElement>) => {
        if (event.button === 1) record();
        onAuxClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
