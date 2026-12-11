import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Copy, Loader2, Mail, MapPin, Paperclip, Phone } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { delay } from "../../lib/reveal";
import { contact } from "../../data/company";
import { FORM_ENDPOINT, REQUIREMENT_EVENT } from "../../data/site";

/**
 * Enquiries are posted to FormSubmit (formsubmit.co), which emails them to contact@jtsprecitech.com.
 * If that fails, the visitor can open a pre-filled email draft or copy the enquiry instead.
 */

const requirements = [
  "Mould base",
  "Plastic injection mould",
  "Die-casting die",
  "Precision machined parts",
  "Tooling, jigs & fixtures",
  "Rapid development trial",
  "Small sub-assembly",
  "Other",
];

type FieldName = "name" | "company" | "email" | "phone" | "requirement" | "material" | "tolerances" | "lot" | "delivery" | "notes";
type Values = Record<FieldName, string>;
type Status = "idle" | "invalid" | "sending" | "sent" | "failed";

const empty: Values = { name: "", company: "", email: "", phone: "", requirement: requirements[0], material: "", tolerances: "", lot: "", delivery: "", notes: "" };

function validate(v: Values) {
  const e: Partial<Record<FieldName, string>> = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.company.trim()) e.company = "Enter your company.";
  if (!v.email.trim()) e.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter an email like name@company.com.";
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(v.phone.trim())) e.phone = "Use digits, spaces or a leading +.";
  if (v.lot.trim() && (!/^\d+$/.test(v.lot.trim()) || Number(v.lot) < 1)) e.lot = "Use a whole number, 1 or more.";
  if (v.notes.length > 4000) e.notes = "Keep notes under 4,000 characters.";
  return e;
}

const labels: Record<FieldName, string> = {
  name: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  requirement: "Requirement",
  material: "Material / heat-treat",
  tolerances: "Critical GD&T tolerances",
  lot: "Target lot size",
  delivery: "Target delivery",
  notes: "Drawing revision & notes",
};

function buildBody(v: Values) {
  return (Object.keys(labels) as FieldName[]).map((k) => `${labels[k]}: ${v[k].trim() || "-"}`).join("\r\n");
}

