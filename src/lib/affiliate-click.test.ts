import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AFFILIATE_CLICK_EVENT,
  affiliateClickProperties,
  extractAsin,
} from "./affiliate-click.ts";

describe("extractAsin", () => {
  it("reads a /dp/ ASIN from a tagged Amazon UK URL", () => {
    assert.equal(
      extractAsin("https://www.amazon.co.uk/dp/B0CJCBQYDY?tag=alsaidropship-21"),
      "B0CJCBQYDY",
    );
  });

  it("returns undefined for search URLs", () => {
    assert.equal(
      extractAsin("https://www.amazon.co.uk/s?k=chargers&tag=alsaidropship-21"),
      undefined,
    );
  });
});

describe("affiliateClickProperties", () => {
  it("builds affiliate_click properties with asin, product, page, placement", () => {
    const properties = affiliateClickProperties({
      href: "https://www.amazon.co.uk/dp/B094JHYK55?tag=alsaidropship-21",
      placement: "shop-buy",
      product: "ugreen-65w-gan",
      page: "/shop/ugreen-65w-gan",
    });

    assert.equal(AFFILIATE_CLICK_EVENT, "affiliate_click");
    assert.deepEqual(properties, {
      page: "/shop/ugreen-65w-gan",
      placement: "shop-buy",
      asin: "B094JHYK55",
      product: "ugreen-65w-gan",
    });
  });

  it("omits asin and product when they are unknown", () => {
    const properties = affiliateClickProperties({
      href: "https://www.amazon.co.uk/s?k=USB-C+hubs&tag=alsaidropship-21",
      placement: "ask-al-search",
      page: "/ask-al",
    });

    assert.deepEqual(properties, {
      page: "/ask-al",
      placement: "ask-al-search",
    });
  });

  it("prefers an explicit asin over the URL", () => {
    const properties = affiliateClickProperties({
      href: "https://www.amazon.co.uk/dp/B0CJCBQYDY?tag=alsaidropship-21",
      placement: "guide-inline",
      asin: "B0BNL225SQ",
      product: "ARZOPA A1",
      page: "/guides/portable-monitor-laptop-second-screen",
    });

    assert.equal(properties.asin, "B0BNL225SQ");
    assert.equal(properties.product, "ARZOPA A1");
  });
});
