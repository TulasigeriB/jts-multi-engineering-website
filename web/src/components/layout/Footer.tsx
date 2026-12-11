import { ArrowUp } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { navLinks } from "./Navbar";
import { company, contact } from "../../data/company";

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-20 md:px-10">
        <p className="font-display text-[clamp(2.5rem,9vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-paper/90">
          Precision machining.
          <br />
          <span className="text-fog/60">Practical partnership.</span>
        </p>

        <div className="mt-16 grid gap-10 border-t border-paper/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display font-semibold">{company.name}</p>
            <p className="mt-2 text-sm text-fog">Mould bases · Injection moulds · Die-casting dies · Precision machining</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-fog">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <ScrollLink href={l.href} className="hover:text-accent">
                    {l.label}
                  </ScrollLink>
                </li>
              ))}
              <li>
                <ScrollLink href="#journey" className="hover:text-accent">
                  Journey
                </ScrollLink>
              </li>
              <li>
                <ScrollLink href="#leadership" className="hover:text-accent">
                  Leadership
                </ScrollLink>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-fog">Contact</p>
            <div className="mt-4 space-y-1 font-mono text-[13px]">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="block hover:text-accent">
                  {p.display}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="block break-all hover:text-accent">
                {contact.email}
              </a>
            </div>
          </div>
          <address className="not-italic">
            <p className="eyebrow text-fog">Works</p>
            <p className="mt-4 text-sm">
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
          </address>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-fog">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <span>{company.quality}</span>
          <ScrollLink href="#top" className="flex items-center gap-2 hover:text-paper">
            Back to top <ArrowUp size={14} aria-hidden />
          </ScrollLink>
        </div>
      </div>
    </footer>
  );
}
