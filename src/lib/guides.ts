import { affiliateProduct, getProduct, productDisplaySrc } from "@/lib/catalog";

function catalogItemImage(slug: string) {
  const product = getProduct(slug);
  return product ? productDisplaySrc(product) : undefined;
}

export type GuideFaq = { q: string; a: string };

export type GuideListItem = {
  name: string;
  description: string;
  /** Site path, e.g. /shop/arzopa-z1fc-portable-monitor */
  path?: string;
  /** Absolute official or retailer URL when there is no shop page. */
  url?: string;
  image?: string;
  brand?: string;
};

export type Guide = {
  slug: string;
  title: string;
  /** Visible H1 when it should differ from the document title. */
  heading?: string;
  /** Document title when it should differ from the card / index title. */
  metaTitle?: string;
  kicker: string;
  description: string;
  published: string;
  /** Visible + JSON-LD dateModified when the log was revised after publish. */
  updated?: string;
  faqs?: GuideFaq[];
  itemList?: {
    name: string;
    description?: string;
    items: GuideListItem[];
  };
  relatedSlugs: string[];
  affiliateSlug: string;
};

export const CAA_PACK_RIGHT =
  "https://www.caa.co.uk/air-passengers/about-your-trip/baggage/safety-advice-on-what-to-pack/";

export const AIRLINE_POWER_BANK_SOURCES = {
  ryanair: "https://help.ryanair.com/hc/en-gb/articles/12890774807569-What-items-are-permitted-on-board",
  easyjetRestricted: "https://www.easyjet.com/en/help/baggage/restricted-and-unusual-items",
  easyjetDangerous: "https://www.easyjet.com/en/help-centre/baggage/dangerous-goods",
  easyjetCheckin: "https://www.easyjet.com/en/checkin/dangerousgoods",
  ba: "https://www.britishairways.com/content/information/baggage-essentials/liquids-and-restrictions",
  jet2: "https://www.jet2.com/en/dangerous-goods",
} as const;

export type AirlinePowerBankRow = {
  airline: string;
  maxBanks: string;
  whLimit: string;
  whereOnBoard: string;
  rechargeBank: string;
  chargePhone: string;
  sources: { label: string; href: string }[];
};

/** Official-site rows. Unverified cells stay "Check with airline". */
export const AIRLINE_POWER_BANK_ROWS: AirlinePowerBankRow[] = [
  {
    airline: "Ryanair",
    maxBanks: "2 per passenger",
    whLimit: "100Wh, with no exceptions (nothing over 100Wh in cabin or hold)",
    whereOnBoard: "On you or in the under-seat bag. Not in overhead lockers",
    rechargeBank: "No",
    chargePhone: "Yes, except during taxi, take-off and landing, or when crew say no",
    sources: [{ label: "Ryanair Help Centre", href: AIRLINE_POWER_BANK_SOURCES.ryanair }],
  },
  {
    airline: "easyJet",
    maxBanks: "2 per customer",
    whLimit: "Up to 160Wh (easyJet gives automatic approval up to 160Wh)",
    whereOnBoard: "Cabin bags only. Ideally somewhere you can monitor it",
    rechargeBank: "No",
    chargePhone: "No",
    sources: [
      { label: "easyJet restricted items", href: AIRLINE_POWER_BANK_SOURCES.easyjetRestricted },
      { label: "easyJet dangerous goods", href: AIRLINE_POWER_BANK_SOURCES.easyjetDangerous },
      { label: "easyJet check-in dangerous goods", href: AIRLINE_POWER_BANK_SOURCES.easyjetCheckin },
    ],
  },
  {
    airline: "British Airways",
    maxBanks: "2 per person (within 4 spare batteries in total)",
    whLimit: "100Wh. Must display a capacity rating",
    whereOnBoard: "Seat pocket or a bag under the seat in front",
    rechargeBank: "No. Seat power is for your devices, not power banks",
    chargePhone: "Check with airline",
    sources: [{ label: "BA restricted items", href: AIRLINE_POWER_BANK_SOURCES.ba }],
  },
  {
    airline: "Jet2",
    maxBanks: "2 per person",
    whLimit: "Up to 160Wh (Jet2 gives automatic approval above 100Wh)",
    whereOnBoard: "Hand luggage, placed under your seat",
    rechargeBank: "No",
    chargePhone: "No",
    sources: [{ label: "Jet2 dangerous goods", href: AIRLINE_POWER_BANK_SOURCES.jet2 }],
  },
];

export const PACKING_POWER_FAQS: GuideFaq[] = [
  {
    q: "Is a 20,000mAh power bank allowed on a plane?",
    a: "Usually yes — in cabin / hand luggage only, never the hold. 20,000 mAh at 3.7V nominal is about 74Wh (Wh = mAh × V ÷ 1000), which sits under the CAA's 100Wh line. The CAA allows a maximum of two power banks per person. Always check the airline you booked.",
  },
  {
    q: "Can I put a power bank in hold luggage?",
    a: "No. The UK Civil Aviation Authority says always take power banks with you in the cabin. Never pack them in checked luggage.",
  },
  {
    q: "How many power banks can I take on a UK flight?",
    a: "The CAA says you can only take two power banks per person. They should never be recharged onboard the aircraft. Check your airline's own size and quantity limits as well.",
  },
  {
    q: "What do the 100Wh and 160Wh cabin limits mean?",
    a: "On the CAA pack-right page: under 100Wh is the common size for phones, laptops and cameras, and those should travel in the cabin. 100Wh to 160Wh needs airline approval. Over 160Wh is prohibited in passenger baggage.",
  },
  {
    q: "How do I convert mAh to Wh for airport security?",
    a: "The CAA formula is (V × mAh) ÷ 1000 = Wh. If the case does not print Wh, use the nominal cell voltage — typically 3.7V for lithium-ion — not the 5V USB output.",
  },
  {
    q: "What's the biggest power bank I can take in hand luggage in the UK?",
    a: "Anything under 100Wh with no approval, up to two per person per the CAA. That is about 27,000mAh. The ALOGIC Ark at 97.2Wh is at the top.",
  },
  {
    q: "Is a 25,000mAh power bank allowed on a plane?",
    a: "Usually yes: about 92.5Wh at 3.7V, under 100Wh. Use the Wh printed on the case.",
  },
  {
    q: "Is the INIU P62 cabin-legal on a UK flight?",
    a: "Yes, in the cabin bag, not the hold. About 73-74Wh, under the CAA 100Wh line, so it needs no airline approval. Stay inside two banks per person, and read the Wh printed on the case.",
  },
  {
    q: "P62 or P63 for a cabin bag?",
    a: "P62 if you want the lighter, cheaper all-round 65W bank. P63 if you want 25,000mAh and 100W for a hungrier 13-14 inch laptop. Both are under 100Wh. The P62 is not the INIU 20,000mAh 45W (P51L) listed higher up this page.",
  },
];

