import { Link } from "@tanstack/react-router";

const GIFTS = [
  {
    slug: "christmas-tech-gifts-under-50-uk",
    title: "Christmas tech gifts under £50",
    blurb: "Site products re-checked on Amazon UK under £50.",
  },
  {
    slug: "flying-christmas-tech-gifts-uk",
    title: "Flying from the UK at Christmas with tech gifts",
    blurb: "Wrapping, security, and lithium batteries from the CAA and gov.uk.",
  },
] as const;

export function ChristmasGiftsLinks({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const headingClass = "mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl";
  const heading =
    headingLevel === "h3" ? (
      <h3 className={headingClass}>Tech gifts, packed and priced</h3>
    ) : (
      <h2 className={headingClass}>Tech gifts, packed and priced</h2>
    );
  return (
    <section>
      <p className="text-xs font-medium tracking-widest text-clay uppercase">Christmas gifts</p>
      {heading}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {GIFTS.map((gift) => (
          <li key={gift.slug}>
            <Link
              to="/guides/$slug"
              params={{ slug: gift.slug }}
              className="flex h-full flex-col rounded-2xl bg-cream p-5 shadow-[var(--shadow-border)] transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-border-hover)]"
            >
              <span className="font-display text-xl font-medium tracking-tight text-ink">
                {gift.title}
              </span>
              <span className="mt-2 text-sm leading-relaxed text-stone">{gift.blurb}</span>
              <span className="mt-4 text-sm font-medium text-clay">Read the log</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
