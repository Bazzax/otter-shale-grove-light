import { formatProductPrice } from "./format.ts";

export const AMAZON_ASSOCIATE_TAG = "alsaidropship-21";
const AMAZON_UK_DP = "https://www.amazon.co.uk/dp";
const AMAZON_UK_SEARCH = "https://www.amazon.co.uk/s";
const AMAZON_MEDIA_HOST = "https://m.media-amazon.com";

/** Tagged Amazon UK product URL for a verified ASIN. */
export function affiliateProduct(asin: string) {
  return `${AMAZON_UK_DP}/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
}

/**
 * Amazon-hosted product image URL. Display by linking — do not download or
 * self-host. Size suffix defaults to the Associates-style `_SL1000_`.
 */
export function amazonProductImage(imageId: string, size = "SL1000") {
  return `${AMAZON_MEDIA_HOST}/images/I/${imageId}._${size}_.jpg`;
}

export function isAmazonHostedImage(src: string) {
  return src.startsWith(`${AMAZON_MEDIA_HOST}/`);
}

/** Native size of local lifestyle photos in `public/images/products/`. */
export const LIFESTYLE_IMAGE_SIZE = { width: 1200, height: 896 } as const;

export function lifestyleImageSrc(slug: string) {
  return `/images/products/${slug}.webp`;
}

/** On-page photo: lifestyle when present, otherwise the Amazon listing image. */
export function productDisplaySrc(product: Pick<ProductBase, "image" | "lifestyleImage">) {
  return product.lifestyleImage ?? product.image;
}

export function productShowsAmazonImage(product: Pick<ProductBase, "image" | "lifestyleImage">) {
  return isAmazonHostedImage(productDisplaySrc(product));
}

function lifestylePhoto(slug: string, alt: string) {
  return {
    lifestyleImage: lifestyleImageSrc(slug),
    lifestyleAlt: alt,
  };
}

export const AMAZON_PRODUCT_IMAGES = {
  samsungT7: amazonProductImage("51VwCn6Fj6L"),
  soundcoreQ20i: amazonProductImage("51V2SOMrpXL"),
  liberty4Nc: amazonProductImage("5130BCxweAL"),
  ugreen65w: amazonProductImage("41ygrpBR13L"),
  omoton75: amazonProductImage("61kzGy95aoL"),
  belkin5000: amazonProductImage("41Q0Pif-2CL"),
  anker7in1: amazonProductImage("71Z9T0VgGyL"),
  benqScreenbar: amazonProductImage("41nI6sm%2BOKS"),
  tomtoc14: amazonProductImage("815e-oxdUVL"),
  anker100w: amazonProductImage("71Oc5ZPHiaL"),
  ugreenStand: amazonProductImage("61XXLkcBMyS"),
  mxMaster3s: amazonProductImage("618IJzC-fFL"),
  anker240wCable: amazonProductImage("41WNM8IFMzL"),
  arzopaZ1fc: amazonProductImage("71DQbPASQqL"),
  c920s: amazonProductImage("71y7HsMxOaL"),
  momax70w: amazonProductImage("61N1ocLV0XL"),
  ugreenDualDock: amazonProductImage("71ytW-063tL"),
  mxKeysMini: amazonProductImage("71rOtcve5vL"),
  spotlight: amazonProductImage("51-uRUtczhL"),
  deskMatStudio: amazonProductImage("51O92he9okL"),
  maggo10000: amazonProductImage("51tLiKYI4DL"),
} as const;

/** Tagged Amazon UK search URL. The associate tag lives only here. */
export function affiliateSearch(query: string) {
  const params = new URLSearchParams({
    k: query.trim(),
    tag: AMAZON_ASSOCIATE_TAG,
  });
  return `${AMAZON_UK_SEARCH}?${params.toString()}`;
}

export const TECH_SEARCH_CHIPS = [
  "Chargers",
  "Power banks",
  "USB-C hubs",
  "Headphones",
  "Keyboards",
  "Mice",
  "Monitors",
  "Webcams",
  "Laptop stands",
] as const;

export const CATEGORIES = ["Audio", "Power", "Desk", "Storage", "Carry"] as const;
export type Category = (typeof CATEGORIES)[number];

/** Verified Amazon UK ASINs for affiliate-only bay picks. */
export const AMAZON_PICK_ASINS = {
  flightbrick100: "B0FL2DR4TH",
  runwayRiser: "B08TLVKBMJ",
  cabinCursor: "B07W5JKHFZ",
  twinLead240: "B0CFZPSPBY",
  secondWindow16: "B0CJCBQYDY",
  ableweHub: "B0DN9F245H",
  ankerZolo20k: "B0CZ9LH53B",
  callLatch: "B07MM4V7NR",
  worldBrick70: "B0BHQNMDNC",
  twinViewDock: "B0BY8QNV1C",
  softDeckMini: "B07W6HG7LV",
  spotCue: "B06WP4QCKT",
  fieldMat: "B07W5JK3Z2",
  magDeck10: "B0CFDQ9QH5",
  iniu20k45w: "B0DCZ82MGG",
  iniuP62: "B0DB89DSHV",
  iniu10k45w: "B0DQD385HN",
  ankerA1695: "B0DCBB2YTR",
  samsungT7: "B087DDGWKL",
  soundcoreQ20i: "B0C3HCD34R",
  liberty4Nc: "B0BZV4QFP8",
  ugreen65w: "B094JHYK55",
  omoton75: "B0GK195YDY",
  belkin5000: "B0B6DLWMJF",
  anker7in1: "B0DXJQT19B",
  benqScreenbar: "B0785D93KD",
  tomtoc14: "B0B4VG6XBP",
} as const;

/** Old shop slugs that must 301 to the current product path. */
export const PRODUCT_SLUG_REDIRECTS: Record<string, string> = {
  "arc-gan": "ugreen-65w-gan",
  "drift-75": "omoton-75-iso-uk-keyboard",
  "orbit-bank": "belkin-5000-magnetic-power-bank",
  "trace-hub": "anker-7-in-1-usb-c-hub",
  quietframe: "benq-screenbar",
  "slip-sleeve": "tomtoc-14-laptop-case",
  "flightbrick-100": "anker-100w-gan-charger",
  "runway-riser": "ugreen-laptop-stand",
  "cabin-cursor": "logitech-mx-master-3s",
  "twin-lead-240": "anker-240w-right-angle-cable",
  "second-window-16": "arzopa-z1fc-portable-monitor",
  "call-latch": "logitech-c920s-webcam",
  "worldbrick-70": "momax-70w-travel-adapter",
  "twinview-dock": "ugreen-6-in-1-dual-monitor-dock",
  "softdeck-mini": "logitech-mx-keys-mini",
  spotcue: "logitech-spotlight-remote",
  fieldmat: "logitech-desk-mat-studio",
  "magdeck-10": "anker-maggo-10000-power-bank",
  "nimbus-ssd": "samsung-t7-ssd-2tb",
  "pulse-one": "soundcore-q20i",
  "ember-buds": "soundcore-liberty-4-nc",
};

type ProductBase = {
  slug: string;
  name: string;
  /** GBP listing snapshot. Omit when there is no current new buy box. */
  price?: number;
  category: Category;
  tagline: string;
  description: string;
  details: string[];
  alNote: string;
  image: string;
  /** Local lifestyle photo shown on-site. `image` stays the Amazon listing URL. */
  lifestyleImage?: string;
  lifestyleAlt?: string;
  /** Manufacturer brand when the Amazon listing names one. */
  brand?: string;
  asin: string;
  /** Tagged Amazon UK URL. Omit when the listing is gone so the site never links a 404. */
  affiliateUrl?: string;
  affiliateLabel: string;
  featured?: boolean;
};

/** Amazon UK affiliate pick. `price` is a GBP listing snapshot. */
export type Product = ProductBase & {
  amazonPick: true;
};

export function isAmazonPick(product: Product): boolean {
  return product.amazonPick === true;
}

export function hasAmazonBuyLink(
  product: Pick<ProductBase, "affiliateUrl">,
): product is ProductBase & { affiliateUrl: string } {
  return Boolean(product.affiliateUrl);
}

const PRICE_CHECKED =
  "Approx. UK price, checked 10 Nov 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_19_NOV =
  "Approx. UK price, checked 19 Nov 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_23_NOV =
  "Approx. UK price, checked 23 Nov 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_26_NOV =
  "Approx. UK price, checked 26 Nov 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_30_NOV =
  "Approx. UK price, checked 30 Nov 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_2_DEC =
  "Approx. UK price, checked 2 Dec 2026. Amazon's live checkout may differ.";

const PRICE_CHECKED_4_DEC =
  "Approx. UK price, checked 4 Dec 2026. Amazon's live checkout may differ.";

export const catalog: Product[] = [
  {
    slug: "soundcore-q20i",
    name: "Soundcore Anker Q20i hybrid ANC foldable headphones",
    amazonPick: true,
    price: 39.99,
    category: "Audio",
    tagline: "Hybrid ANC over-ears. Foldable. Up to 40 hours with ANC on.",
    description:
      "Soundcore Anker Q20i hybrid active noise cancelling foldable headphones. Over-ear, black. Four built-in mics filter background noise in an office, on a train, or on a street — noise cancellation is not available in AUX mode. Wireless mode uses BassUp; the 3.5 mm jack unlocks Hi-Res audio. Up to 40 hours with ANC on; 5 minutes of charging gives 4 hours. Multipoint switches audio between phone and laptop. Transparency mode keeps announcements in. The free soundcore app adds AI translation between over 100 languages, EQ customisation, mode adjustment, and customised white noise. Listing overview: 16 Ohms, 20 kHz frequency response, 95 dB sensitivity, model Q20i. £39.99 (list £49.99). Approx. UK price is a snapshot from 2 Dec 2026 — Amazon’s live checkout may differ.",
    details: [
      "Hybrid ANC · transparency · four built-in mics (ANC off in AUX)",
      "Over-ear, foldable, black · 3.5 mm jack · BassUp / AUX Hi-Res",
      "Up to 40 hours with ANC on · 5 minutes charge → 4 hours listening",
      "Multipoint · soundcore app (EQ, modes, white noise, AI translation)",
      "16 Ohms · 20 kHz · 95 dB · model Q20i",
      "Amazon UK: 4.6 out of 5 stars (77,829 ratings), checked 25 Oct 2026",
    ],
    alNote:
      "Over-ear hybrid ANC for a packed train. I do not dropship Soundcore. Approx. UK price is on the card — Amazon’s live checkout may differ.",
    image: AMAZON_PRODUCT_IMAGES.soundcoreQ20i,
    ...lifestylePhoto(
      "soundcore-q20i",
      "Black Soundcore Q20i foldable headphones resting on an armchair by a rainy London sash window",
    ),
    brand: "Soundcore",
    asin: AMAZON_PICK_ASINS.soundcoreQ20i,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.soundcoreQ20i),
    affiliateLabel: "Amazon UK",
    featured: true,
  },
  {
    slug: "omoton-75-iso-uk-keyboard",
    name: "OMOTON 75% ISO-UK Mechanical Keyboard",
    amazonPick: true,
    price: 55.85,
    category: "Desk",
    tagline: "75% ISO-UK layout. Tri-mode wireless. QMK/VIA.",
    description:
      "OMOTON Mechanical Keyboard Gaming 75% ISO-UK, tri-mode wireless, QMK/VIA. ISO-UK layout, UK legends, large Enter key. Hot-swappable, gasket mount, RGB backlit, 4000mAh battery, volume knob. In stock at £55.85 (list £69.99), sold by OMO MAISON, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "ISO-UK layout · UK legends · large Enter key",
      "Tri-mode wireless",
      "QMK/VIA",
      "Hot-swappable · gasket mount · RGB backlit · 4000mAh battery · volume knob",
      "£55.85 (list £69.99), sold by OMO MAISON, dispatched by Amazon, checked 4 Dec 2026",
    ],
    alNote:
      "This is the UK ISO board on the card. US-layout 75% boards are a different listing. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.omoton75,
    ...lifestylePhoto(
      "omoton-75-iso-uk-keyboard",
      "OMOTON 75% mechanical keyboard with UK ISO layout on a walnut desk in a lamp-lit home office",
    ),
    brand: "OMOTON",
    asin: AMAZON_PICK_ASINS.omoton75,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.omoton75),
    affiliateLabel: "Amazon UK",
    featured: true,
  },
  {
    slug: "ugreen-65w-gan",
    name: "UGREEN 65W GaN Charger (2 USB-C, UK plug)",
    amazonPick: true,
    price: 20.99,
    category: "Power",
    tagline: "White 65W GaN. Two USB-C ports. UK 3-pin plug.",
    description:
      "UGREEN USB C Charger 65W Plug GaN 2C. White. Two USB-C ports, no USB-A. 65W max, and 65W total when charging both. UK 3-pin plug (BS 1363). The listing does not say the pins fold. In stock at £20.99 (list £29.99). This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "65W GaN · 2× USB-C · no USB-A",
      "65W max · 65W total when charging both",
      "UK 3-pin plug (BS 1363). Listing does not say folding",
      "White · sold by UGREEN GROUP LIMITED UK · dispatched by Amazon",
      "£20.99 (list £29.99), in stock, checked 2 Dec 2026",
    ],
    alNote:
      "Amazon UK affiliate pick. Al does not dropship it. Dual USB-C, UK plug, 65W total if both ports are in use. £20.99 (list £29.99), in stock. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.ugreen65w,
    ...lifestylePhoto(
      "ugreen-65w-gan",
      "White UGREEN 65W GaN charger in a UK wall socket charging a laptop on a kitchen worktop",
    ),
    brand: "UGREEN",
    asin: AMAZON_PICK_ASINS.ugreen65w,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.ugreen65w),
    affiliateLabel: "Amazon UK",
    featured: true,
  },
  {
    slug: "samsung-t7-ssd-2tb",
    name: "Samsung T7 Portable SSD 2TB",
    amazonPick: true,
    price: 285.99,
    category: "Storage",
    tagline: "Portable 2TB SSD. USB 3.0. Indigo blue.",
    description:
      "Samsung T7 Portable SSD in indigo-blue, 2 TB. The Amazon UK listing calls it a portable solid-state drive with a 2.5-inch form factor, USB 3.0 interface, and USB connectivity. Compatible devices listed: laptop, desktop, smartphone, and television. In the box: the portable SSD, USB Type-C to C and Type-A to A cables, and a user manual. Samsung’s brand comparison table on that page states a transfer speed of up to 1,050 MB/s; the feature bullets do not. £285.99 (RRP £457.89). Approx. UK price is a snapshot from 4 Dec 2026 — Amazon’s live checkout may differ.",
    details: [
      "2 TB portable SSD · indigo blue · 2.5-inch form factor",
      "USB 3.0 interface (listing overview) · USB connectivity",
      "Compatible: laptop, desktop, smartphone, television",
      "In the box: SSD, USB-C to C and USB-A to A cables, user manual",
      "Samsung-stated maximum: up to 1,050 MB/s (A+ comparison table only)",
      "Amazon UK: 4.7 out of 5 stars (41,012 ratings), checked 25 Oct 2026",
    ],
    alNote:
      "Cloud is fine until a tarmac has no signal. This is the 2TB T7 the affiliate link actually opens. Approx. UK price is on the card — Amazon’s live checkout may differ.",
    image: AMAZON_PRODUCT_IMAGES.samsungT7,
    ...lifestylePhoto(
      "samsung-t7-ssd-2tb",
      "Blue Samsung T7 portable SSD connected to a laptop beside a camera on an oak desk",
    ),
    brand: "Samsung",
    asin: AMAZON_PICK_ASINS.samsungT7,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.samsungT7),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "belkin-5000-magnetic-power-bank",
    name: "Belkin 5000mAh Magnetic Wireless Power Bank",
    amazonPick: true,
    price: 34.99,
    category: "Power",
    tagline: "5,000 mAh MagSafe-compatible puck. 7.5W wireless. Kickstand.",
    description:
      "Belkin 5000mAh Magnetic Wireless Power Bank, MagSafe-compatible, black. 7.5W wireless output, 10W input, USB-C, fold-out kickstand, pass-through charging. 5,000 mAh is about 18.5Wh at 3.7V (5,000 × 3.7 ÷ 1000), under the 100Wh cabin line. In stock at £34.99 (list £39.99), sold by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "5,000 mAh · about 18.5Wh at 3.7V",
      "MagSafe-compatible wireless 7.5W · 10W input · USB-C",
      "Fold-out kickstand · pass-through charging · black",
      "£34.99 (list £39.99), in stock, sold by Amazon, checked 4 Dec 2026",
    ],
    alNote:
      "Airline-safe capacity if you use the 3.7V sum: about 18.5Wh. Magnetic phones only for the snap. £34.99 (list £39.99), in stock, sold by Amazon. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.belkin5000,
    ...lifestylePhoto(
      "belkin-5000-magnetic-power-bank",
      "Black Belkin magnetic power bank attached to a phone on a coffee-shop table",
    ),
    brand: "Belkin",
    asin: AMAZON_PICK_ASINS.belkin5000,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.belkin5000),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "anker-7-in-1-usb-c-hub",
    name: "Anker USB-C Hub, 7-in-1",
    amazonPick: true,
    price: 17.99,
    category: "Desk",
    tagline: "7-in-1 USB-C hub. 4K@60Hz HDMI. 85W max PD. Grey.",
    description:
      "Anker USB C Hub, 7-in-1. 4K@60Hz HDMI, 85W max PD, 2× USB 3.0 plus 1 USB-C data, SD/TF reader. Charger not included. Grey. 18-month warranty. In stock at £17.99 Prime member price (standard £24.99), AnkerDirect UK, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "7-in-1 · 4K@60Hz HDMI · SD/TF reader",
      "2× USB 3.0 + 1 USB-C data",
      "85W max PD · charger not included",
      "Grey · 18-month warranty · AnkerDirect UK · dispatched by Amazon",
      "£17.99 Prime member price (standard £24.99), in stock, checked 2 Dec 2026",
    ],
    alNote:
      "A 7-in-1 stick, not a dual-monitor dock. 85W max PD, charger not in the box. Amazon UK affiliate pick. Al does not dropship it. £17.99 Prime member price (standard £24.99), in stock. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.anker7in1,
    ...lifestylePhoto(
      "anker-7-in-1-usb-c-hub",
      "Grey Anker 7-in-1 USB-C hub plugged into a laptop on a desk at dusk, with Al the drone outside the window",
    ),
    brand: "Anker",
    asin: AMAZON_PICK_ASINS.anker7in1,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.anker7in1),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "benq-screenbar",
    name: "BenQ ScreenBar Monitor Light Bar",
    amazonPick: true,
    price: 89,
    category: "Desk",
    tagline: "Monitor light bar. Auto-dimming. 2700K-6500K. USB-powered.",
    description:
      "BenQ ScreenBar Monitor Light Bar. Auto dimming, glare-free, adjustable colour temperature, universal clamp, USB-powered. Clamp for 1-3 cm monitors. Touch control. 2700K-6500K, 230-955 lux. Aluminium, 800 g. In stock at £89.00, BenQ UK Webstore, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "Auto-dimming sensor · touch control",
      "2700K-6500K · 230-955 lux",
      "Clamp for 1-3 cm monitors · USB-powered",
      "Aluminium · 800 g · BenQ UK Webstore · dispatched by Amazon",
      "£89.00, BenQ UK Webstore, in stock, checked 2 Dec 2026",
    ],
    alNote:
      "A light bar that sits on the monitor, not a desk lamp. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.benqScreenbar,
    ...lifestylePhoto(
      "benq-screenbar",
      "BenQ ScreenBar light bar on a monitor lighting a notebook in an evening home office",
    ),
    brand: "BenQ",
    asin: AMAZON_PICK_ASINS.benqScreenbar,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.benqScreenbar),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "soundcore-liberty-4-nc",
    name: "Anker Soundcore Liberty 4 NC adaptive ANC earbuds",
    amazonPick: true,
    price: 52.24,
    category: "Audio",
    tagline: "Adaptive ANC earbuds. Up to 98.5% noise reduction. IPX4.",
    description:
      "Anker Soundcore Liberty 4 NC adaptive noise cancelling wireless earbuds in velvet black. Adaptive ANC 2.0 adjusts to ear canals and the surroundings; the listing says the buds cancel up to 98.5% of noise. 11 mm custom-tuned drivers, Hi-Res wireless audio, and LDAC — the listing says that transfers 3× more data than regular Bluetooth. HearID 2.0 finds a sound profile; the EQ is fully adjustable, or pick from 22 presets. Battery: 10 hours per charge or 50 hours with the case in normal mode; 8 hours / 40 hours with ANC on. Bluetooth 5.3, multipoint, quick pairing with Android, and auto-play and pause on wear. IPX4 water-resistance for light rain or a spill. Six beamforming mics and an AI algorithm for calls. In the box: Liberty 4 NC, charging case (listing says it extends battery life up to 50 hours), pre-installed XS/S/M/L ear tips, and a USB-C charging cable. Listing overview: in-ear, 10 Ohms, 20 kHz, 102 dB, no jack, model A3947. £52.24 Prime member price (standard £74.99, list £79.99), AnkerDirect UK. Approx. UK price is a snapshot from 4 Dec 2026 — Amazon’s live checkout may differ.",
    details: [
      "Adaptive ANC 2.0 · listing says up to 98.5% noise reduction",
      "11 mm drivers · Hi-Res wireless · LDAC",
      "HearID 2.0 · fully adjustable EQ or 22 presets",
      "10 h / 50 h case (normal) · 8 h / 40 h with ANC",
      "Bluetooth 5.3 · multipoint · auto play/pause · IPX4",
      "6-mic AI calls · velvet black · in-ear · model A3947",
      "In the box: buds, case, XS/S/M/L tips, USB-C cable",
      "Amazon UK: 4.3 out of 5 stars (28,682 ratings), checked 25 Oct 2026",
    ],
    alNote:
      "Q20i if you sit. Liberty 4 NC if you walk. I do not dropship Soundcore. Approx. UK price is on the card — Amazon’s live checkout may differ.",
    image: AMAZON_PRODUCT_IMAGES.liberty4Nc,
    ...lifestylePhoto(
      "soundcore-liberty-4-nc",
      "Soundcore Liberty 4 NC earbuds in their open case on a UK train table",
    ),
    brand: "Soundcore",
    asin: AMAZON_PICK_ASINS.liberty4Nc,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.liberty4Nc),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "tomtoc-14-laptop-case",
    name: "tomtoc 360 Protective 14-inch Laptop Case",
    amazonPick: true,
    price: 27.99,
    category: "Carry",
    tagline: "Structured 14-inch case. 360 CornerArmor. Navy. Not a sleeve.",
    description:
      "tomtoc 360 Protective Laptop Case for 14-inch MacBook Pro. Also fits Dell XPS 14 and 13.8-inch Surface Laptop. Water-resistant. 360 CornerArmor, drop-tested. GRS recycled water-resistant fabric, YKK zips, front pocket and strap. Navy blue. It is a structured protective case, not a plain sleeve. In stock at £27.99, tomtoc EU Official, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "Structured 360 protective case for 14-inch MacBook Pro",
      "Also listed for Dell XPS 14 and 13.8-inch Surface Laptop",
      "360 CornerArmor, drop-tested · GRS recycled water-resistant fabric",
      "YKK zips · front pocket and strap · navy blue",
      "£27.99, in stock, tomtoc EU Official, dispatched by Amazon, checked 2 Dec 2026",
    ],
    alNote:
      "A structured case with a pocket, not a thin sleeve. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.tomtoc14,
    ...lifestylePhoto(
      "tomtoc-14-laptop-case",
      "Navy tomtoc 14-inch laptop sleeve with a laptop inside on a co-working table",
    ),
    brand: "tomtoc",
    asin: AMAZON_PICK_ASINS.tomtoc14,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.tomtoc14),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "anker-100w-gan-charger",
    name: "Anker 100W USB-C GaN Charger",
    amazonPick: true,
    price: 44.99,
    category: "Power",
    tagline: "100W GaN, 3 ports, smart display, foldable plug.",
    description:
      "Anker 100W USB C Charger, 3-port GaN, smart display, touch control. USB-C cable included. 100W max, 2× USB-C + 1 USB-A, foldable plug 69×55×34 mm, 95W+5W mode, 18-month warranty, dark grey. £44.99 Prime member price (standard £59.89). In stock, AnkerDirect UK. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "100W max · 2× USB-C + 1 USB-A",
      "Smart display · touch control · USB-C cable included",
      "Foldable plug 69×55×34 mm · 95W+5W mode · dark grey",
      "18-month warranty · AnkerDirect UK",
      "£44.99 Prime member price (standard £59.89), in stock, checked 4 Dec 2026",
    ],
    alNote:
      "One socket, three ports, a display. Amazon UK affiliate pick. Al does not dropship it. £44.99 Prime member price (standard £59.89), in stock. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.anker100w,
    ...lifestylePhoto(
      "anker-100w-gan-charger",
      "Black Anker 100W GaN charger in a UK bedside socket charging a phone and laptop",
    ),
    brand: "Anker",
    asin: AMAZON_PICK_ASINS.flightbrick100,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.flightbrick100),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "ugreen-laptop-stand",
    name: "UGREEN Laptop Stand",
    amazonPick: true,
    price: 15.99,
    category: "Desk",
    tagline: "Adjustable aluminium stand. Folds. Carry bag. 8-17.3 inch.",
    description:
      "UGREEN Laptop Stand for Desk, adjustable, portable aluminium, folding, with carry bag, for 8-17.3 inch laptops. Aluminium alloy, 5 height settings, scratch-resistant padding, silver. In stock at £15.99 Prime member price (standard £17.33), list £17.99, sold by UGREEN GROUP LIMITED UK, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "Adjustable aluminium stand · 5 height settings",
      "Folds · carry bag included",
      "For 8-17.3 inch laptops · scratch-resistant padding · silver",
      "UGREEN GROUP LIMITED UK",
      "£15.99 Prime member price (standard £17.33), list £17.99, in stock, checked 2 Dec 2026",
    ],
    alNote:
      "A fold-flat riser, not a standing desk. Amazon UK affiliate pick. Al does not dropship it. £15.99 Prime member price (standard £17.33), list £17.99, in stock. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.ugreenStand,
    ...lifestylePhoto(
      "ugreen-laptop-stand",
      "Silver UGREEN laptop stand raising a laptop on a kitchen table in morning light",
    ),
    brand: "UGREEN",
    asin: AMAZON_PICK_ASINS.runwayRiser,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.runwayRiser),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "logitech-mx-master-3s",
    name: "Logitech MX Master 3S",
    amazonPick: true,
    price: 76.49,
    category: "Desk",
    tagline: "MX Master 3S, graphite. 8000 DPI. Quiet clicks. MagSpeed.",
    description:
      "Logitech MX Master 3S wireless mouse, Graphite. 8000 DPI, quiet clicks, MagSpeed scrolling, ergonomic. Bluetooth + USB-C. Logi Options+ / FLOW. In stock at £76.49. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_26_NOV,
    details: [
      "MX Master 3S · graphite",
      "8000 DPI · quiet clicks · MagSpeed scrolling · ergonomic",
      "Bluetooth + USB-C · Logi Options+ / FLOW",
      "£76.49, in stock, checked 26 Nov 2026",
    ],
    alNote:
      "A work mouse, not a toy. Amazon UK affiliate pick. Al does not dropship Logitech. " +
      PRICE_CHECKED_26_NOV,
    image: AMAZON_PRODUCT_IMAGES.mxMaster3s,
    ...lifestylePhoto(
      "logitech-mx-master-3s",
      "Graphite Logitech MX Master 3S mouse on a wooden desk beside a laptop",
    ),
    brand: "Logitech",
    asin: AMAZON_PICK_ASINS.cabinCursor,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.cabinCursor),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "anker-240w-right-angle-cable",
    name: "Anker 240W Right-Angle USB-C Cable, 2-pack",
    amazonPick: true,
    category: "Power",
    tagline: "240W right-angle USB-C, 2-pack, 6 ft, braided.",
    description:
      "Anker USB C Cable Right Angle, 240W, 2-pack, 6 ft, braided. 90-degree connectors, 10,000+ bends, 24-month warranty. No new Amazon UK buy box when checked 30 Nov 2026 (used like-new offers only). Check price on Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_30_NOV,
    details: [
      "240W USB-C to USB-C · 2-pack · 6 ft each",
      "Right-angle / 90° connectors · braided",
      "10,000+ bends · 24-month warranty",
      "AnkerDirect UK",
      "Check price on Amazon — no new buy box, checked 30 Nov 2026",
    ],
    alNote:
      "A pair of right-angle leads. The brick cannot outrun a tired cable. No new Amazon UK buy box when last checked. Check price on Amazon. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_30_NOV,
    image: AMAZON_PRODUCT_IMAGES.anker240wCable,
    ...lifestylePhoto(
      "anker-240w-right-angle-cable",
      "Black braided Anker 240W right-angle USB-C cable charging a phone on a sofa, with the second cable coiled beside it",
    ),
    brand: "Anker",
    asin: AMAZON_PICK_ASINS.twinLead240,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.twinLead240),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "arzopa-z1fc-portable-monitor",
    name: "ARZOPA Z1FC 16.1-inch Portable Monitor",
    amazonPick: true,
    price: 99.99,
    category: "Desk",
    tagline: "16.1 inch FHD 144Hz. Matte. 2× USB-C + mini HDMI.",
    description:
      "ARZOPA 16.1-inch 144Hz Portable Gaming Monitor, FHD, 106% sRGB, HDR, ultra slim, Z1FC. 1920×1080, 144 Hz, matte, 2× USB-C + mini HDMI, dual speakers, black. In stock at £99.99 Prime member price (standard £129.99), ARZOPA Official Store. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "16.1 in FHD 1920×1080 · 144 Hz · Z1FC",
      "106% sRGB · HDR · matte · black",
      "2× USB-C + mini HDMI · dual speakers",
      "ARZOPA Official Store",
      "£99.99 Prime member price (standard £129.99), ARZOPA Official Store, in stock, checked 4 Dec 2026",
    ],
    alNote:
      "A backpack panel, not a desktop. Your USB-C port has to do video. Amazon UK affiliate pick. Al does not dropship it. £99.99 Prime member price (standard £129.99), in stock. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.arzopaZ1fc,
    ...lifestylePhoto(
      "arzopa-z1fc-portable-monitor",
      "ARZOPA Z1FC portable monitor on its stand beside a laptop, with Al the drone hovering behind",
    ),
    brand: "ARZOPA",
    asin: AMAZON_PICK_ASINS.secondWindow16,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.secondWindow16),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "logitech-c920s-webcam",
    name: "Logitech C920S HD Pro Webcam",
    amazonPick: true,
    price: 37.99,
    category: "Desk",
    tagline: "1080p/30fps webcam. Privacy shutter. Dual stereo mics.",
    description:
      "Logitech C920S HD Pro Webcam, Full HD 1080p/30fps. Built-in privacy shutter, dual stereo mics, autofocus, black. It is a webcam, not a cover or clip. In stock at £37.99 (RRP £84.99), sold by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "Logitech C920S HD Pro · 1080p/30fps webcam",
      "Built-in privacy shutter · dual stereo mics · autofocus",
      "Black · sold by Amazon",
      "£37.99 (RRP £84.99), in stock, sold by Amazon, checked 4 Dec 2026",
    ],
    alNote:
      "A webcam. Close the shutter when you leave. Amazon UK affiliate pick. Al does not dropship Logitech. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.c920s,
    ...lifestylePhoto(
      "logitech-c920s-webcam",
      "Logitech C920S webcam with its privacy shutter open, clipped on a home-office monitor",
    ),
    brand: "Logitech",
    asin: AMAZON_PICK_ASINS.callLatch,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.callLatch),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "momax-70w-travel-adapter",
    name: "MOMAX 70W GaN Universal Travel Adapter",
    amazonPick: true,
    category: "Power",
    tagline: "70W GaN world adapter. UK/EU/AU/US. Black.",
    description:
      "MOMAX Universal Travel Adapter 70W GaN, UK/EU/AU/US. Also listed for JP/CN sockets. 150+ countries. 7.7×5.5×5.3 cm, black. No longer listed on Amazon UK (checked 4 Dec 2026). This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "70W GaN · UK / EU / AU / US sockets (+JP/CN listed)",
      "150+ countries · 7.7×5.5×5.3 cm · black",
      "MOMAX GLOBAL",
      "No longer listed on Amazon UK (checked 4 Dec 2026)",
    ],
    alNote:
      "The UK-plug bricks cover a UK socket. This one covers the socket in the other country. Amazon UK affiliate pick. Al does not dropship it. No longer listed on Amazon UK (checked 4 Dec 2026). " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.momax70w,
    ...lifestylePhoto(
      "momax-70w-travel-adapter",
      "Black MOMAX 70W travel adapter in a UK hotel socket charging a phone, with Al the drone by the window",
    ),
    brand: "MOMAX",
    asin: AMAZON_PICK_ASINS.worldBrick70,
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "ugreen-6-in-1-dual-monitor-dock",
    name: "UGREEN 6-in-1 Dual Monitor USB-C Dock",
    amazonPick: true,
    price: 25.99,
    category: "Desk",
    tagline: "Entry-level 6-in-1. Dual 4K@60Hz HDMI. 100W PD.",
    description:
      "UGREEN Laptop Docking Station Dual Monitor, 6-in-1 Dual 4K@60Hz USB C Hub. 2× HDMI (dual 4K@60Hz), 100W USB-C PD, 5Gbps USB-C data, 2× USB-A, space grey. Entry-level 6-in-1 hub. In stock at £25.99 Prime member price (standard £29.99), UGREEN GROUP LIMITED UK. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "6-in-1 USB-C hub · space grey",
      "2× HDMI · dual 4K@60Hz",
      "100W USB-C PD · 5Gbps USB-C data · 2× USB-A",
      "UGREEN GROUP LIMITED UK",
      "£25.99 Prime member price (standard £29.99), in stock, checked 2 Dec 2026",
    ],
    alNote:
      "An entry-level dual-HDMI hub, not a thunderbolt dock. Confirm your laptop can drive two screens. Amazon UK affiliate pick. Al does not dropship it. £25.99 Prime member price (standard £29.99), in stock. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.ugreenDualDock,
    brand: "UGREEN",
    asin: AMAZON_PICK_ASINS.twinViewDock,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.twinViewDock),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "logitech-mx-keys-mini",
    name: "Logitech MX Keys Mini for Mac",
    amazonPick: true,
    price: 76.38,
    category: "Desk",
    tagline: "Mac version with UK (QWERTY UK) layout. Pale Grey. Compact, backlit Bluetooth.",
    description:
      "Logitech MX Keys Mini for Mac Minimalist Wireless Keyboard, Pale Grey, QWERTY UK English. Mac version with UK (QWERTY UK) layout. Compact, Bluetooth, smart backlit keys, USB-C, Easy-Switch, 29.6×13.2×2.1 cm. Model 920-010525. It also works with Windows, but the modifier-key legends are Mac (Command, Option). It is a keyboard, not a desk mat. In stock at £76.38 (list £84.99), sold by LBM Direct Limited. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_4_DEC,
    details: [
      "MX Keys Mini for Mac · Pale Grey · UK (QWERTY UK) layout",
      "Bluetooth · smart backlit keys · USB-C · Easy-Switch",
      "Works with Windows; Mac modifier-key legends (Command, Option)",
      "29.6×13.2×2.1 cm · model 920-010525 · sold by LBM Direct Limited",
      "£76.38 (list £84.99), in stock, sold by LBM Direct Limited, checked 4 Dec 2026",
    ],
    alNote:
      "Mac version with UK (QWERTY UK) layout, Pale Grey. It also works with Windows, but the modifier keys are labelled for Mac. Amazon UK affiliate pick. Al does not dropship Logitech. " +
      PRICE_CHECKED_4_DEC,
    image: AMAZON_PRODUCT_IMAGES.mxKeysMini,
    ...lifestylePhoto(
      "logitech-mx-keys-mini",
      "Pale Grey Logitech MX Keys Mini for Mac with UK layout on a light oak desk beside a laptop",
    ),
    brand: "Logitech",
    asin: AMAZON_PICK_ASINS.softDeckMini,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.softDeckMini),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "logitech-spotlight-remote",
    name: "Logitech Spotlight Presentation Remote",
    amazonPick: true,
    price: 60,
    category: "Desk",
    tagline: "Wireless presentation remote. Highlight and magnify. Grey.",
    description:
      "Logitech Spotlight Wireless Presentation Remote. Wireless, gyroscope cursor control, highlight and magnify, grey. It is a presentation remote, not a desk light. £60.00, Quality Exchange LTD, dispatched by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_26_NOV,
    details: [
      "Logitech Spotlight · presentation remote · grey",
      "Wireless · gyroscope cursor control",
      "Highlight and magnify",
      "Quality Exchange LTD · dispatched by Amazon",
      "£60.00, checked 26 Nov 2026",
    ],
    alNote:
      "A clicker for a slide, not a lamp for a desk. Amazon UK affiliate pick. Al does not dropship Logitech. " +
      PRICE_CHECKED_26_NOV,
    image: AMAZON_PRODUCT_IMAGES.spotlight,
    ...lifestylePhoto(
      "logitech-spotlight-remote",
      "Logitech Spotlight presentation remote held in a meeting room, with Al the drone hovering nearby",
    ),
    brand: "Logitech",
    asin: AMAZON_PICK_ASINS.spotCue,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.spotCue),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "logitech-desk-mat-studio",
    name: "Logitech Desk Mat, Studio Series",
    amazonPick: true,
    price: 16.99,
    category: "Desk",
    tagline: "30×70 cm Studio mat. Spill-repellent cloth. Grey.",
    description:
      "Logitech Desk Mat, Studio Series. Rubber base, 30×70 cm, 286 g, spill-repellent cloth surface, grey. In stock at £16.99, sold by Amazon. This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_30_NOV,
    details: [
      "Logitech Studio Series desk mat · grey",
      "30 × 70 cm · 286 g",
      "Spill-repellent cloth surface · rubber base",
      "£16.99, in stock, sold by Amazon, checked 30 Nov 2026",
    ],
    alNote:
      "A mat. That is the whole job. Amazon UK affiliate pick. Al does not dropship Logitech. £16.99, in stock, sold by Amazon. " +
      PRICE_CHECKED_30_NOV,
    image: AMAZON_PRODUCT_IMAGES.deskMatStudio,
    ...lifestylePhoto(
      "logitech-desk-mat-studio",
      "Grey Logitech Studio Series desk mat with a keyboard, mouse and mug on an oak desk",
    ),
    brand: "Logitech",
    asin: AMAZON_PICK_ASINS.fieldMat,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.fieldMat),
    affiliateLabel: "Amazon UK",
  },
  {
    slug: "anker-maggo-10000-power-bank",
    name: "Anker MagGo 10,000mAh Qi2 Power Bank",
    amazonPick: true,
    price: 55.99,
    category: "Power",
    tagline: "10,000 mAh Qi2. 15W wireless. Smart display. White.",
    description:
      "Anker MagGo Power Bank, 10,000mAh Qi2-certified, 15W max. USB-C, smart display, white. 10,000 mAh is about 37Wh at 3.7V (10,000 × 3.7 ÷ 1000). £55.99 (RRP £89.99). This is an Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    details: [
      "Anker MagGo · 10,000 mAh · about 37Wh at 3.7V",
      "Qi2-certified · 15W max wireless · USB-C",
      "Smart display · white",
      "£55.99 · RRP £89.99, checked 2 Dec 2026",
    ],
    alNote:
      "Ten thousand milliamp-hours at 3.7V is about 37Wh. Amazon UK affiliate pick. Al does not dropship it. " +
      PRICE_CHECKED_2_DEC,
    image: AMAZON_PRODUCT_IMAGES.maggo10000,
    ...lifestylePhoto(
      "anker-maggo-10000-power-bank",
      "White Anker MagGo 10,000mAh power bank propping up a phone on an airport café table",
    ),
    brand: "Anker",
    asin: AMAZON_PICK_ASINS.magDeck10,
    affiliateUrl: affiliateProduct(AMAZON_PICK_ASINS.magDeck10),
    affiliateLabel: "Amazon UK",
  },
];

export function getProduct(slug: string) {
  const resolved = PRODUCT_SLUG_REDIRECTS[slug] ?? slug;
  return catalog.find((p) => p.slug === resolved);
}

export function featuredProducts() {
  return catalog.filter((p) => p.featured);
}

const STOP_TERMS = new Set(["the", "and", "for", "with", "from"]);

/** Extra search terms so chips like "Keyboards" hit catalog items without inventing SKUs. */
const PRODUCT_SEARCH_HINTS: Record<string, string> = {
  "omoton-75-iso-uk-keyboard": "keyboard keyboards mechanical keys iso uk qmk via omoton",
  "benq-screenbar": "monitor monitors light bar benq screenbar",
  "tomtoc-14-laptop-case": "laptop case sleeve bag tomtoc 14",
  "belkin-5000-magnetic-power-bank": "power bank puck magsafe magnetic belkin 5000",
  "ugreen-65w-gan": "charger chargers gan brick ugreen 65w usb-c",
  "anker-7-in-1-usb-c-hub": "usb-c hub dongle dock anker 7-in-1",
  "samsung-t7-ssd-2tb": "ssd storage samsung t7 portable",
  "soundcore-q20i": "headphones headset cans soundcore anker q20i anc",
  "soundcore-liberty-4-nc": "earbuds buds headphones soundcore anker liberty 4 nc",
  "anker-100w-gan-charger": "charger chargers gan brick 100w anker",
  "ugreen-laptop-stand": "laptop stand stands riser ugreen",
  "logitech-mx-master-3s": "mouse mice cursor logitech mx master",
  "anker-240w-right-angle-cable": "cable cables usb-c lead anker 240w",
  "arzopa-z1fc-portable-monitor": "monitor monitors portable screen arzopa z1fc",
  "logitech-c920s-webcam": "webcam webcams camera video call zoom logitech c920s",
  "momax-70w-travel-adapter": "travel adapter adapters plug charger chargers gan international momax",
  "ugreen-6-in-1-dual-monitor-dock": "dock docks hub usb-c hdmi dual monitor ugreen",
  "logitech-mx-keys-mini": "keyboard keyboards compact travel keys logitech mx keys mini",
  "logitech-spotlight-remote": "remote remotes presentation pointer clicker logitech spotlight",
  "logitech-desk-mat-studio": "desk mat mats mousepad pad logitech studio",
  "anker-maggo-10000-power-bank": "power bank magsafe qi2 magnetic charger anker maggo",
};

function queryTermGroups(query: string): string[][] {
  return query
    .toLowerCase()
    .split(/[\s,/]+/)
    .map((raw) => raw.replace(/[^a-z0-9+-]+/g, ""))
    .filter((term) => term.length > 1 && !STOP_TERMS.has(term))
    .map((term) => {
      const opts = new Set([term]);
      if (term === "mice") opts.add("mouse");
      if (term === "usbc") opts.add("usb-c");
      if (term === "usb-c" || term === "usbc") opts.add("usb");
      if (term.endsWith("s") && term.length > 3) opts.add(term.slice(0, -1));
      return [...opts];
    });
}

function catalogSearchHaystack(product: Product) {
  return [
    product.name,
    product.category,
    product.tagline,
    product.description,
    product.alNote,
    ...product.details,
    PRODUCT_SEARCH_HINTS[product.slug] ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

/** Client-side match on name, category, description, and a few search tags. */
export function matchCatalog(query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const groups = queryTermGroups(needle);
  if (groups.length === 0) return [];
  return catalog.filter((product) => {
    const hay = catalogSearchHaystack(product);
    if (hay.includes(needle)) return true;
    return groups.every((opts) => opts.some((term) => hay.includes(term)));
  });
}

export const catalogDigest = catalog
  .map((p) => {
    const channel =
      p.price == null
        ? `${formatProductPrice(p)}. Amazon UK affiliate pick. Delivery is Amazon's. Live Amazon checkout may differ`
        : `${formatProductPrice(p)} approx. Amazon UK affiliate pick. Delivery is Amazon's. Live Amazon checkout may differ`;
    const affiliate =
      p.affiliateUrl != null
        ? `affiliate ${p.affiliateLabel}: ${p.affiliateUrl}`
        : `affiliate ${p.affiliateLabel} listing not live`;
    return `${p.slug} | ${p.name} | ${p.category} | ${p.tagline} | ${channel} | ${affiliate}`;
  })
  .join("\n");