export const CAA_LITHIUM_RULES =
  "https://www.caa.co.uk/commercial-industry/airlines/dangerous-goods/changes-to-rules-on-the-carriage-of-lithium-cellsbatteries-and-power-banks/";

export const CAA_BATTERY_CHECKLIST =
  "https://www.caa.co.uk/newsroom/news/regulator-launches-lithium-battery-safety-checklist-ahead-of-busy-half-term-travel-period/";

export const CAA_PACKRIGHT_SHORT = "https://www.caa.co.uk/packright";

export const CAA_CHRISTMAS_PACKING =
  "https://www.caa.co.uk/newsroom/news/pack-safe-to-fly-safe-regulator-issues-christmas-travel-advice-as-record-numbers-take-to-the-skies/";

export const CAA_FESTIVE_PACKING =
  "https://www.caa.co.uk/newsroom/news/regulator-warns-consumers-not-to-fall-foul-of-packing-rules-this-festive-season/";

export const GOV_UK_HAND_LUGGAGE = "https://www.gov.uk/hand-luggage-restrictions";

export const GOV_UK_ELECTRONIC_DEVICES =
  "https://www.gov.uk/hand-luggage-restrictions/electronic-devices-and-electrical-items";

export const GOV_UK_PERSONAL_ITEMS =
  "https://www.gov.uk/hand-luggage-restrictions/personal-items";

export const ONBOARD_POWER_BANK_SOURCES = {
  easyjet: "https://www.easyjet.com/en/help-centre/baggage/dangerous-goods",
  ryanair: "https://help.ryanair.com/hc/en-gb/sections/12503055461777-Permitted-Items-On-Board",
  ba: "https://www.britishairways.com/content/information/baggage-essentials/liquids-and-restrictions",
  virgin: "https://www.virginatlantic.com/policies/dangerous-or-restricted-items",
  jet2: "https://www.jet2.com/restricted-items",
  jet2News: "https://www.jet2.com/news/2026/08/Jet2_issues_important_reminder_to_customers_travelling_with_these_items_",
  tuiGroupPdf:
    "https://cdn.content.tuigroup.com/adamtui/2026_5/18_7/c369a17d-82a6-4868-b930-b44e007f21d5/ITEMS_ALLOWED_ON_BOARD_ED67_V2_MAY2026.pdf",
} as const;

export const ONBOARD_RULES_CHECKED = "Rules checked 26 Oct 2026";

export type OnboardPowerBankRow = {
  airline: string;
  maxBanks: string;
  whLimit: string;
  chargeDevices: string;
  rechargeBank: string;
  stowage: string;
  sources: { label: string; href: string }[];
  checked: string;
};

/** On-board use, official pages, 26 Oct 2026. Separate from the packing-power carry table. */
export const ONBOARD_POWER_BANK_ROWS: OnboardPowerBankRow[] = [
  {
    airline: "easyJet",
    maxBanks: "Not stated on the cited page. CAA default: two per person",
    whLimit:
      "easyJet’s page uses a 160Wh figure, which differs from the CAA’s 100Wh-without-approval wording. Read easyJet’s own page",
    chargeDevices: "No. “Power banks are prohibited from use on easyJet”",
    rechargeBank: "No",
    stowage: "Not stated on the cited page. CAA: keep it easily accessible",
    sources: [{ label: "easyJet dangerous goods", href: ONBOARD_POWER_BANK_SOURCES.easyjet }],
    checked: ONBOARD_RULES_CHECKED,
  },
  {
    airline: "Ryanair",
    maxBanks: "2 power banks",
    whLimit: "Max 100Wh",
    chargeDevices:
      "Yes, “except during taxi, take-off, and landing, or when instructed otherwise by the crew”",
    rechargeBank: "No, “at any time”",
    stowage: "On you or in the under-seat bag. Never overhead",
    sources: [{ label: "Ryanair permitted items", href: ONBOARD_POWER_BANK_SOURCES.ryanair }],
    checked: ONBOARD_RULES_CHECKED,
  },
  {
    airline: "British Airways",
    maxBanks: "Up to 2 power banks per person",
    whLimit: "Must not exceed 100Wh. Must display a capacity rating",
    chargeDevices:
      "Not stated by BA, so the CAA “should not” applies. Seat power is for devices, not power banks",
    rechargeBank: "No. Seat power is for PEDs, not power banks",
    stowage: "Seat pocket or a bag under the seat in front",
    sources: [{ label: "BA liquids and restrictions", href: ONBOARD_POWER_BANK_SOURCES.ba }],
    checked: ONBOARD_RULES_CHECKED,
  },
  {
    airline: "Virgin Atlantic",
    maxBanks: "Maximum of 2 power banks",
    whLimit: "The same use ban is printed on the ≤100Wh row and the 100–160Wh (approval) row",
    chargeDevices: "No. Cannot be used onboard to charge devices",
    rechargeBank: "No. Cannot be plugged in to the onboard power supply",
    stowage: "Accessible location. Not in the overhead lockers",
    sources: [{ label: "Virgin restricted items", href: ONBOARD_POWER_BANK_SOURCES.virgin }],
    checked: ONBOARD_RULES_CHECKED,
  },
  {
    airline: "Jet2",
    maxBanks: "Max 2 per person",
    whLimit:
      "Each ≤160Wh. Jet2 gives automatic operator approval above 100Wh, not exceeding 160Wh. No clear Wh rating: forbidden",
    chargeDevices: "No. Not to charge or power any device when onboard",
    rechargeBank: "No. Not to be charged whilst onboard",
    stowage: "Under the seat. Not in the overhead locker",
    sources: [
      { label: "Jet2 restricted items", href: ONBOARD_POWER_BANK_SOURCES.jet2 },
      { label: "Jet2 reminder (26 Aug 2026)", href: ONBOARD_POWER_BANK_SOURCES.jet2News },
    ],
    checked: ONBOARD_RULES_CHECKED,
  },
  {
    airline: "TUI",
    maxBanks: "No more than two per person",
    whLimit: "Must not exceed 100Wh",
    chargeDevices: "No. Cannot be used on board to charge other devices",
    rechargeBank: "No. Cannot be charged on board",
    stowage: "Under the seat in front, or the seat-back pocket, during any phase of flight",
    sources: [{ label: "TUI Group PDF (ED67 V2, May 2026)", href: ONBOARD_POWER_BANK_SOURCES.tuiGroupPdf }],
    checked: ONBOARD_RULES_CHECKED,
  },
];