function Field({
  name,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 flex justify-between text-sm font-semibold text-ink">
        <span>
          {label}
          {required && <span className="text-brand"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-[#b91c1c]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full min-h-12 rounded-md border border-line-strong bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] hover:border-ink/40 focus:border-navy focus:shadow-[0_0_0_3px_rgba(22,46,99,0.12)] aria-[invalid=true]:border-[#b91c1c] aria-[invalid=true]:bg-[#fef2f2]";

export function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const honey = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // A product card's "Request a quote" link preselects that product.
  useEffect(() => {
    const onPick = (e: Event) => {
      const r = (e as CustomEvent<string>).detail;
      if (requirements.includes(r)) setValues((v) => ({ ...v, requirement: r }));
    };
    window.addEventListener(REQUIREMENT_EVENT, onPick);
    return () => window.removeEventListener(REQUIREMENT_EVENT, onPick);
  }, []);

  const set = (name: FieldName) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
    if (status === "sent" || status === "failed") setStatus("idle");
  };

  const props = (name: FieldName) => ({
    id: name,
    name,
    value: values[name],
    onChange: set(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: inputCls,
  });

  const subject = `Website enquiry: ${values.requirement} – ${values.company.trim() || values.name.trim()}`;
  const body = buildBody(values);
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const errs = validate(values);
    setErrors(errs);
    const firstBad = (Object.keys(errs) as FieldName[])[0];
    if (firstBad) {
      setStatus("invalid");
      document.getElementById(firstBad)?.focus();
      return;
    }
    setStatus("sending");
    setCopied(false);
    const payload: Record<string, string> = { _subject: subject, _template: "table", _replyto: values.email.trim(), _honey: honey.current?.value ?? "" };
    (Object.keys(labels) as FieldName[]).forEach((k) => (payload[labels[k]] = values[k].trim() || "-"));
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      setStatus(res.ok && String(data.success) === "true" ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${contact.email}\r\nSubject: ${subject}\r\n\r\n${body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setStatus("idle");
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-mist py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          id="contact-title"
          kicker="Request a quote"
          title="Send us your drawing or requirement"
          intro="Tell us what you need and we will reply with feasibility feedback and a quote. Share 2D/3D drawings by email after you send the form."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <form data-reveal noValidate onSubmit={submit} className="card p-6 md:p-8" aria-describedby="form-note">
            {/* Spam trap: hidden from people, filled in by bots */}
            <input ref={honey} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label="Your name" required error={errors.name}>
                <input {...props("name")} autoComplete="name" />
              </Field>
              <Field name="company" label="Company" required error={errors.company}>
                <input {...props("company")} autoComplete="organization" />
              </Field>
              <Field name="email" label="Work email" required error={errors.email}>
                <input {...props("email")} type="email" autoComplete="email" inputMode="email" />
              </Field>
              <Field name="phone" label="Phone" hint="Optional" error={errors.phone}>
                <input {...props("phone")} type="tel" autoComplete="tel" placeholder="+91" />
              </Field>
              <Field name="requirement" label="Requirement" className="sm:col-span-2">
                <select {...props("requirement")} className={`${inputCls} appearance-none bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[length:6px_6px] bg-[position:calc(100%-22px)_center,calc(100%-16px)_center] bg-no-repeat`}>
                  {requirements.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <Field name="material" label="Material & heat-treat" hint="Optional" error={errors.material}>
                <input {...props("material")} placeholder="e.g. H13, hardened" />
              </Field>
              <Field name="tolerances" label="Critical GD&T tolerances" hint="Optional">
                <input {...props("tolerances")} placeholder="e.g. bore position, flatness" />
              </Field>
              <Field name="lot" label="Target lot size" hint="Optional" error={errors.lot}>
                <input {...props("lot")} inputMode="numeric" placeholder="e.g. 50" />
              </Field>
              <Field name="delivery" label="Target delivery" hint="Optional" error={errors.delivery}>
                <input {...props("delivery")} placeholder="e.g. 6 weeks" />
              </Field>
              <Field name="notes" label="Drawing revision & notes" className="sm:col-span-2" error={errors.notes}>
                <textarea {...props("notes")} rows={4} placeholder="Part description, revision, surface finish, trials needed" />
              </Field>
            </div>

            <p className="mt-5 flex gap-2 rounded-md bg-navy-tint px-4 py-3 text-sm text-ink">
              <Paperclip size={16} aria-hidden className="mt-0.5 shrink-0 text-navy" />
              <span>
                Drawings (STEP, IGES, DXF, DWG, PDF): email them to{" "}
                <a className="font-semibold text-navy underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>{" "}
                with your company name in the subject.
              </span>
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-70">
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} aria-hidden className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send enquiry <ArrowRight size={18} aria-hidden />
                  </>
                )}
              </button>
              <p id="form-note" className="text-sm text-muted">
                Goes straight to our team at {contact.email}. We use your details only to reply.
              </p>
            </div>

            <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="mt-5 focus:outline-none">
              {status === "invalid" && errorCount > 0 && (
                <p className="rounded-md border border-[#fca5a5] bg-[#fef2f2] px-4 py-3 text-sm text-[#7f1d1d]">
                  {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`} Check the highlighted fields above.
                </p>
              )}
              {status === "sent" && (
                <div className="rounded-md border border-[#86efac] bg-[#f0fdf4] p-5">
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    <Check size={18} aria-hidden className="text-[#15803d]" /> Thank you. Your enquiry has been sent.
                  </p>
                  <p className="mt-2 text-sm">We usually reply within one working day. To share drawings, email them to {contact.email}.</p>
                  <button type="button" onClick={reset} className="btn mt-3 px-0 text-navy hover:underline">
                    Send another enquiry
                  </button>
                </div>
              )}
              {status === "failed" && (
                <div className="rounded-md border border-[#fcd34d] bg-[#fffbeb] p-5">
                  <p className="font-semibold text-ink">Your enquiry could not be sent from the page.</p>
                  <p className="mt-2 text-sm">Nothing is lost: send it by email instead, or copy it and paste it into a message to {contact.email}.</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={mailto} className="btn btn-primary">
                      <Mail size={16} aria-hidden /> Open email draft
                    </a>
                    <button type="button" onClick={copy} className="btn btn-secondary">
                      {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} {copied ? "Copied" : "Copy enquiry text"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>

          <aside data-reveal style={delay(1)} className="space-y-4" aria-label="Contact details">
            <div className="card p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">Direct contact</p>
              <p className="mt-2 text-lg font-bold text-ink">{contact.person}</p>
              <p className="text-sm text-muted">{contact.role}</p>
              <ul className="mt-5 space-y-3">
                {contact.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="flex items-center gap-3 text-ink hover:text-brand">
                      <Phone size={18} aria-hidden className="text-brand" />
                      <span className="tnum font-medium">{p.display}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-ink hover:text-brand">
                    <Mail size={18} aria-hidden className="shrink-0 text-brand" />
                    <span className="break-all font-medium">{contact.email}</span>
                  </a>
                </li>
              </ul>
            </div>
            <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="card card-hover block p-6">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
                <MapPin size={16} aria-hidden className="text-brand" /> Works address
              </p>
              <address className="mt-2 not-italic text-ink">
                {contact.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <span className="mt-3 inline-block text-sm font-semibold text-brand">Open in Google Maps (new tab)</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
