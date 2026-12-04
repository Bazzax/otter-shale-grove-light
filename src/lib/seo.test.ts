import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalog, PRODUCT_SLUG_REDIRECTS } from "./catalog.ts";
import { PRICE_CURRENCY } from "./format.ts";
import {
  APP_NAME,
  META_DESCRIPTION_MAX,
  TITLE_MAX,
  clipMetaDescription,
  documentTitle,
  pageHead,
  productJsonLd,
  robotsForQueryParams,
} from "./seo.ts";

const guidesSource = readFileSync(new URL("./guides.ts", import.meta.url), "utf8");
const powerBankBody = readFileSync(new URL("../components/guide-article.tsx", import.meta.url), "utf8");
const robotsTxt = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");

describe("documentTitle", () => {
  it("keeps a full brand suffix when the page name is short", () => {
    const title = documentTitle("Hail Al: Amazon UK tech search");
    assert.equal(title, `Hail Al: Amazon UK tech search | ${APP_NAME}`);
    assert.ok(title.length <= TITLE_MAX);
  });

  it("shortens the suffix before dropping it", () => {
    const title = documentTitle("How to pick a 65W GaN charger that actually travels");
    assert.equal(title, "How to pick a 65W GaN charger that actually travels | Al");
    assert.equal(title.length, 56);
  });

  it("drops the suffix when the page name already fills the SERP slot", () => {
    const title = documentTitle("USB-C dock with dual HDMI: what actually works on the road");
    assert.equal(title, "USB-C dock with dual HDMI: what actually works on the road");
    assert.equal(title.length, 58);
  });

  it("does not double-suffix titles that already include the brand", () => {
    assert.equal(documentTitle(`Briefing | ${APP_NAME}`), `Briefing | ${APP_NAME}`);
  });

  it("leaves a branded homepage title alone", () => {
    const title = documentTitle("Al's Drop Ship: Amazon UK tech picks", { branded: true });
    assert.equal(title, "Al's Drop Ship: Amazon UK tech picks");
    assert.match(title, /Al's Drop Ship/);
  });
});

describe("clipMetaDescription", () => {
  it("leaves copy at or under 160 characters", () => {
    const text = "Yes. A power bank goes in hand luggage, not the hold.";
    assert.equal(clipMetaDescription(text), text);
  });

  it("clips long copy on a word boundary without exceeding 160", () => {
    const long = `${"word ".repeat(50)}end`;
    const clipped = clipMetaDescription(long);
    assert.ok(clipped.length <= META_DESCRIPTION_MAX);
    assert.ok(!clipped.includes("end"));
    assert.match(clipped, /[.!?]$/);
  });
});

describe("robotsForQueryParams", () => {
  it("indexes the clean URL and noindexes query variants", () => {
    assert.equal(robotsForQueryParams(undefined, undefined), "index, follow");
    assert.equal(robotsForQueryParams("", "  "), "index, follow");
    assert.equal(robotsForQueryParams("power bank"), "noindex, follow");
    assert.equal(robotsForQueryParams(undefined, "ugreen-65w-gan"), "noindex, follow");
  });
});

describe("pageHead", () => {
  it("brands, clips, and can noindex query variants while keeping the canonical", () => {
    const indexed = pageHead("Hail Al: Amazon UK tech search", "Search Amazon UK tech.", "/ask-al");
    const variant = pageHead("Hail Al: Amazon UK tech search", "Search Amazon UK tech.", "/ask-al", {
      robots: robotsForQueryParams("gan charger"),
    });
    const titleOf = (head: ReturnType<typeof pageHead>) =>
      head.meta.find((entry) => "title" in entry)?.title;
    const robotsOf = (head: ReturnType<typeof pageHead>) =>
      head.meta.find((entry) => "name" in entry && entry.name === "robots");
    assert.equal(titleOf(indexed), `Hail Al: Amazon UK tech search | ${APP_NAME}`);
    assert.ok((titleOf(indexed) ?? "").length <= TITLE_MAX);
    assert.equal(robotsOf(indexed)?.content, "index, follow");
    assert.equal(robotsOf(variant)?.content, "noindex, follow");
    assert.deepEqual(indexed.links, [{ rel: "canonical", href: "https://alsaidropship.com/ask-al" }]);
  });
});

describe("query-targeted guides", () => {
  it("retitles the power-bank carry guide at the query", () => {
    assert.match(guidesSource, /title: "Can you take a power bank on a plane\?"/);
    assert.match(guidesSource, /heading: "Can you take a power bank on a plane\?"/);
    assert.match(
      guidesSource,
      /Yes\. A power bank goes in hand luggage, not the hold\. Under 100Wh is fine; 100–160Wh needs airline approval; over 160Wh is not allowed\. Check your airline\./,
    );
    assert.match(powerBankBody, /Yes\. You can take a power bank on a plane — in hand luggage, not the hold/);
    assert.match(powerBankBody, /Rules vary by airline, so check the one you booked/);
  });

  it("retitles the portable-monitor guide at the three target phrases", () => {
    assert.match(guidesSource, /title: "Portable monitor for laptop: ARZOPA Z1FC"/);
    assert.match(guidesSource, /heading: "Portable monitor for laptop: ARZOPA portable monitor \(Z1FC\)"/);
    assert.match(guidesSource, /A portable monitor for laptop work/);
    assert.match(guidesSource, /ARZOPA portable monitor this bay lists/);
    assert.match(powerBankBody, /A portable\s+monitor for laptop work/);
    assert.match(powerBankBody, /ARZOPA\s+portable monitor: the ARZOPA Z1FC/);
  });
});

describe("4 Dec 2026 guide restamps", () => {
  it("stamps A1 vs Z1FC on the portable-monitor guide without a shop slug", () => {
    assert.match(guidesSource, /slug: "portable-monitor-laptop-second-screen"[\s\S]*?updated: "2026-12-04"/);
    assert.match(guidesSource, /Z1FC or A1 for a second screen on trains and hotel desks\?/);
    assert.match(guidesSource, /affiliateProduct\("B0BNL225SQ"\)/);
    assert.match(guidesSource, /affiliateProduct\("B0CJCBQYDY"\)/);
    assert.match(powerBankBody, /Z1FC or A1: which ARZOPA to pack\?/);
    assert.match(powerBankBody, /£89\.99 Prime member price \(standard £99\.99\)/);
    assert.match(powerBankBody, /£99\.99 Prime member price \(standard £129\.99\)/);
    assert.match(powerBankBody, /asin="B0BNL225SQ"/);
    assert.doesNotMatch(powerBankBody, /Both were £99\.99/);
    assert.doesNotMatch(powerBankBody, /£66\.49/);
    assert.doesNotMatch(powerBankBody, /£85\.46/);
    assert.doesNotMatch(powerBankBody, /while promotional stock lasts/);
    assert.doesNotMatch(guidesSource, /slug: "arzopa-a1/);
  });

  it("names P62 and A1695 together with the CAA two-bank rule on packing-power", () => {
    assert.match(guidesSource, /slug: "packing-power"[\s\S]*?updated: "2026-12-04"/);
    assert.match(powerBankBody, /two cabin-legal banks worth naming first/);
    assert.match(powerBankBody, /£46\.99, in stock on Amazon UK on 4 Dec 2026/);
    assert.match(powerBankBody, /£74\.99, list price £89\.98, in stock, price checked 2\s+Dec 2026/);
    assert.match(powerBankBody, /Maximum of two power banks per person/);
    assert.match(powerBankBody, /Must not be recharged on board the aircraft/);
    assert.match(powerBankBody, /Should not be used to charge other portable electronic devices/);
    assert.match(powerBankBody, /One P62 and one A1695 is a legal pair/);
    assert.match(powerBankBody, /what I'd pack for travel power[\s\S]*CAA\s+two-bank rule/);
  });
});

describe("robots.txt", () => {
  it("disallows /ask-al query strings while leaving the clean path allowed", () => {
    assert.match(robotsTxt, /Allow: \//);
    assert.match(robotsTxt, /Disallow: \/ask-al\?/);
    assert.doesNotMatch(robotsTxt, /^Disallow: \/ask-al$/m);
  });
});

function readVercelConfig() {
  const raw = readFileSync(new URL("../../vercel.json", import.meta.url), "utf8");
  return JSON.parse(raw) as {
    redirects: Array<{
      source: string;
      destination: string;
      statusCode?: number;
      permanent?: boolean;
      has?: Array<{ type: string; value: string }>;
    }>;
  };
}

describe("productJsonLd", () => {
  it("emits Offer price, GBP currency, and availability for ugreen-65w-gan", () => {
    const product = catalog.find((item) => item.slug === "ugreen-65w-gan");
    assert.ok(product);
    assert.equal(typeof product.price, "number");
    assert.ok(Number.isFinite(product.price));

    const jsonLd = productJsonLd(product);
    const offers = jsonLd.offers as {
      price?: string;
      priceCurrency?: string;
      availability?: string;
    };
    assert.equal(offers.price, product.price!.toFixed(2));
    assert.equal(offers.priceCurrency, PRICE_CURRENCY);
    assert.equal(offers.priceCurrency, "GBP");
    assert.equal(offers.availability, "https://schema.org/InStock");
  });

  it("includes price, priceCurrency, and availability on every priced catalog product", () => {
    const priced = catalog.filter((item) => item.price != null);
    assert.ok(priced.length > 0);
    for (const product of priced) {
      const offers = productJsonLd(product).offers as {
        price?: string;
        priceCurrency?: string;
        availability?: string;
      };
      assert.equal(offers.price, product.price!.toFixed(2), product.slug);
      assert.equal(offers.priceCurrency, "GBP", product.slug);
      assert.equal(offers.availability, "https://schema.org/InStock", product.slug);
    }
  });

  it("omits Offer price for anker-240w-right-angle-cable and marks OutOfStock", () => {
    const product = catalog.find((item) => item.slug === "anker-240w-right-angle-cable");
    assert.ok(product);
    assert.equal(product.price, undefined);

    const jsonLd = productJsonLd(product);
    const offers = jsonLd.offers as {
      price?: string;
      priceCurrency?: string;
      availability?: string;
      url?: string;
    };
    assert.equal(offers.price, undefined);
    assert.equal(offers.priceCurrency, undefined);
    assert.equal(offers.availability, "https://schema.org/OutOfStock");
    assert.ok(offers.url);
  });

  it("omits Offer price for momax-70w-travel-adapter and marks OutOfStock", () => {
    const product = catalog.find((item) => item.slug === "momax-70w-travel-adapter");
    assert.ok(product);
    assert.equal(product.price, undefined);
    assert.equal(product.affiliateUrl, undefined);

    const jsonLd = productJsonLd(product);
    const offers = jsonLd.offers as {
      price?: string;
      priceCurrency?: string;
      availability?: string;
      url?: string;
    };
    assert.equal(offers.price, undefined);
    assert.equal(offers.priceCurrency, undefined);
    assert.equal(offers.availability, "https://schema.org/OutOfStock");
    assert.equal(offers.url, "https://alsaidropship.com/shop/momax-70w-travel-adapter");
    assert.doesNotMatch(offers.url ?? "", /amazon\.co\.uk/i);
  });
});

describe("vercel.json SEO redirects", () => {
  const { redirects } = readVercelConfig();

  it("301s www.alsaidropship.com to the apex host without looping", () => {
    const www = redirects.filter(
      (rule) =>
        rule.has?.some((condition) => condition.type === "host" && condition.value === "www.alsaidropship.com"),
    );
    assert.ok(www.length >= 1);
    for (const rule of www) {
      assert.match(rule.destination, /^https:\/\/alsaidropship\.com\//);
      assert.doesNotMatch(rule.destination, /www\.alsaidropship\.com/);
      assert.equal(rule.statusCode, 301);
      assert.equal(rule.permanent, undefined);
      assert.ok(
        !rule.has?.some((condition) => condition.type === "host" && condition.value === "alsaidropship.com"),
        "apex host must not match the www redirect",
      );
    }
    assert.equal(www[0]?.source, "/");
    assert.equal(www[0]?.destination, "https://alsaidropship.com/");
    assert.ok(www.some((rule) => rule.source === "/:path*" && rule.destination === "https://alsaidropship.com/:path*"));
  });

  it("does not set statusCode and permanent on the same redirect", () => {
    for (const rule of redirects) {
      assert.ok(
        rule.statusCode == null || rule.permanent == null,
        `${rule.source} must not combine statusCode and permanent`,
      );
    }
  });

  it("301s every retired shop and guide slug to its current path", () => {
    const pathRedirects = redirects.filter((rule) => !rule.has);
    const destinationBySource = new Map(pathRedirects.map((rule) => [rule.source, rule]));

    const guideBlock = guidesSource.slice(
      guidesSource.indexOf("GUIDE_SLUG_REDIRECTS"),
      guidesSource.indexOf("};", guidesSource.indexOf("GUIDE_SLUG_REDIRECTS")),
    );
    const fromGuideSource = Object.fromEntries(
      [...guideBlock.matchAll(/"([a-z0-9-]+)": "([a-z0-9-]+)"/g)].map((match) => [match[1], match[2]]),
    );
    assert.deepEqual(Object.keys(fromGuideSource).sort(), [
      "flight-legal-power-bank-prime-sale",
      "packing-power-september",
      "travel-desk-september",
    ]);

    for (const [from, to] of Object.entries(fromGuideSource)) {
      for (const source of [`/guides/${from}`, `/guides/${from}/`]) {
        const rule = destinationBySource.get(source);
        assert.ok(rule, `missing ${source}`);
        assert.equal(rule.destination, `/guides/${to}`);
        assert.equal(rule.statusCode, 301);
        assert.equal(rule.permanent, undefined);
      }
    }

    for (const [from, to] of Object.entries(PRODUCT_SLUG_REDIRECTS)) {
      for (const source of [`/shop/${from}`, `/shop/${from}/`]) {
        const rule = destinationBySource.get(source);
        assert.ok(rule, `missing ${source}`);
        assert.equal(rule.destination, `/shop/${to}`);
        assert.equal(rule.statusCode, 301);
        assert.equal(rule.permanent, undefined);
      }
    }
  });
});