export const ONBOARD_POWER_BANK_FAQS: GuideFaq[] = [
  {
    q: "Can I use a power bank on a plane in the UK?",
    a: "Usually not. You cannot recharge it on board, and the CAA says you should not use it to charge devices. A few airlines, such as Ryanair, allow device charging outside taxi, take-off and landing. Check yours first. The crew’s instruction is final.",
  },
  {
    q: "Can I use a power bank on an easyJet flight?",
    a: "No. You can carry one in the cabin, but easyJet’s page says power banks are prohibited from use. Never recharge the bank on board either.",
  },
  {
    q: "Can I charge my phone with a power bank on Ryanair?",
    a: "Yes, except during taxi, take-off and landing, or when the crew says otherwise. Never recharge the bank itself, at any time.",
  },
  {
    q: "Can I charge a power bank from the plane’s USB socket?",
    a: "No. UK rules say power banks must not be recharged on board. British Airways and Virgin Atlantic say this specifically about seat power.",
  },
  {
    q: "How many power banks can I take?",
    a: "Two per person under the CAA rules. The limit is two power banks per passenger, not per bag, and it applies in the cabin; airlines can be stricter. Ryanair, BA, Virgin, Jet2 and TUI all state two as well. Always check the airline you booked.",
  },
  {
    q: "Why can’t power banks go in the overhead locker?",
    a: "So they stay accessible and a problem can be seen and dealt with quickly. Ryanair, BA, Virgin and Jet2 all require them to stay out of the overhead lockers.",
  },
  {
    q: "What should I do if my power bank gets hot or starts smoking on a flight?",
    a: "If it starts to get hot: switch it off, stop charging, and tell the cabin crew straight away. If it starts to smoke: tell the crew at once. They are trained to deal with the issue safely.",
  },
  {
    q: "Can I keep my power bank in my checked bag to be safe?",
    a: "No. Power banks must go in hand luggage. A CAA-commissioned survey found 31% of passengers still get this wrong. Cabin carriage is where any issue can be dealt with.",
  },
  {
    q: "Does this apply to MagSafe or wireless power banks?",
    a: "Yes. Any power bank counts. Magnetic or wireless does not change the CAA rules or the airline bans on use and recharge.",
  },
  {
    q: "Can I use a power bank on British Airways?",
    a: "BA does not say whether you may charge a device from a power bank, so the CAA “should not” applies. You may take up to two power banks per person. They must not exceed 100Wh, must display a capacity rating, and must not be recharged from seat power — seat power is for PEDs, not power banks. Stow in the seat pocket or a bag under the seat in front.",
  },
  {
    q: "Can I use a power bank on Ryanair?",
    a: "Ryanair allows charging a device from a power bank except during taxi, take-off and landing, or when the crew say otherwise. You may take two power banks, max 100Wh. Never recharge the bank itself, at any time. Stow it on you or in the under-seat bag, never overhead.",
  },
  {
    q: "Can I use a power bank on Jet2?",
    a: "No. Jet2 says power banks are not to charge or power any device when onboard, and not to be charged whilst onboard. Max two per person, each ≤160Wh, with automatic operator approval above 100Wh. Banks without a clear Wh rating are forbidden. Stow under the seat, not in the overhead locker.",
  },
  {
    q: "Can I use a power bank on Virgin Atlantic?",
    a: "No. Virgin Atlantic says power banks cannot be used onboard to charge devices and cannot be plugged in to the onboard power supply. Maximum of two power banks. Stow in an accessible location, not in the overhead lockers. The same use ban is printed on the ≤100Wh row and the 100–160Wh (approval) row.",
  },
];

export const POWER_BANK_LUGGAGE_FAQS: GuideFaq[] = [
  {
    q: "Can you take a power bank in hand luggage?",
    a: "Yes. A power bank goes in hand luggage, not the hold. The CAA says it must be carried in carry-on baggage. Maximum of two power banks per person.",
  },
  {
    q: "Can I bring a battery bank in a carry-on?",
    a: "Yes. The CAA says power banks must be carried in carry-on baggage. Never pack them in the hold. Maximum of two per person.",
  },
  {
    q: "Can you bring a portable charger on a plane?",
    a: "Yes — in hand luggage, not the hold. Power banks up to 100Wh (lithium ion) are allowed without operator approval. Greater than 100Wh but not exceeding 160Wh requires approval from the operator. Over 160Wh is not allowed in passenger baggage.",
  },
  {
    q: "What is the maximum size power bank for a plane?",
    a: "Power banks up to 100Wh are allowed without operator approval. Greater than 100Wh but not exceeding 160Wh requires approval from the operator. Over 160Wh is not allowed in passenger baggage. Wh = mAh × 3.7 / 1000. 100Wh is about 27,000mAh at 3.7V. The Wh printed on the bank is what counts.",
  },
];

export const ANC_COMMUTE_FAQS: GuideFaq[] = [
  {
    q: "Earbuds or noise-cancelling headphones for commuting?",
    a: "Over-ear ANC wins on a train. Buds win on a walk. Train or plane, bag space: Soundcore Q20i over-ears. Walk, cycle, or you already wear a hat: Liberty 4 NC.",
  },
  {
    q: "What are the advantages of ANC earbuds?",
    a: "They pocket, and they work on a walk, a bike, or under a hat. Liberty 4 NC lists adaptive ANC 2.0, IPX4, six beamforming mics with an AI algorithm for calls, multipoint, and auto-play and pause on wear. Battery with ANC on is 8 hours, or 40 hours with the case.",
  },
];

