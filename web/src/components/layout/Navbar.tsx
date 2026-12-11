import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { useScroll } from "./SmoothScroll";
import { EASE, MQ, ScrollTrigger, gsap } from "../../lib/animations";
import { company, contact } from "../../data/company";

export const navLinks = [
  { href: "#company", label: "Company" },
  { href: "#infrastructure", label: "Infrastructure" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#quality", label: "Quality" },
  { href: "#industries", label: "Industries" },
  { href: "#gallery", label: "Gallery" },
] as const;

export function Navbar() {
  const bar = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { lock, unlock } = useScroll();

  // Solid background after the hero edge; hide while scrolling down, return on scroll up.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setSolid(y > 40);
        if (!window.matchMedia(MQ.motion).matches) return;
        const hide = self.direction === 1 && y > window.innerHeight * 0.6;
        gsap.to(el, { yPercent: hide ? -100 : 0, duration: 0.6, ease: EASE.out, overwrite: true });
      },
    });
    return () => st.kill();
  }, []);

  // Mobile menu: lock scroll, stagger links in, Esc closes, focus returns to the toggle.
  useEffect(() => {
    if (!open) return;
    lock();
    const p = panel.current;
    if (p && window.matchMedia(MQ.motion).matches) {
      gsap.fromTo(p, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: EASE.inOut });
      // opacity, not autoAlpha: hidden links could not take focus.
      gsap.from(p.querySelectorAll("[data-menu-item]"), { yPercent: 100, opacity: 0, duration: 1, ease: EASE.out, stagger: 0.06, delay: 0.25 });
    }
    p?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const btn = toggle.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
      btn?.focus();
    };
  }, [open, lock, unlock]);

  // Close the mobile menu when the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          solid || open ? "border-b border-paper/10 bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex h-[72px] max-w-[1600px] items-center gap-6 px-5 md:px-10">
          <ScrollLink href="#top" className="mr-auto flex items-center gap-3" onNavigate={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center border border-accent font-display text-[11px] font-bold tracking-wider">JTS</span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight">JTS Multi Engineering</span>
              <span className="eyebrow block !text-[9px] text-fog">Solutions · Est. {company.established}</span>
            </span>
          </ScrollLink>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <ScrollLink href={l.href} className="group relative px-3 py-2 text-sm text-paper/80 transition-colors hover:text-paper">
                  {l.label}
                  <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-(--ease-expo) group-hover:scale-x-100" />
                </ScrollLink>
              </li>
            ))}
          </ul>

          <ScrollLink
            href="#contact"
            className="group hidden h-11 items-center gap-2 bg-accent px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper lg:flex"
          >
            Contact Us <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </ScrollLink>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 items-center gap-2 px-1 font-mono text-xs uppercase tracking-[0.2em] lg:hidden"
          >
            {open ? "Close" : "Menu"}
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </nav>
      </header>

      {open && (
        <div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-24 md:px-10 lg:hidden"
        >
          <ul className="border-t border-paper/10">
            {[...navLinks, { href: "#contact", label: "Contact" } as const].map((l, i) => (
              <li key={l.href} className="overflow-hidden border-b border-paper/10">
                <ScrollLink
                  data-menu-item
                  href={l.href}
                  onNavigate={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-[clamp(1.75rem,8vw,3rem)] font-semibold tracking-tight"
                >
                  <span className="eyebrow tnum text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
          <div data-menu-item className="mt-auto pt-10 font-mono text-sm text-fog">
            {contact.phones.map((p) => (
              <a key={p.href} href={p.href} className="block py-1 hover:text-paper">
                {p.display}
              </a>
            ))}
            <a href={`mailto:${contact.email}`} className="block break-all py-1 hover:text-paper">
              {contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
