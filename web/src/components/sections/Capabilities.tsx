import { SectionHeading } from "../ui/SectionHeading";
import { RevealImage } from "../ui/RevealImage";
import { useGsap } from "../../hooks/useGsap";
import { MQ, revealOnScroll } from "../../lib/animations";
import { products, rfqInputs, supportAreas, type Product } from "../../data/capabilities";

function ProductRow({ product, flip }: { product: Product; flip: boolean }) {
  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-fade]"), root);
    });
  });

  const [first, second] = product.images;

  return (
    <article ref={ref} aria-labelledby={`${product.id}-title`} className="grid gap-10 border-t border-ink/15 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
        <div data-fade className="flex items-baseline justify-between gap-4">
          <span className="eyebrow tnum text-accent-deep">Product {product.index}</span>
        </div>
        <h3 id={`${product.id}-title`} data-fade className="mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.02]">
          {product.title}
        </h3>
        <p data-fade className="mt-6 flex items-baseline gap-3">
          <span className="tnum font-display text-[clamp(2.5rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-accent-deep">
            {product.capacity.value}
          </span>
          <span className="text-sm text-slate">{product.capacity.unit}</span>
        </p>
        <p data-fade className="mt-6 max-w-[52ch] text-lg text-ink/80">
          {product.summary}
        </p>
        <dl data-fade className="mt-8 border-t border-ink/15">
          {product.details.map((d) => (
            <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/15 py-3 text-sm">
              <dt className="eyebrow pt-0.5 text-slate">{d.label}</dt>
              <dd className="text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
        {product.upcoming && (
          <p data-fade className="mt-6 inline-flex items-center gap-3 border border-ink/20 px-3 py-2 text-sm">
            <span className="eyebrow text-accent-deep">Coming soon</span>
            {product.upcoming}
          </p>
        )}
      </div>

      <div className={`grid content-start gap-4 sm:grid-cols-2 lg:col-span-6 ${flip ? "lg:order-1 lg:col-span-6" : "lg:col-start-7"}`}>
        {first && (
          <RevealImage image={first} className={second ? (second.width > 600 ? "sm:col-span-2 max-w-[560px]" : "") : "sm:col-span-2 max-w-[520px]"} parallax />
        )}
        {second && <RevealImage image={second} className={second.width > 600 ? "sm:col-span-2" : "sm:mt-16"} parallax />}
      </div>
    </article>
  );
}

export function Capabilities() {
  const ref = useGsap<HTMLDivElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-area]"), root, { stagger: 0.1 });
    });
  });

  return (
    <section id="capabilities" aria-labelledby="cap-title" className="bg-paper py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          tone="light"
          id="cap-title"
          index="03"
          eyebrow="Manufacturing capabilities"
          title="Four product lines, each with a stated monthly capacity."
          intro="Milled on VMCs, turned, jig-bored and ground to drawing, then fitted, trialled and inspected in-house."
        />

        {products.map((p, i) => (
          <ProductRow key={p.id} product={p} flip={i % 2 === 1} />
        ))}

        <div ref={ref} className="border-t border-ink/15 pt-16 md:pt-24">
          <h3 className="eyebrow text-slate">What we can support</h3>
          <ol className="mt-8 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {supportAreas.map((a, i) => (
              <li data-area key={a.title} className="bg-paper p-6 md:p-8">
                <span className="eyebrow tnum text-accent-deep">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-8 text-xl font-semibold leading-tight">{a.title}</h4>
                <p className="mt-3 text-sm text-slate">{a.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-4 border border-ink/15 p-6 md:flex-row md:items-center md:gap-8">
            <p className="eyebrow shrink-0 text-accent-deep">Typical RFQ inputs</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {rfqInputs.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 bg-ink" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