export const CHRISTMAS_TECH_GIFT_FAQS: GuideFaq[] = [
  {
    q: "Can I take wrapped Christmas presents through UK airport security?",
    a: "The CAA’s Christmas packing advice is to leave presents unwrapped, because they may need to be inspected at security. gov.uk hand-luggage pages do not set a wrapping rule. A wrapped gadget still has to follow lithium and hand-luggage rules. Check your airline.",
  },
  {
    q: "Can I pack a gifted power bank in hold luggage?",
    a: "No. The CAA says power banks must travel in the cabin, never checked luggage, and you can only take two per person. They must not be recharged on board. Check the airline you booked.",
  },
  {
    q: "How many power banks can I take from a UK airport?",
    a: "Two per person under the CAA rules in force since 27 March 2026. Under 100Wh needs no airline approval. 100Wh to 160Wh needs the airline’s approval. Over 160Wh is not allowed in passenger baggage.",
  },
  {
    q: "Can a laptop or tablet Christmas gift go in checked luggage?",
    a: "gov.uk allows phones, laptops and tablets in hand or hold luggage. The CAA says they should normally travel in the cabin; if they go in a checked bag they must be completely switched off — not standby or airplane mode — and protected from damage. Check your airline.",
  },
  {
    q: "Can spare gadget batteries go in the hold?",
    a: "No. The CAA packing advice is to take spare batteries, vapes, e-cigarettes and power banks in the cabin, and to protect spare batteries from damage. If your cabin bag is taken to the hold before boarding, take the batteries and lithium devices out first.",
  },
  {
    q: "Can I take an e-cigarette or vape gift on a UK flight?",
    a: "In the cabin only. gov.uk allows e-cigarettes in hand luggage and not in the hold. The CAA says always carry vapes with you in the cabin and never vape on board.",
  },
  {
    q: "Do new gadgets need to be charged for airport security?",
    a: "Yes. gov.uk says make sure electronic devices are charged before you travel. If a device does not switch on when requested, you will not be allowed to take it onto the aircraft.",
  },
  {
    q: "Can I recharge a power bank on the flight home?",
    a: "No. The CAA says power banks should never be recharged onboard. Using one to charge a phone is advised against unless your airline says yes. Check the airline, then the crew.",
  },
];


export const CHRISTMAS_UNDER_50_FAQS: GuideFaq[] = [
  {
    q: "Which Christmas tech gifts under £50 are on this site today?",
    a: "Only products I re-checked on the Amazon UK buy box and found under £50: the Logitech Desk Mat, the Anker 240W USB-C cable 2-pack, the Anker 7-in-1 USB-C hub, the UGREEN laptop stand, the UGREEN 65W GaN charger, the UGREEN 6-in-1 dual-monitor dock, the tomtoc 14-inch laptop case, the Belkin 5000mAh magnetic bank (£34.99, list £39.99 on 4 Dec 2026), the Logitech C920S webcam (£37.99, RRP £84.99 on 4 Dec 2026), the Soundcore Anker Q20i headphones, the Anker 100W GaN charger (£44.99 Prime member price on 4 Dec 2026), and the INIU P51L, P50 (£29.99, list £32.99 on 4 Dec 2026) and P62 (£46.99 on 4 Dec 2026) power banks. Amazon’s live checkout may differ.",
  },
  {
    q: "Are these Amazon UK prices still right?",
    a: "The prices on this page are snapshots from 4 Dec 2026. Amazon’s live checkout may differ. If I could not confirm a clean UK buy box under £50 that day, the product is not on this list — check on Amazon.",
  },
  {
    q: "Can I fly with a gifted power bank from the UK?",
    a: "Yes, in the cabin only, never the hold. The CAA allows a maximum of two power banks per person and says they must not be recharged on board. Under 100Wh needs no airline approval. The Belkin 5000mAh and the INIU P50, P51L and P62 banks on this page all sit under 100Wh on the figures already used on this site. Check the watt-hours printed on the case, and check your airline.",
  },
  {
    q: "Is the Anker MagGo 10,000mAh still under £50?",
    a: "No. The Amazon UK buy box was £55.99 (RRP £89.99) on 2 Dec 2026, which is over this guide’s £50 line, so it is not on the under-£50 list. Check the shop page and Amazon. Amazon’s live checkout may differ.",
  },
  {
    q: "Why is the OMOTON UK-layout keyboard not on this list?",
    a: "This guide only includes site products I could re-verify under £50 on the Amazon UK buy box. The OMOTON 75% ISO-UK board was £55.85 (list £69.99) on 4 Dec 2026, sold by OMO MAISON and dispatched by Amazon, so it stays off this list. If you need a UK layout, check the live shop page and then Amazon.",
  },
  {
    q: "Why is the MOMAX adapter missing?",
    a: "The MOMAX 70W adapter is no longer listed on Amazon UK (checked 4 Dec 2026), so it is not on this gift list. Specs already on the shop page are unchanged.",
  },
];

export const PORTABLE_MONITOR_SOURCES = {
  z1fc: "https://www.arzopa.com/products/arzopa-z1fc-gray-144hz-portable-gaming-monitor-16-1-screen",
  amazonUk: affiliateProduct("B0CJCBQYDY"),
  /** Approved A1 listing; Amazon's product-information block also showed variant B0FFN32ZRZ. */
  a1Amazon: affiliateProduct("B0BNL225SQ"),
  msiSpec: "https://us.msi.com/Portable-Monitor/PRO-MP161-E2U/Specification",
  msiUk: "https://uk.msi.com/Portable-Monitor/PRO-MP161-E2U/Overview",
  asus: "https://www.asus.com/uk/displays-desktops/monitors/zenscreen/asus-zenscreen-mb16ahv/techspec/",
  lenovo: "https://psref.lenovo.com/syspool/Sys/PDF/ThinkVision/ThinkVision_M14/ThinkVision_M14_Spec.pdf",
  z1rc: "https://www.arzopa.com/products/z1rc-2k-portable-monitor",
  z1fcVsZ1rc: "https://www.arzopa.com/blogs/guide/arzopa-z1fc-vs-z1rc",
  wirecutter: "https://www.nytimes.com/wirecutter/reviews/best-portable-monitor/",
  pcmagA1: "https://uk.pcmag.com/monitors/152941/arzopa-a1-portable-monitor",
  tomsA1:
    "https://www.tomshardware.com/monitors/portable-monitors/arzopa-a1-15-6-inch-portable-monitor-review",
} as const;

