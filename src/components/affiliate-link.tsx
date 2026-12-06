import { ExternalLink } from "lucide-react";
import { AmazonOutboundLink } from "@/components/amazon-outbound-link";
import type { AffiliatePlacement } from "@/lib/affiliate-click";
import { cn } from "@/lib/utils";

export function AffiliateLink({
  href,
  label,
  className,
  placement,
  asin,
  product,
}: {
  href: string;
  label: string;
  className?: string;
  placement: AffiliatePlacement;
  asin?: string;
  product?: string;
}) {
  return (
    <AmazonOutboundLink
      href={href}
      placement={placement}
      asin={asin}
      product={product}
      rel="noopener noreferrer nofollow sponsored"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium text-ink shadow-[var(--shadow-border)] transition-[box-shadow,color] duration-150 hover:text-clay hover:shadow-[var(--shadow-border-hover)]",
        className,
      )}
    >
      Shop on {label}
      <ExternalLink className="size-4" />
    </AmazonOutboundLink>
  );
}
