import { CalendarClock, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { Photo, PhotoSlot } from "../ui/Photo";
import { images } from "../../assets/images";
import { company, journey, leadership, roadmap, strengths } from "../../data/company";
import { delay } from "../../lib/reveal";

/** Company, leadership, milestones and the 2027 expansion. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader id="about-title" kicker="About us" title={`A Bengaluru tool room since ${company.established}`} />
            {company.overview.map((p) => (
              <p key={p} data-reveal className="mt-4 text-lg">
                {p}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {strengths.map((s, i) => (
              <li key={s.title} data-reveal style={delay(i)} className="card card-hover p-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-tint">
                  <CheckCircle2 size={20} aria-hidden className="text-navy" />
                </span>
                <p className="mt-3 font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Leadership */}
        <div data-reveal className="card mt-14 grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-8 lg:grid-cols-[220px_1fr_1fr]">
          <div>
            <Photo image={images.ownerPortrait} frameClassName="aspect-[259/287]" />
            <p className="mt-3 font-bold text-ink">{leadership.name}</p>
            <p className="text-sm text-muted">{leadership.role}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Leadership</h3>
            <p className="mt-3">{leadership.intro}</p>
            <blockquote className="mt-5 border-l-4 border-navy pl-4 text-ink">
              <p>{leadership.statement}</p>
              <p className="mt-3 font-semibold">{leadership.promise}</p>
            </blockquote>
          </div>
          <div className="grid gap-5 md:col-span-2 lg:col-span-1">
            {leadership.groups.map((g) => (
              <div key={g.title}>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted">{g.title}</p>
                <ul className="mt-2 space-y-1 text-sm text-ink">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <h3 className="mt-14 text-xl font-bold">Milestones</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {journey.map((m, i) => (
            <li key={m.year} data-reveal style={delay(i)} className={`rounded-xl border p-4 ${m.planned ? "border-dashed border-brand/40 bg-brand-tint" : "card card-hover"}`}>
              <p className="tnum text-2xl font-bold text-navy">{m.year}</p>
              <p className="mt-1 font-semibold text-ink">
                {m.title}
                {m.planned && <span className="ml-2 text-xs font-medium text-brand-dark">Planned</span>}
              </p>
              <p className="mt-1 text-sm">{m.text}</p>
            </li>
          ))}
        </ol>

        {/* Expansion */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr_0.9fr]">
          {roadmap.map((r, i) => (
            <div key={r.title} data-reveal style={delay(i)} className="card card-hover p-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand">
                <CalendarClock size={16} aria-hidden /> Expansion 2027
              </p>
              <h3 className="mt-2 text-lg font-bold">{r.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {r.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <PhotoSlot label="Team photo on the shop floor" frameClassName="h-full min-h-[200px]" />
        </div>
      </div>
    </section>
  );
}
