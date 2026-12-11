import { ShieldCheck } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { PhotoSlot } from "../ui/Photo";
import { mouldRoute, processCommitment, processSteps, qualityControl } from "../../data/company";

/** How a job runs, and how it is inspected. */
export function Quality() {
  return (
    <section id="quality" aria-labelledby="quality-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          id="quality-title"
          kicker="Process & quality"
          title="From drawing review to inspected delivery"
          intro={processCommitment}
        />

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li key={s.title} className="rounded-[4px] border border-line bg-white p-5">
              <span className="tnum grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
              <p className="mt-4 font-semibold text-ink">{s.title}</p>
              <p className="mt-1 text-sm">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          Injection moulds follow: <span className="font-medium text-ink">{mouldRoute.join(" → ")}</span>
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-xl font-bold">Quality control</h3>
            <p className="mt-3">
              A {qualityControl.teamSize}-member quality team inspects every job at three stages, with inspection reports sent with each delivery.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {qualityControl.stages.map((s) => (
                <li key={s} className="rounded-[3px] border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink">
                  {s} inspection
                </li>
              ))}
            </ul>
            <p className="mt-6 flex gap-3 rounded-[4px] border border-line bg-white p-4 text-sm text-ink">
              <ShieldCheck size={20} aria-hidden className="shrink-0 text-brand" />
              {qualityControl.certification}
            </p>
            <PhotoSlot label="Inspection area with surface plate and height gauge" className="mt-6" frameClassName="aspect-[16/9]" />
          </div>

          <div className="overflow-hidden rounded-[4px] border border-line bg-white">
            <table className="w-full text-left text-sm">
              <caption className="border-b border-line px-5 py-4 text-left text-base font-bold text-ink">Measuring instruments</caption>
              <thead className="bg-mist text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Instrument</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {qualityControl.instruments.map((ins) => (
                  <tr key={ins.name}>
                    <th scope="row" className="px-5 py-3 font-medium text-ink">
                      {ins.name}
                    </th>
                    <td className="tnum px-5 py-3">{ins.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
