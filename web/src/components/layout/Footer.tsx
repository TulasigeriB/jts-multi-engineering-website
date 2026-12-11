import { Mail, MapPin, Phone } from "lucide-react";
import { ScrollLink } from "../ui/ScrollLink";
import { Logo, navLinks } from "./Navbar";
import { company, contact } from "../../data/company";
import { products } from "../../data/capabilities";

export function Footer() {
  return (
    <footer className="bg-navy text-[15px] text-white/75">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-[36ch] text-sm">
            Mould bases, plastic injection moulds, die-casting dies and precision machined parts, made at {company.location}.
          </p>
          <p className="mt-4 text-sm text-white/60">{company.quality}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Company</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <ScrollLink href={l.href} className="hover:text-white">
                  {l.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Products</p>
          <ul className="mt-4 space-y-2">
            {products.map((p) => (
              <li key={p.id}>
                <ScrollLink href={`#product-${p.id}`} className="hover:text-white">
                  {p.title}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Contact</p>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3">
              <MapPin size={18} aria-hidden className="mt-0.5 shrink-0 text-[#fb923c]" />
              <address className="not-italic">
                {contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 hover:text-white">
                  <Phone size={18} aria-hidden className="text-[#fb923c]" />
                  <span className="tnum">{p.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all hover:text-white">
                <Mail size={18} aria-hidden className="shrink-0 text-[#fb923c]" />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap justify-between gap-2 py-5 text-sm text-white/55">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>3D models are illustrative. Machine images marked “Manufacturer image” are catalogue pictures of the installed models.</p>
        </div>
      </div>
    </footer>
  );
}
