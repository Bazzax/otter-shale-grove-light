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
  itemListJsonLd,
  listItemPrice,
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

  it("adds hand-luggage FAQ copy and a packing-power cabin-legal link", () => {
    assert.match(guidesSource, /Can you take a power bank in hand luggage\?/);
    assert.match(guidesSource, /Can I bring a battery bank in a carry-on\?/);
    assert.match(guidesSource, /Can you bring a portable charger on a plane\?/);
    assert.match(guidesSource, /What is the maximum size power bank for a plane\?/);
    assert.match(powerBankBody, /best cabin-legal power bank UK/);
    assert.match(powerBankBody, /POWER_BANK_LUGGAGE_FAQS/);
  });

  it("adds airline FAQ entries and on-page anchors for BA, Ryanair, Jet2 and Virgin", () => {
    assert.match(guidesSource, /Can I use a power bank on British Airways\?/);
    assert.match(guidesSource, /Can I use a power bank on Ryanair\?/);
    assert.match(guidesSource, /Can I use a power bank on Jet2\?/);
    assert.match(guidesSource, /Can I use a power bank on Virgin Atlantic\?/);
    assert.match(powerBankBody, /id="ba"/);
    assert.match(powerBankBody, /id="ryanair"/);
    assert.match(powerBankBody, /id="jet2"/);
    assert.match(powerBankBody, /id="virgin-atlantic"/);
  });
});

describe("4 Dec 2026 guide restamps", () => {
  it("stamps A1 vs Z1FC on the portable-monitor guide without a shop slug", () => {
    assert.match(guidesSource, /slug: "portable-monitor-laptop-second-screen"[\s\S]*?updated: "2026-12-06"/);
    assert.match(guidesSource, /Z1FC or A1 for a second screen on trains and hotel desks\?/);
    assert.match(guidesSource, /affiliateProduct\("B0BNL225SQ"\)/);
    assert.match(guidesSource, /affiliateProduct\("B0CJCBQYDY"\)/);
    assert.match(powerBankBody, /Z1FC or A1: which ARZOPA to pack\?/);
    assert.match(powerBankBody, /£89\.99 Prime member price \(standard £99\.99\)/);
    assert.match(powerBankBody, /£119\.99 on Amazon UK on 6 Dec 2026/);
    assert.match(guidesSource, /£119\.99 on 6 Dec 2026/);
    assert.doesNotMatch(powerBankBody, /standard £129\.99/);
    assert.doesNotMatch(guidesSource, /standard £129\.99/);
    assert.match(powerBankBody, /asin="B0BNL225SQ"/);
    assert.doesNotMatch(powerBankBody, /Both were £99\.99/);
    assert.doesNotMatch(powerBankBody, /£66\.49/);
    assert.doesNotMatch(powerBankBody, /£85\.46/);
    assert.doesNotMatch(powerBankBody, /while promotional stock lasts/);
    assert.doesNotMatch(guidesSource, /slug: "arzopa-a1/);
  });

  it("names P62 and A1695 together with the CAA two-bank rule on packing-power", () => {
    assert.match(guidesSource, /slug: "packing-power"[\s\S]*?updated: "2026-12-06"/);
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

describe("query-targeted titles and descriptions", () => {
  it("keeps the ANC commute title at or under 60 characters", () => {
    assert.match(guidesSource, /title: "Earbuds vs Over-Ear ANC Headphones for Commuting"/);
    assert.match(guidesSource, /heading: "Earbuds vs Over-Ear ANC Headphones for Commuting"/);
    const title = documentTitle("Earbuds vs Over-Ear ANC Headphones for Commuting");
    assert.ok(title.length <= TITLE_MAX, title);
    assert.match(guidesSource, /earbuds vs over-ear for commuting/i);
    const description = guidesSource.match(
      /slug: "anc-headphones-vs-earbuds-commute"[\s\S]*?description:\s*"([^"]+)"/,
    )?.[1];
    assert.ok(description);
    assert.ok(description.length <= META_DESCRIPTION_MAX, description);
  });

  it("brands the packing-power title at or under 60 characters", () => {
    assert.match(guidesSource, /heading: "What I'd actually pack for travel power"/);
    const title = documentTitle("Best Cabin-Legal Power Banks UK (2026) | Al's AI Drop Ship");
    assert.equal(title, "Best Cabin-Legal Power Banks UK (2026) | Al's AI Drop Ship");
    assert.ok(title.length <= TITLE_MAX);
    assert.match(guidesSource, /INIU P62 20,000mAh 65W \(about 74Wh\)/);
    assert.match(guidesSource, /Anker 165W 25K/);
    assert.match(guidesSource, /two-bank cap/);
    const description = guidesSource.match(
      /slug: "packing-power"[\s\S]*?description:\s*"([^"]+)"/,
    )?.[1];
    assert.ok(description);
    assert.ok(description.length <= META_DESCRIPTION_MAX, description);
  });

  it("keeps the flying-christmas description at or under 160 characters", () => {
    const match = guidesSource.match(
      /slug: "flying-christmas-tech-gifts-uk"[\s\S]*?description:\s*"([^"]+)"/,
    );
    assert.ok(match?.[1]);
    assert.ok(match[1].length <= META_DESCRIPTION_MAX, match[1]);
  });
});

