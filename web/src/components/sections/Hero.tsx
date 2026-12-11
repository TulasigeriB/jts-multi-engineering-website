import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { Photo } from "../ui/Photo";
import { images } from "../../assets/images";
import { company, stats } from "../../data/company";
import { delay } from "../../lib/reveal";

const highlights = [
  "Design input to delivery, in-house",
  "Renishaw tool probing on two VMCs",
  "WIP, stage and final inspection",
];

/** Opening section: what JTS makes, real photographs, key figures. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line bg-white">
      {/* soft navy glow and fine grid behind the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(22,46,99,0.07),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgba(179,0,2,0.04),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(22,46,99,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(22,46,99,0.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-page relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
        <div className="animate-hero-in">
          <p className="kicker">Tool room &amp; precision machining · Bengaluru · Since {company.established}</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold">
            Mould base, injection mould and <span className="text-navy">die-casting die manufacturer</span> in Bengaluru
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg">{company.heroSummary} We also machine precision parts, jigs and fixtures on VMCs, CNC turning, jig boring and surface grinding.</p>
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

        <div className="grid grid-cols-2 gap-3 animate-hero-in [animation-delay:150ms]">
          <Photo
            image={images.facilityBuilding}
            eager
            className="col-span-2"
            frameClassName="aspect-[502/320] shadow-[var(--shadow-lift)]"
            sizes="(min-width: 1024px) 560px, 100vw"
            caption="Our works at Rajajinagar Industrial Town, Bengaluru"
          />
          <Photo image={images.mouldBase1} eager zoom sizes="(min-width: 1024px) 280px, 50vw" className="animate-float" />
          <Photo image={images.dieCastingDie1} eager zoom sizes="(min-width: 1024px) 280px, 50vw" className="animate-float [animation-delay:-3.5s]" />
        </div>
      </div>

      {/* Key figures */}
      <div className="relative border-t border-line bg-mist/80">
        <dl className="container-page grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={delay(i)} className="flex flex-col-reverse py-6 pr-4">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="tnum text-2xl font-bold text-navy md:text-[28px]">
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