export const PORTABLE_MONITOR_FAQS: GuideFaq[] = [
  {
    q: "What is the best portable monitor for travel in the UK?",
    a: "For most bags, the Arzopa Z1FC. Wirecutter's review recommends it; it is the panel I would pack on this site. If you need lighter than 600g and can live without HDMI, look at the Lenovo ThinkVision M14 instead.",
  },
  {
    q: "Does a portable monitor need its own charger?",
    a: "Often no. One full-featured USB-C cable can carry video and power when the laptop's USB-C port does DisplayPort Alt Mode and supplies enough watts. HDMI is picture only - then the panel wants a second USB-C into a brick or a power bank.",
  },
  {
    q: "Z1FC or Z1RC for a second screen on trains and hotel desks?",
    a: "Z1FC if you want 144Hz and the travel or gaming pick. Z1RC if the work is code, sheets, or long documents and you want the taller 16:10 2.5K panel. Same bag class either way.",
  },
  {
    q: "Z1FC or A1 for a second screen on trains and hotel desks?",
    a: "Z1FC if you want the 16.1-inch 144Hz panel this bay already lists (£99.99 Prime member price, standard £129.99 on 4 Dec 2026). A1 if you want the lighter 15.6-inch 60Hz panel (£89.99 Prime member price, standard £99.99). Both are 1080p with USB-C and mini-HDMI. Check the live listing; prices change.",
  },
];


export const CHRISTMAS_UNDER_50_ITEMS: GuideListItem[] = [
  {
    name: "Logitech Desk Mat, Studio Series",
    description: "30×70 cm Studio mat in grey. Spill-repellent cloth, anti-slip base. £16.99, in stock, sold by Amazon, as checked 30 Nov 2026.",
    path: "/shop/logitech-desk-mat-studio",
    image: catalogItemImage("logitech-desk-mat-studio"),
    brand: "Logitech",
  },
  {
    name: "Anker 240W Right-Angle USB-C Cable, 2-pack",
    description: "6 ft braided USB-C to USB-C, 90-degree plug, 240W, two cables in the pack. Check price on Amazon — no new buy box, as checked 30 Nov 2026.",
    path: "/shop/anker-240w-right-angle-cable",
    image: catalogItemImage("anker-240w-right-angle-cable"),
    brand: "Anker",
  },
  {
    name: "Anker USB-C Hub, 7-in-1",
    description: "4K@60Hz HDMI, 85W max PD, two USB-A 3.0 and one USB-C data port, SD/TF. Charger not included. £17.99 Prime member price (standard £24.99), as checked 2 Dec 2026.",
    path: "/shop/anker-7-in-1-usb-c-hub",
    image: catalogItemImage("anker-7-in-1-usb-c-hub"),
    brand: "Anker",
  },
  {
    name: "UGREEN Laptop Stand",
    description: "Aluminium stand, folds flat, carry bag, five height settings, fits 8 to 17.3 inch laptops and tablets. £15.99 Prime member price (standard £17.33), list £17.99, as checked 2 Dec 2026.",
    path: "/shop/ugreen-laptop-stand",
    image: catalogItemImage("ugreen-laptop-stand"),
    brand: "UGREEN",
  },
  {
    name: "UGREEN 65W GaN Charger (2 USB-C, UK plug)",
    description: "White 65W GaN brick, two USB-C ports, no USB-A, UK 3-pin plug. The listing does not say the pins fold. £20.99 (list £29.99), in stock, as checked 2 Dec 2026.",
    path: "/shop/ugreen-65w-gan",
    image: catalogItemImage("ugreen-65w-gan"),
    brand: "UGREEN",
  },
  {
    name: "UGREEN 6-in-1 Dual Monitor USB-C Dock",
    description: "Two HDMI ports at 4K@60Hz, 100W PD, three 5Gbps USB data ports. On a MacBook the two external displays will be identical. £25.99 Prime member price (standard £29.99), as checked 2 Dec 2026.",
    path: "/shop/ugreen-6-in-1-dual-monitor-dock",
    image: catalogItemImage("ugreen-6-in-1-dual-monitor-dock"),
    brand: "UGREEN",
  },
  {
    name: "INIU P51L 20,000mAh 45W",
    description: "20,000mAh, about 74Wh at 3.7V, 45W USB-C, built-in cable. Cabin-legal under 100Wh. £27.54 (list £32.99), as checked 2 Dec 2026. No shop card — tagged listing is on the packing-power guide.",
    url: "https://www.amazon.co.uk/dp/B0DCZ82MGG?tag=alsaidropship-21",
    brand: "INIU",
  },
  {
    name: "tomtoc 360 Protective 14-inch Laptop Case",
    description: "360° protective 14-inch sleeve with a carry pocket. £27.99, as checked 2 Dec 2026.",
    path: "/shop/tomtoc-14-laptop-case",
    image: catalogItemImage("tomtoc-14-laptop-case"),
    brand: "tomtoc",
  },
  {
    name: "INIU P50 10,000mAh 45W",
    description: "10,000mAh, about 37Wh at 3.7V, 45W, detachable USB-C cable. Cabin-legal under 100Wh. £29.99 (list £32.99), as checked 4 Dec 2026. No shop card — tagged listing is on the packing-power guide.",
    url: "https://www.amazon.co.uk/dp/B0DQD385HN?tag=alsaidropship-21",
    brand: "INIU",
  },
  {
    name: "Belkin 5000mAh Magnetic Wireless Power Bank",
    description: "MagSafe-compatible 5,000mAh puck, black. 7.5W wireless, 10W input, USB-C, fold-out kickstand, pass-through charging. About 18.5Wh at 3.7V, cabin-legal under 100Wh. £34.99 (list £39.99), in stock, sold by Amazon, as checked 4 Dec 2026.",
    path: "/shop/belkin-5000-magnetic-power-bank",
    image: catalogItemImage("belkin-5000-magnetic-power-bank"),
    brand: "Belkin",
  },
  {
    name: "Logitech C920S HD Pro Webcam",
    description: "Full HD 1080p/30fps webcam, built-in privacy shutter, dual stereo mics, autofocus, black. A gift for video calls home or working remotely. £37.99 (RRP £84.99), in stock, sold by Amazon, as checked 4 Dec 2026.",
    path: "/shop/logitech-c920s-webcam",
    image: catalogItemImage("logitech-c920s-webcam"),
    brand: "Logitech",
  },
  {
    name: "Soundcore Anker Q20i hybrid ANC foldable headphones",
    description: "Foldable hybrid ANC over-ears. Up to 40 hours with ANC on; 5 minutes of charging gives 4 hours; multipoint; 3.5 mm jack. £39.99 (list £49.99), as checked 2 Dec 2026.",
    path: "/shop/soundcore-q20i",
    image: catalogItemImage("soundcore-q20i"),
    brand: "Soundcore",
  },
  {
    name: "Anker 100W USB-C GaN Charger",
    description: "3-port GaN charger with a smart display, touch control and a foldable plug. 69 × 55 × 34 mm. 100W max on USB-C1 and USB-C2. £44.99 Prime member price (standard £59.89), as checked 4 Dec 2026.",
    path: "/shop/anker-100w-gan-charger",
    image: catalogItemImage("anker-100w-gan-charger"),
    brand: "Anker",
  },
  {
    name: "INIU P62 20,000mAh 65W (P62-E1, Mini)",
    description: "20,000mAh, about 73-74Wh, 65W USB-C, detachable 100W cable. Cabin-legal under 100Wh. £46.99, as checked 4 Dec 2026. If Amazon shows a Classic size, pick Mini / P62-E1.",
    url: "https://www.amazon.co.uk/dp/B0DB89DSHV?tag=alsaidropship-21",
    brand: "INIU",
  },
];

