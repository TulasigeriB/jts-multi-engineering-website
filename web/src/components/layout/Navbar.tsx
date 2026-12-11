import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { company, contact } from "../../data/company";

export const navLinks = [
  { href: "#products", label: "Products" },
  { href: "#about", label: "About us" },
  { href: "#infrastructure", label: "Infrastructure" },
  { href: "#quality", label: "Quality" },
  { href: "#industries", label: "Industries" },
  { href: "#contact", label: "Contact" },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-brand text-[13px] font-extrabold tracking-wide text-white">JTS</span>
      <span className="leading-tight">
        <span className={`block text-[15px] font-bold ${light ? "text-white" : "text-ink"}`}>JTS Multi Engineering</span>
        <span className={`block text-xs ${light ? "text-white/60" : "text-muted"}`}>Solutions · Est. {company.established}</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Mobile menu: Esc closes and returns focus to the toggle; closes when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden border-b border-line bg-mist text-[13px] text-body md:block">
        <div className="container-page flex h-10 items-center gap-6">
          <span className="mr-auto flex items-center gap-2">
            <MapPin size={14} aria-hidden className="text-brand" />
            {company.location}
          </span>
          <a href={contact.phones[0].href} className="flex items-center gap-2 hover:text-brand">
            <Phone size={14} aria-hidden className="text-brand" />
            {contact.phones[0].display}
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-brand">
            <Mail size={14} aria-hidden className="text-brand" />
            {contact.email}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <nav aria-label="Primary" className="container-page flex h-[72px] items-center gap-6">
          <ScrollLink href="#top" className="mr-auto" onNavigate={() => setOpen(false)} aria-label="JTS Multi Engineering Solutions, back to top">
            <Logo />
          </ScrollLink>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.slice(0, -1).map((l) => (
              <li key={l.href}>
                <ScrollLink href={l.href} className="rounded-[3px] px-3 py-2 text-[15px] font-medium text-ink hover:bg-mist hover:text-brand">
                  {l.label}
                </ScrollLink>
              </li>
            ))}
          </ul>

          <ScrollLink href="#contact" className="btn btn-primary hidden lg:inline-flex">
            Request a quote
          </ScrollLink>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-[3px] border border-line text-ink lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
            <ul className="container-page py-2">
              {navLinks.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <ScrollLink href={l.href} onNavigate={() => setOpen(false)} className="block py-3.5 text-base font-medium text-ink">
                    {l.label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
            <div className="container-page space-y-1 pb-5 text-sm">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-2 py-1 text-body">
                  <Phone size={14} aria-hidden className="text-brand" /> {p.display}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 break-all py-1 text-body">
                <Mail size={14} aria-hidden className="text-brand" /> {contact.email}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
