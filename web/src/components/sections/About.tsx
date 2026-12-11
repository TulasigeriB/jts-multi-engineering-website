import { CalendarClock, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { Photo, PhotoSlot } from "../ui/Photo";
import { images } from "../../assets/images";
import { company, journey, leadership, roadmap, strengths } from "../../data/company";

/** Company, leadership, milestones and the 2027 expansion. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader id="about-title" kicker="About us" title={`A Bengaluru toolroom since ${company.established}`} />
            {company.overview.map((p) => (
              <p key={p} className="mt-4 text-lg">
                {p}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {strengths.map((s) => (
              <li key={s.title} className="rounded-[4px] border border-line bg-white p-5">
                <CheckCircle2 size={20} aria-hidden className="text-brand" />
                <p className="mt-3 font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Leadership */}
        <div className="mt-14 grid gap-8 rounded-[4px] border border-line bg-white p-6 md:grid-cols-[220px_1fr] md:p-8 lg:grid-cols-[220px_1fr_1fr]">
          <div>
            <Photo image={images.ownerPortrait} frameClassName="aspect-[259/287]" />
            <p className="mt-3 font-bold text-ink">{leadership.name}</p>
            <p className="text-sm text-muted">{leadership.role}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Leadership</h3>
            <p className="mt-3">{leadership.intro}</p>
            <blockquote className="mt-5 border-l-4 border-brand pl-4 text-ink">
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
          {journey.map((m) => (
            <li key={m.year} className={`rounded-[4px] border p-4 ${m.planned ? "border-dashed border-brand/50 bg-brand-tint" : "border-line bg-white"}`}>
              <p className="tnum text-2xl font-bold text-brand">{m.year}</p>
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
          {roadmap.map((r) => (
            <div key={r.title} className="rounded-[4px] border border-line bg-white p-6">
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