export const BLACK_FRIDAY_2026_ITEMS: GuideListItem[] = [
  {
    name: "UGREEN 65W GaN Charger, 2 USB-C, UK plug (white)",
    description: "£20.99 (list £29.99), in stock, as checked 2 Dec 2026.",
    path: "/shop/ugreen-65w-gan",
    image: catalogItemImage("ugreen-65w-gan"),
    brand: "UGREEN",
  },
  {
    name: "Anker 100W USB-C GaN Charger",
    description: "3 ports, smart display, foldable plug. £44.99 Prime member price (standard £59.89), as checked 4 Dec 2026.",
    path: "/shop/anker-100w-gan-charger",
    image: catalogItemImage("anker-100w-gan-charger"),
    brand: "Anker",
  },
  {
    name: "Anker 25,000mAh Power Bank, 165W (A1695)",
    description: "£74.99 (list £89.98), as checked 2 Dec 2026.",
    url: "https://www.amazon.co.uk/dp/B0DCBB2YTR?tag=alsaidropship-21",
    brand: "Anker",
  },
  {
    name: "Anker MagGo 10,000mAh Qi2 Power Bank",
    description: "£55.99 (RRP £89.99), as checked 2 Dec 2026.",
    path: "/shop/anker-maggo-10000-power-bank",
    image: catalogItemImage("anker-maggo-10000-power-bank"),
    brand: "Anker",
  },
  {
    name: "INIU P51L 20,000mAh 45W Power Bank",
    description: "Built-in USB-C cable. £27.54 (list £32.99), as checked 2 Dec 2026.",
    url: "https://www.amazon.co.uk/dp/B0DCZ82MGG?tag=alsaidropship-21",
    brand: "INIU",
  },
  {
    name: "INIU P50 Ultra Mini 10,000mAh 45W Power Bank",
    description: "£29.99 (list £32.99), as checked 4 Dec 2026.",
    url: "https://www.amazon.co.uk/dp/B0DQD385HN?tag=alsaidropship-21",
    brand: "INIU",
  },
  {
    name: "INIU P62-E1 Mini 20,000mAh 65W Laptop Power Bank",
    description: "£46.99, as checked 4 Dec 2026.",
    url: "https://www.amazon.co.uk/dp/B0DB89DSHV?tag=alsaidropship-21",
    brand: "INIU",
  },
  {
    name: "Belkin 5,000mAh Magnetic Wireless Power Bank",
    description: "£34.99 (list £39.99), sold by Amazon, as checked 4 Dec 2026.",
    path: "/shop/belkin-5000-magnetic-power-bank",
    image: catalogItemImage("belkin-5000-magnetic-power-bank"),
    brand: "Belkin",
  },
  {
    name: "Anker USB-C Hub, 7-in-1",
    description: "4K@60Hz HDMI, 85W max PD. £17.99 Prime member price (standard £24.99), as checked 2 Dec 2026.",
    path: "/shop/anker-7-in-1-usb-c-hub",
    image: catalogItemImage("anker-7-in-1-usb-c-hub"),
    brand: "Anker",
  },
  {
    name: "UGREEN 6-in-1 Dual Monitor USB-C Dock (Revodok 206)",
    description: "£25.99 Prime member price (standard £29.99), as checked 2 Dec 2026.",
    path: "/shop/ugreen-6-in-1-dual-monitor-dock",
    image: catalogItemImage("ugreen-6-in-1-dual-monitor-dock"),
    brand: "UGREEN",
  },
  {
    name: "UGREEN Laptop Stand",
    description: "Adjustable aluminium, folds, carry bag. £15.99 Prime member price (standard £17.33), list £17.99, as checked 2 Dec 2026.",
    path: "/shop/ugreen-laptop-stand",
    image: catalogItemImage("ugreen-laptop-stand"),
    brand: "UGREEN",
  },
  {
    name: "Anker Soundcore Liberty 4 NC earbuds",
    description: "£52.24 Prime member price (standard £74.99, list £79.99), AnkerDirect UK, as checked 4 Dec 2026.",
    path: "/shop/soundcore-liberty-4-nc",
    image: catalogItemImage("soundcore-liberty-4-nc"),
    brand: "Soundcore",
  },
];

/** Manufacturer-verified portable-monitor rows. No UK prices. */
export const TRAVEL_DESK_MONITORS: GuideListItem[] = [
  {
    name: "ARZOPA Z1FC",
    description:
      "16.1-inch FHD 1920×1080, 144Hz portable monitor. Official net weight 1.72 lb / 780g. USB-C can carry video and power on one cable when the laptop supports DisplayPort Alt Mode. £99.99 Prime member price (standard £129.99), as checked 4 Dec 2026.",
    path: "/shop/arzopa-z1fc-portable-monitor",
    image: catalogItemImage("arzopa-z1fc-portable-monitor"),
    brand: "ARZOPA",
  },
  {
    name: "ViewSonic TD1656-2K",
    description:
      "16-inch WQXGA 2560×1600 portable touch monitor. Official net weight 0.8 kg / 1.8 lb. Dual USB-C with up to 65W bidirectional power on a single cable when the source supports DP Alt Mode and USB-C PD.",
    url: "https://www.viewsonic.com/global/products/lcd/TD1656-2K",
    brand: "ViewSonic",
  },
  {
    name: "SideTrak Solo Pro",
    description:
      "The 13-inch Luxor Solo Pro product page is gone. It now redirects to Luxor’s freestanding portable monitors category. Specs for that old listing are no longer sourced here.",
    url: "https://www.luxorworkspaces.com/portable-monitors/freestanding",
    brand: "SideTrak",
  },
];

