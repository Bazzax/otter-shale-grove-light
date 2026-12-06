import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import {
  AMAZON_ASSOCIATE_TAG,
  catalog,
  isAmazonHostedImage,
  lifestyleImageSrc,
  productDisplaySrc,
  productShowsAmazonImage,
} from "./catalog.ts";

const DOCK_SLUG = "ugreen-6-in-1-dual-monitor-dock";

describe("lifestyle product photos", () => {
  it("attaches 20 local lifestyle photos and keeps the dual-monitor dock on Amazon", () => {
    const withLifestyle = catalog.filter((product) => product.lifestyleImage);
    const dock = catalog.find((product) => product.slug === DOCK_SLUG);

    assert.equal(withLifestyle.length, 20);
    assert.ok(dock);
    assert.equal(dock.lifestyleImage, undefined);
    assert.equal(productDisplaySrc(dock), dock.image);
    assert.equal(productShowsAmazonImage(dock), true);
  });

  it("keeps Amazon listing URLs on `image` and prefers lifestyle for display", () => {
    for (const product of catalog) {
      assert.equal(isAmazonHostedImage(product.image), true);
      if (product.slug === "momax-70w-travel-adapter") {
        assert.equal(product.affiliateUrl, undefined);
      } else {
        assert.ok(product.affiliateUrl);
        assert.match(product.affiliateUrl, new RegExp(`[?&]tag=${AMAZON_ASSOCIATE_TAG}\\b`));
      }

      if (!product.lifestyleImage) continue;
      assert.equal(product.lifestyleImage, lifestyleImageSrc(product.slug));
      assert.ok(product.lifestyleAlt);
      assert.equal(productDisplaySrc(product), product.lifestyleImage);
      assert.equal(productShowsAmazonImage(product), false);
      assert.ok(
        existsSync(new URL(`../../public${product.lifestyleImage}`, import.meta.url)),
        `missing file for ${product.slug}`,
      );
    }
  });
});

describe("ugreen-65w-gan price", () => {
  it("keeps a finite GBP snapshot so Product JSON-LD can emit offers.price", () => {
    const product = catalog.find((item) => item.slug === "ugreen-65w-gan");
    assert.ok(product);
    assert.equal(typeof product.price, "number");
    assert.ok(Number.isFinite(product.price));
    assert.equal(product.price, 20.99);
  });
});

describe("anker-240w-right-angle-cable price", () => {
  it("omits a GBP snapshot when Amazon UK has no new buy box", () => {
    const product = catalog.find((item) => item.slug === "anker-240w-right-angle-cable");
    assert.ok(product);
    assert.equal(product.price, undefined);
  });
});

describe("logitech-desk-mat-studio price", () => {
  it("keeps the Amazon-sold new price, not a third-party offer", () => {
    const product = catalog.find((item) => item.slug === "logitech-desk-mat-studio");
    assert.ok(product);
    assert.equal(product.price, 16.99);
  });
});

describe("momax-70w-travel-adapter price", () => {
  it("omits a GBP snapshot and Amazon buy link when the listing is gone", () => {
    const product = catalog.find((item) => item.slug === "momax-70w-travel-adapter");
    assert.ok(product);
    assert.equal(product.price, undefined);
    assert.equal(product.affiliateUrl, undefined);
    assert.match(
      product.details.join(" "),
      /No longer listed on Amazon UK \(checked 4 Dec 2026\)/,
    );
  });
});

describe("arzopa-z1fc-portable-monitor price", () => {
  it("keeps the 6 Dec 2026 Amazon UK snapshot without Prime wording", () => {
    const product = catalog.find((item) => item.slug === "arzopa-z1fc-portable-monitor");
    assert.ok(product);
    assert.equal(product.price, 119.99);
    const copy = [product.description, product.alNote, ...product.details].join(" ");
    assert.match(copy, /£119\.99/);
    assert.match(copy, /checked 6 Dec 2026/);
    assert.doesNotMatch(copy, /Prime member/);
    assert.doesNotMatch(copy, /standard £129\.99/);
  });
});

describe("samsung-t7-ssd-2tb price", () => {
  it("keeps the 6 Dec 2026 Amazon UK snapshot", () => {
    const product = catalog.find((item) => item.slug === "samsung-t7-ssd-2tb");
    assert.ok(product);
    assert.equal(product.price, 286.98);
    assert.match(product.description, /£286\.98 \(RRP £457\.89\)/);
    assert.match(product.description, /6 Dec 2026/);
  });
});

