import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { Photo } from "../ui/Photo";
import { images } from "../../assets/images";
import { company, stats } from "../../data/company";

const highlights = [
  "Design input to delivery, in-house",
  "Renishaw tool probing on two VMCs",
  "WIP, stage and final inspection",
];

/** Opening section: what JTS makes, real photographs, key figures. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line bg-white">
      <div className="container-page grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <p className="kicker">Toolroom &amp; precision machining · Bengaluru, since {company.established}</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold">
            Mould bases, injection moulds, die-casting dies and precision machined parts
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg">{company.heroSummary}</p>
          <ul className="mt-6 space-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-ink">
                <CheckCircle2 size={18} aria-hidden className="shrink-0 text-brand" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ScrollLink href="#contact" className="btn btn-primary">
              Request a quote <ArrowRight size={18} aria-hidden />
            </ScrollLink>
            <ScrollLink href="#products" className="btn btn-secondary">
              View our products
            </ScrollLink>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Photo
            image={images.facilityBuilding}
            eager
            className="col-span-2"
            frameClassName="aspect-[502/320]"
            caption="Our works at Rajajinagar Industrial Town, Bengaluru"
          />
          <Photo image={images.mouldBase1} eager />
          <Photo image={images.dieCastingDie1} eager />
        </div>
      </div>

      {/* Key figures */}
      <div className="border-t border-line bg-mist">
        <dl className="container-page grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse py-6 pr-4">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="tnum text-2xl font-bold text-ink md:text-[28px]">
                {s.prefix && <span className="mr-1 text-base font-semibold text-muted">{s.prefix}</span>}
                {s.display}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