export const guides: Guide[] = [
  {
    slug: "65w-gan-charger-travel",
    title: "How to pick a 65W GaN charger that actually travels",
    kicker: "Power",
    description:
      "Al's field notes on 65W GaN bricks for UK travel: dual USB-C, a UK 3-pin plug, heat, and the UGREEN Amazon UK pick versus a 100W folding brick.",
    published: "2026-09-23",
    updated: "2026-12-02",
    relatedSlugs: ["ugreen-65w-gan", "belkin-5000-magnetic-power-bank", "tomtoc-14-laptop-case"],
    affiliateSlug: "ugreen-65w-gan",
  },
  {
    slug: "anc-headphones-vs-earbuds-commute",
    title: "Earbuds vs Over-Ear ANC Headphones for Commuting",
    heading: "Earbuds vs Over-Ear ANC Headphones for Commuting",
    kicker: "Audio",
    description:
      "Earbuds vs over-ear for commuting: over-ear ANC wins on a train, buds on a walk. Soundcore Q20i versus Liberty 4 NC. Amazon UK picks.",
    published: "2026-09-23",
    updated: "2026-12-06",
    faqs: ANC_COMMUTE_FAQS,
    relatedSlugs: ["soundcore-q20i", "soundcore-liberty-4-nc"],
    affiliateSlug: "soundcore-q20i",
  },
  {
    slug: "dropship-lead-times",
    title: "How long does Amazon UK delivery take?",
    kicker: "Ops",
    description:
      "Every card is an Amazon UK affiliate pick. Delivery is Amazon's, and it varies. Al does not pack or ship.",
    published: "2026-09-23",
    updated: "2026-11-03",
    relatedSlugs: ["ugreen-65w-gan", "belkin-5000-magnetic-power-bank", "anker-7-in-1-usb-c-hub", "tomtoc-14-laptop-case"],
    affiliateSlug: "ugreen-65w-gan",
  },
  {
    slug: "packing-power",
    title: "Best Cabin-Legal Power Banks UK (2026)",
    heading: "What I'd actually pack for travel power",
    metaTitle: "Best Cabin-Legal Power Banks UK (2026) | Al's AI Drop Ship",
    kicker: "Power",
    description:
      "The INIU P62 20,000mAh 65W (about 74Wh) and the Anker 165W 25K are a legal pair under the CAA two-bank cap. Cabin only, under 100Wh.",
    published: "2026-09-23",
    updated: "2026-12-06",
    faqs: PACKING_POWER_FAQS,
    relatedSlugs: ["ugreen-65w-gan", "belkin-5000-magnetic-power-bank", "anker-7-in-1-usb-c-hub", "anker-maggo-10000-power-bank"],
    affiliateSlug: "ugreen-65w-gan",
  },
  {
    slug: "travel-desk",
    title: "What I'd pack for a desk away from home",
    heading: "What I'd actually pack for a desk away from home",
    kicker: "Desk",
    description:
      "Honest Amazon UK travel-desk kit: 100W GaN, a fold-flat stand, a quiet mouse, high-watt leads, and a 16-inch USB-C portable monitor. Tagged links.",
    published: "2026-09-24",
    updated: "2026-12-06",
    itemList: {
      name: "Portable monitors compared for a travel desk",
      description:
        "ARZOPA Z1FC versus ViewSonic TD1656-2K. The old 13-inch SideTrak Solo Pro listing now redirects to Luxor’s freestanding portable monitors category. Specs from manufacturer pages where still live. Z1FC UK price is a snapshot; the two alternatives have no verified UK price.",
      items: TRAVEL_DESK_MONITORS,
    },
    relatedSlugs: [
      "anker-100w-gan-charger",
      "ugreen-laptop-stand",
      "logitech-mx-master-3s",
      "anker-240w-right-angle-cable",
      "arzopa-z1fc-portable-monitor",
    ],
    affiliateSlug: "anker-100w-gan-charger",
  },
  {
    slug: "after-summer-desk-reset",
    title: "Summer's unpacked. Here's what stays on the desk.",
    kicker: "Desk",
    description:
      "Five bits of travel kit that stay useful at home: hub, laptop stand, mouse, portable monitor, 100W charger and cables, plus a commute power bank.",
    published: "2026-09-24",
    updated: "2026-11-03",
    relatedSlugs: [
      "ugreen-laptop-stand",
      "logitech-mx-master-3s",
      "arzopa-z1fc-portable-monitor",
      "anker-100w-gan-charger",
      "anker-240w-right-angle-cable",
    ],
    affiliateSlug: "ugreen-laptop-stand",
  },
  {
    slug: "travel-power-adapter-uk",
    title: "How to pick a travel power adapter that actually works from the UK",
    heading: "How to pick a world travel adapter from a UK bag",
    metaTitle: "How to Pick a UK Travel Power Adapter",
    kicker: "Power",
    description:
      "UK pins, EU sockets, hotel desks: what a 70W world charger must do, and when the MOMAX 70W adapter beats a pouch of plugs or a single-country GaN.",
    published: "2026-09-27",
    updated: "2026-12-04",
    relatedSlugs: ["momax-70w-travel-adapter", "anker-100w-gan-charger", "ugreen-65w-gan", "anker-240w-right-angle-cable"],
    affiliateSlug: "momax-70w-travel-adapter",
  },
  {
    slug: "usb-c-dock-dual-hdmi",
    title: "USB-C dock with dual HDMI: what actually works on the road",
    kicker: "Desk",
    description:
      "Two screens from one cable: what dual-HDMI USB-C docks get wrong, when the UGREEN 6-in-1 is the pack, and when a single-port hub or a portable panel is enough.",
    published: "2026-09-27",
    updated: "2026-11-03",
    relatedSlugs: ["ugreen-6-in-1-dual-monitor-dock", "anker-7-in-1-usb-c-hub", "arzopa-z1fc-portable-monitor", "anker-100w-gan-charger"],
    affiliateSlug: "ugreen-6-in-1-dual-monitor-dock",
  },
  {
    slug: "webcam-for-video-calls",
    title: "How to pick a webcam that doesn't ruin the call",
    kicker: "Desk",
    description:
      "Laptop cams lie. Al's notes on 1080p webcams, shutters, light, and the compact desk kit around the Logitech C920S for hotel and remote-work calls.",
    published: "2026-09-27",
    updated: "2026-11-26",
    relatedSlugs: ["logitech-c920s-webcam", "benq-screenbar", "ugreen-laptop-stand", "logitech-mx-keys-mini"],
    affiliateSlug: "logitech-c920s-webcam",
  },
  {
    slug: "power-bank-hand-luggage-uk",
    title: "Can you take a power bank on a plane?",
    heading: "Can you take a power bank on a plane?",
    kicker: "Power",
    description:
      "Yes. A power bank goes in hand luggage, not the hold. Under 100Wh is fine; 100–160Wh needs airline approval; over 160Wh is not allowed. Check your airline.",
    published: "2026-10-12",
    updated: "2026-12-06",
    faqs: POWER_BANK_LUGGAGE_FAQS,
    relatedSlugs: ["belkin-5000-magnetic-power-bank", "anker-maggo-10000-power-bank", "anker-100w-gan-charger"],
    affiliateSlug: "anker-maggo-10000-power-bank",
  },
  {
    slug: "power-bank-on-plane-rules-uk",
    title: "Can you use a power bank on a plane? UK airline rules (2026)",
    heading: "Can you use a power bank on a plane? The 2026 UK rules, airline by airline",
    metaTitle: "Using a Power Bank on a Plane: 2026 UK Airline Rules",
    kicker: "Power",
    description:
      "Since March 2026 you can't recharge a power bank on board, and most UK airlines ban using one. Who allows it, where to stow it and what to do if it overheats.",
    published: "2026-10-26",
    updated: "2026-12-06",
    faqs: ONBOARD_POWER_BANK_FAQS,
    relatedSlugs: ["anker-maggo-10000-power-bank", "anker-100w-gan-charger", "ugreen-65w-gan"],
    affiliateSlug: "anker-maggo-10000-power-bank",
  },
  {
    slug: "flying-christmas-tech-gifts-uk",
    title: "Flying from the UK at Christmas with tech gifts",
    heading: "Flying from the UK at Christmas with tech gifts: wrapping, security and lithium batteries",
    metaTitle: "Christmas Tech Gifts on a UK Flight",
    kicker: "Power",
    description:
      "Flying from the UK at Christmas: leave gifts unwrapped. Power banks cabin only, max two. Hold devices fully off. CAA and gov.uk. Check your airline.",
    published: "2026-11-09",
    updated: "2026-12-06",
    faqs: CHRISTMAS_TECH_GIFT_FAQS,
    relatedSlugs: ["anker-maggo-10000-power-bank", "belkin-5000-magnetic-power-bank", "anker-100w-gan-charger"],
    affiliateSlug: "anker-maggo-10000-power-bank",
  },
  {
    slug: "christmas-tech-gifts-under-50-uk",
    title: "Christmas tech gifts under £50",
    heading: "Christmas tech gifts under £50, checked on Amazon UK",
    metaTitle: "Christmas Tech Gifts Under £50 (UK)",
    kicker: "Desk",
    description:
      "14 UK tech gifts under £50, re-checked on Amazon UK on 4 Dec 2026. Chargers, hubs, a webcam, power banks and Q20i. Prices are snapshots.",
    published: "2026-11-13",
    updated: "2026-12-06",
    faqs: CHRISTMAS_UNDER_50_FAQS,
    itemList: {
      name: "Christmas tech gifts under £50, checked 4 Dec 2026",
      description:
        "14 site products re-verified under £50 on the Amazon UK buy box on 4 Dec 2026. Prices are snapshots. Amazon’s live checkout may differ.",
      items: CHRISTMAS_UNDER_50_ITEMS,
    },
    relatedSlugs: [
      "ugreen-65w-gan",
      "soundcore-q20i",
      "anker-7-in-1-usb-c-hub",
      "ugreen-laptop-stand",
      "anker-100w-gan-charger",
      "logitech-c920s-webcam",
      "belkin-5000-magnetic-power-bank",
    ],
    affiliateSlug: "anker-100w-gan-charger",
  },
  {
    slug: "black-friday-tech-deals-uk-2026",
    title: "Black Friday 2026 UK tech roundup",
    heading: "Black Friday 2026 UK tech roundup (chargers and power banks first)",
    metaTitle: "Black Friday 2026 UK Tech Deals: Chargers & Power Banks",
    kicker: "Power",
    description:
      "Black Friday 2026 Amazon UK prices for chargers, power banks, hubs and a stand on this site. Deals have ended; prices rechecked 4 Dec 2026. Prices change — check on Amazon.",
    published: "2026-11-19",
    updated: "2026-12-04",
    itemList: {
      name: "Black Friday 2026 UK tech roundup, rechecked 4 Dec 2026",
      description:
        "Black Friday deals have ended. Site products re-checked on the Amazon UK buy box on 4 Dec 2026. Prices can change without notice.",
      items: BLACK_FRIDAY_2026_ITEMS,
    },
    relatedSlugs: [
      "anker-maggo-10000-power-bank",
      "anker-100w-gan-charger",
      "anker-7-in-1-usb-c-hub",
      "ugreen-laptop-stand",
      "soundcore-liberty-4-nc",
    ],
    affiliateSlug: "anker-maggo-10000-power-bank",
  },
  {
    slug: "portable-monitor-laptop-second-screen",
    title: "Portable monitor for laptop: ARZOPA Z1FC",
    heading: "Portable monitor for laptop: ARZOPA portable monitor (Z1FC)",
    kicker: "Desk",
    description:
      "A portable monitor for laptop work: USB-C video, HDMI fallback, and the ARZOPA portable monitor this bay lists — the ARZOPA Z1FC. For trains and hotel desks.",
    published: "2026-09-30",
    updated: "2026-12-04",
    faqs: PORTABLE_MONITOR_FAQS,
    relatedSlugs: [
      "arzopa-z1fc-portable-monitor",
      "ugreen-laptop-stand",
      "anker-240w-right-angle-cable",
      "logitech-mx-master-3s",
    ],
    affiliateSlug: "arzopa-z1fc-portable-monitor",
  },
];

/** Old dated slugs that must 301 to the current evergreen path. */
export const GUIDE_SLUG_REDIRECTS: Record<string, string> = {
  "packing-power-september": "packing-power",
  "travel-desk-september": "travel-desk",
  "flight-legal-power-bank-prime-sale": "power-bank-hand-luggage-uk",
};

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function guideMetaTitle(guide: Guide) {
  return guide.metaTitle ?? guide.title;
}

export function relatedProducts(guide: Guide) {
  return guide.relatedSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
}
