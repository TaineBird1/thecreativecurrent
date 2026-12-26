import bitezaImage from "../assets/work/biteza.webp";
import cerviniaImage from "../assets/work/cervinia-travel-services.webp";
import champagneImage from "../assets/work/champagne-holidays.webp";
import { trackSiteEvent } from "../lib/siteEvents";

const projects = [
  {
    name: "Champagne Holidays",
    href: "https://champagneholidays.com/",
    description:
      "South African ski travel agency: “Europe’s Best Ski Resorts. Booked by South Africa’s Ski Experts.”",
    image: champagneImage,
  },
  {
    name: "Cervinia Travel Services",
    href: "https://www.cerviniatravelservices.com/",
    description: "Italian ski travel and transfers platform.",
    image: cerviniaImage,
  },
  {
    name: "BiteZA",
    href: "https://getbiteza.co.za/",
    description: "South African grocery price comparison, meal planning and budgeting platform.",
    image: bitezaImage,
  },
];

export function LiveProofCards() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 px-6 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="work-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Live work you can click through
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {projects.map(({ name, href, description, image }, index) => (
            <li key={name} className={index === 0 ? "md:col-span-2" : ""}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                onClick={() => trackSiteEvent("live_work_click", { project: name })}
                className={`group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary ${
                  index === 0 ? "md:grid md:grid-cols-[2fr_1fr] md:items-end md:gap-8" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`${name} homepage`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full rounded-xl border border-white/15 transition-colors group-hover:border-primary"
                />
                <div className="mt-5">
                  <h3 className="text-2xl font-semibold">{name}</h3>
                  <p className="mt-2 max-w-prose text-muted-foreground">{description}</p>
                  <p className="mt-3 font-semibold text-primary underline-offset-4 group-hover:underline">
                    Visit {new URL(href).hostname.replace("www.", "")}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