describe("itemListJsonLd", () => {
  it("adds GBP offers from the first sterling figure on priced items", () => {
    const jsonLd = itemListJsonLd({
      name: "Christmas tech gifts under £50",
      path: "/guides/christmas-tech-gifts-under-50-uk",
      items: [
        {
          name: "Logitech C920S HD Pro Webcam",
          description:
            "Full HD 1080p/30fps webcam. £37.99 (RRP £84.99), in stock, sold by Amazon, as checked 4 Dec 2026.",
          path: "/shop/logitech-c920s-webcam",
          brand: "Logitech",
        },
      ],
    });
    const entry = jsonLd.itemListElement[0] as {
      item: {
        "@type": string;
        offers: { price: string; priceCurrency: string; url: string; availability?: string };
      };
    };
    assert.equal(entry.item["@type"], "Product");
    assert.equal(entry.item.offers.price, "37.99");
    assert.equal(entry.item.offers.priceCurrency, "GBP");
    assert.equal(entry.item.offers.url, "https://alsaidropship.com/shop/logitech-c920s-webcam");
    assert.equal(entry.item.offers.availability, undefined);
  });

  it("emits a plain ListItem with name and url when no price is shown", () => {
    const jsonLd = itemListJsonLd({
      name: "Portable monitors compared for a travel desk",
      path: "/guides/travel-desk",
      items: [
        {
          name: "ViewSonic TD1656-2K",
          description: "16-inch WQXGA portable touch monitor. Official net weight 0.8 kg.",
          url: "https://www.viewsonic.com/global/products/lcd/TD1656-2K",
          brand: "ViewSonic",
        },
        {
          name: "ARZOPA Z1FC",
          description:
            "16.1-inch FHD portable monitor. £119.99, as checked 6 Dec 2026.",
          path: "/shop/arzopa-z1fc-portable-monitor",
          brand: "ARZOPA",
        },
      ],
    });
    const viewsonic = jsonLd.itemListElement[0] as {
      "@type": string;
      name: string;
      url: string;
      item?: unknown;
    };
    assert.equal(viewsonic["@type"], "ListItem");
    assert.equal(viewsonic.name, "ViewSonic TD1656-2K");
    assert.equal(viewsonic.url, "https://www.viewsonic.com/global/products/lcd/TD1656-2K");
    assert.equal(viewsonic.item, undefined);

    const z1fc = jsonLd.itemListElement[1] as {
      item: { offers: { price: string; priceCurrency: string } };
    };
    assert.equal(z1fc.item.offers.price, "119.99");
    assert.equal(z1fc.item.offers.priceCurrency, "GBP");
  });

  it("reads 119.99 from the live ARZOPA travel-desk ItemList description", () => {
    const match = guidesSource.match(
      /name: "ARZOPA Z1FC",\s*description:\s*"([^"]*£119\.99[^"]*)"/,
    );
    assert.ok(match?.[1]);
    assert.equal(listItemPrice(match[1]), "119.99");
    const jsonLd = itemListJsonLd({
      name: "Portable monitors compared for a travel desk",
      path: "/guides/travel-desk",
      items: [
        {
          name: "ARZOPA Z1FC",
          description: match[1],
          path: "/shop/arzopa-z1fc-portable-monitor",
          brand: "ARZOPA",
        },
      ],
    });
    const z1fc = jsonLd.itemListElement[0] as {
      item: { name: string; offers: { price: string; priceCurrency: string } };
    };
    assert.equal(z1fc.item.name, "ARZOPA Z1FC");
    assert.equal(z1fc.item.offers.price, "119.99");
    assert.equal(z1fc.item.offers.priceCurrency, "GBP");
  });

  it("reads the first sterling figure already shown in the description", () => {
    assert.equal(listItemPrice("£37.99 (RRP £84.99), in stock"), "37.99");
    assert.equal(listItemPrice("£119.99, as checked 6 Dec 2026."), "119.99");
    assert.equal(listItemPrice("Check price on Amazon — no new buy box"), undefined);
  });
});

describe("sitemap lastmod matches dateModified", () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");

  it("stamps lastmod to the guide updated date for every edited log", () => {
    for (const slug of [
      "anc-headphones-vs-earbuds-commute",
      "packing-power",
      "travel-desk",
      "power-bank-hand-luggage-uk",
      "power-bank-on-plane-rules-uk",
      "flying-christmas-tech-gifts-uk",
      "christmas-tech-gifts-under-50-uk",
    ]) {
      const block = guidesSource.slice(guidesSource.indexOf(`slug: "${slug}"`));
      const updated = block.match(/updated: "(\d{4}-\d{2}-\d{2})"/)?.[1];
      const published = block.match(/published: "(\d{4}-\d{2}-\d{2})"/)?.[1];
      const modified = updated ?? published;
      assert.ok(modified, slug);
      assert.match(
        sitemap,
        new RegExp(
          `<loc>https://alsaidropship.com/guides/${slug}</loc><lastmod>${modified}</lastmod>`,
        ),
        slug,
      );
    }
  });
});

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

