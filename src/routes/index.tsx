import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  ChristmasHangarDressing,
  ChristmasHeroDressing,
  isChristmasThemeActive,
} from "@/components/christmas";
import { CityTicker } from "@/components/city-ticker";
import { ChristmasGiftsLinks } from "@/components/christmas-gifts-links";
import { GuideCard } from "@/components/guide-card";
import { JsonLd } from "@/components/json-ld";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { Telemetry } from "@/components/telemetry";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { catalog, featuredProducts } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { APP_NAME, APP_TAGLINE, FAQS, pageHead, websiteJsonLd } from "@/lib/seo";

const HOME_DESCRIPTION =
  "Al's Drop Ship: a short tech catalog of Amazon UK affiliate picks. GaN chargers, ANC headphones, SSDs. Delivery is Amazon's. Demo checkout. Nothing billed.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(`Al's Drop Ship: Amazon UK tech picks`, HOME_DESCRIPTION, "/", {
      branded: true,
    }),
  component: Home,
});

function Home() {
  const featured = featuredProducts();
  const lead = featured[0];
  const restFeatured = featured.slice(1);
  const rest = catalog.filter((p) => !p.featured);

  return (
    <main>
      <JsonLd data={websiteJsonLd()} />

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="rise-in inline-flex h-8 items-center gap-2 rounded-full bg-clay px-3 text-xs font-medium tracking-widest text-paper uppercase">
              <span className="online-dot size-2 rounded-full bg-paper" />
              Online · programmed to deliver
            </p>
            <h1 className="rise-in-2 mt-5 font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl lg:text-7xl">
              Al's AI <span className="text-clay">Drop Ship</span>
            </h1>
            <p className="rise-in-3 mt-5 max-w-xl text-lg leading-relaxed text-stone">
              {APP_TAGLINE} Hail the drone for a short tech catalog. Every card
              is an Amazon UK affiliate pick. Delivery is Amazon's. Demo
              checkout bills nothing.
            </p>
            <div className="rise-in-3 mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/shop">
                  Open the cargo bay
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/ask-al">Hail Al</Link>
              </Button>
            </div>
          </div>
          <figure className="rise-in-3 lg:col-span-6">
            <div className="relative">
              <div className="drone-hover overflow-hidden rounded-2xl bg-cream p-2 shadow-[var(--shadow-border-hover)]">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src="/hero.jpg"
                    alt="Al, a compact charcoal delivery drone with mint visor lights, hovering over a hangar pad"
                    className="aspect-video w-full object-cover outline outline-1 -outline-offset-1 outline-ink/10 lg:aspect-[4/3]"
                  />
                  <ChristmasHeroDressing />
                </div>
              </div>
              <figcaption className="mt-3 text-sm text-stone">
                Callsign AL-1. Always online. Never a warehouse.
              </figcaption>
            </div>
          </figure>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <Telemetry />
        </div>
      </section>

      <CityTicker />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <p className="text-xs font-medium tracking-widest text-clay uppercase">Flight plan</p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
            How the drone delivers
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <Step
              n="01"
              title="Hail"
              body="Tell Al a job: quiet desk, travel kit, fastest ship. The drone only recommends cargo it actually flies."
            />
            <Step
              n="02"
              title="Pick"
              body="No hangar inventory. Every SKU is an Amazon UK affiliate pick with a snapshot price. Delivery is Amazon's."
            />
            <Step
              n="03"
              title="Affiliate"
              body="Tap the tagged Amazon UK listing. Those buttons are sponsored. Al may earn a cut. Live checkout may differ."
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src="/hangar.jpg"
          alt="Night hangar pad with mint runway lights and stacked cargo crates"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-paper/70" />
        <ChristmasHangarDressing />
        <div
          className={cn(
            "relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28",
            isChristmasThemeActive() && "xmas-hangar-copy",
          )}
        >
          <p className="text-xs font-medium tracking-widest text-clay uppercase">From the visor</p>
          <blockquote className="mt-4 max-w-2xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            “I was compiled to move cargo. I stayed online. The bay is short on
            purpose.”
          </blockquote>
          <p className="mt-4 text-stone">— Al, dropship drone</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-clay uppercase">Priority cargo</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              What Al flies first
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm font-medium text-clay hover:text-clay-dark sm:inline-flex"
          >
            Full bay
            <ArrowRight className="size-4" />
          </Link>
        </div>
        {lead ? (
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProductCard product={lead} size="lg" />
            </div>
            <div className="grid gap-5">
              {restFeatured.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <p className="text-xs font-medium tracking-widest text-clay uppercase">Also in the bay</p>
        <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
          Secondary payload
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <ChristmasGiftsLinks />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-clay uppercase">Flight log</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Field notes from the drone
            </h2>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1 text-sm font-medium text-clay hover:text-clay-dark"
          >
            All logs
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {guides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-widest text-clay uppercase">Briefing</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Questions Al already answered
              </h2>
              <dl className="mt-10 grid gap-8 sm:grid-cols-2">
                {FAQS.slice(0, 4).map((item) => (
                  <div key={item.q}>
                    <dt className="font-display text-xl font-medium tracking-tight">{item.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-stone">{item.a}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to="/faq"
                className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-clay hover:text-clay-dark"
              >
                Full briefing
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-paper p-6 shadow-[var(--shadow-border)]">
                <p className="text-xs font-medium tracking-widest text-clay uppercase">
                  Flight log
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-tight">
                  Occasional notes. No sold lists.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  Name optional. Email required. Affiliate site — Al does not run a CRM.
                </p>
                <div className="relative mt-5">
                  <NewsletterForm source="home" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article>
      <p className="inline-flex size-10 items-center justify-center rounded-full bg-clay font-display text-sm tabular-nums text-paper">
        {n}
      </p>
      <h3 className="mt-4 font-display text-2xl font-medium tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone">{body}</p>
    </article>
  );
}
