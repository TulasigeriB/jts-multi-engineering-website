import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Copy, FileUp, Mail, MapPin, Phone, X } from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";
import { useGsap } from "../../hooks/useGsap";
import { MQ, revealOnScroll } from "../../lib/animations";
import { contact } from "../../data/company";

/**
 * There is no backend. The form validates, then opens a pre-filled email draft to JTS.
 * Visitors attach CAD files to that draft themselves; the page says so plainly.
 */

const ACCEPT = /\.(step|stp|iges|igs|dxf|dwg|pdf)$/i;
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
type Status = "idle" | "invalid" | "drafted";

const empty: Values = { name: "", company: "", email: "", phone: "", requirement: requirements[0], material: "", tolerances: "", lot: "", delivery: "", notes: "" };

function validate(v: Values) {
  const e: Partial<Record<FieldName, string>> = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.company.trim()) e.company = "Enter your company.";
  if (!v.email.trim()) e.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email like name@company.com.";
  if (v.phone.trim() && !/^[+\d][\d\s-]{6,}$/.test(v.phone.trim())) e.phone = "Use digits, spaces or a leading +.";
  if (!v.material.trim()) e.material = "Enter the material and heat-treat spec.";
  if (!v.lot.trim()) e.lot = "Enter a target lot size.";
  else if (!/^\d+$/.test(v.lot.trim()) || Number(v.lot) < 1) e.lot = "Use a whole number, 1 or more.";
  if (!v.delivery.trim()) e.delivery = "Enter a target delivery or lead time.";
  return e;
}

function buildBody(v: Values, files: File[]) {
  return [
    `Name: ${v.name}`,
    `Company: ${v.company}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || "-"}`,
    `Requirement: ${v.requirement}`,
    `Material / heat-treat: ${v.material}`,
    `Critical GD&T tolerances: ${v.tolerances || "-"}`,
    `Target lot size: ${v.lot}`,
    `Target delivery: ${v.delivery}`,
    `Notes: ${v.notes || "-"}`,
    "",
    `Drawings to attach: ${files.length ? files.map((f) => f.name).join(", ") : "none selected"}`,
  ].join("\r\n");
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
      <label htmlFor={name} className="mb-2 flex justify-between text-sm font-medium">
        <span>
          {label}
          {required && <span className="text-accent"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-fog">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "w-full min-h-12 border border-paper/20 bg-transparent px-4 py-3 text-base text-paper placeholder:text-paper/35 transition-colors hover:border-paper/40 focus:border-accent aria-[invalid=true]:border-accent";

export function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [dragging, setDragging] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  // A file dropped just outside the drop zone would otherwise open in the tab and lose the form.
  useEffect(() => {
    const block = (e: globalThis.DragEvent) => e.preventDefault();
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);

  const ref = useGsap<HTMLElement>((mm, root) => {
    mm.add(MQ.motion, () => {
      revealOnScroll(root.querySelectorAll("[data-fade]"), root.querySelector("[data-grid]")!, { stagger: 0.06 });
    });
  });

  const set = (name: FieldName) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
    if (status === "drafted") setStatus("idle");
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

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const bad: string[] = [];
    const next = [...files];
    Array.from(list).forEach((f) => {
      if (!ACCEPT.test(f.name)) bad.push(f.name);
      else if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    });
    setFiles(next);
    setRejected(bad);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const subject = `RFQ: ${values.requirement} – ${values.company}`;
  const body = buildBody(values, files);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstBad = (Object.keys(errs) as FieldName[])[0];
    if (firstBad) {
      setStatus("invalid");
      document.getElementById(firstBad)?.focus();
      return;
    }
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("drafted");
    setCopied(false);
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
    setFiles([]);
    setErrors({});
    setRejected([]);
    setStatus("idle");
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="grain relative bg-graphite py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="eyebrow flex items-center gap-4 text-accent">
          10 <span className="text-fog">Manufacturing enquiry</span>
          <span className="h-px flex-1 bg-paper/15" />
        </p>
        <AnimatedText as="h2" id="contact-title" className="mt-8 max-w-[18ch] text-[clamp(2.5rem,6.4vw,6rem)] font-semibold leading-[0.98]">
          Let’s start with a development requirement.
        </AnimatedText>
        <p className="mt-6 max-w-[56ch] text-lg text-fog">
          Share your 2D/3D drawings or tooling requirement for a feasibility review and a quote. We give clear feasibility feedback before we quote.
        </p>

        <div data-grid className="mt-16 grid gap-16 lg:grid-cols-12">
          <form noValidate onSubmit={submit} className="lg:col-span-7" aria-describedby="form-note">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="name" label="Your name" required error={errors.name}>
                <input {...props("name")} autoComplete="name" />
              </Field>
              <Field name="company" label="Company" required error={errors.company}>
                <input {...props("company")} autoComplete="organization" />
              </Field>
              <Field name="email" label="Work email" required error={errors.email}>
                <input {...props("email")} type="email" autoComplete="email" inputMode="email" />
              </Field>
              <Field name="phone" label="Phone" error={errors.phone}>
                <input {...props("phone")} type="tel" autoComplete="tel" />
              </Field>
              <Field name="requirement" label="Requirement" className="sm:col-span-2">
                <select {...props("requirement")} className={`${inputCls} appearance-none bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[length:6px_6px] bg-[position:calc(100%-22px)_center,calc(100%-16px)_center] bg-no-repeat`}>
                  {requirements.map((r) => (
                    <option key={r} className="bg-graphite">
                      {r}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="sm:col-span-2">
                <p id="files-label" className="mb-2 text-sm font-medium">
                  2D/3D drawings <span className="font-normal text-fog">(STEP, IGES, DXF, DWG, PDF)</span>
                </p>
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={`flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed px-4 py-6 text-center transition-colors focus-within:border-accent ${
                    dragging ? "border-accent bg-accent/10" : "border-paper/30 hover:border-paper/60"
                  }`}
                >
                  <FileUp size={22} aria-hidden className="text-accent" />
                  <span className="text-sm">Drop files here or browse</span>
                  <span className="text-xs text-fog">Files stay on your device. You attach them to the email draft.</span>
                  <input
                    type="file"
                    multiple
                    accept=".step,.stp,.iges,.igs,.dxf,.dwg,.pdf"
                    aria-labelledby="files-label"
                    className="sr-only"
                    onChange={(e) => {
                      addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
                {rejected.length > 0 && <p className="mt-2 text-sm text-accent">Not added, unsupported format: {rejected.join(", ")}</p>}
                {files.length > 0 && (
                  <ul className="mt-2 divide-y divide-paper/10 border border-paper/10" aria-label="Selected drawings">
                    {files.map((f) => (
                      <li key={f.name + f.size} className="flex items-center justify-between gap-3 px-4 py-2 font-mono text-xs">
                        <span className="break-all">
                          {f.name} · {f.size < 1048576 ? `${Math.ceil(f.size / 1024)} KB` : `${(f.size / 1048576).toFixed(1)} MB`}
                        </span>
                        <button type="button" onClick={() => setFiles(files.filter((x) => x !== f))} className="grid h-8 w-8 shrink-0 place-items-center hover:text-accent" aria-label={`Remove ${f.name}`}>
                          <X size={14} aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Field name="material" label="Material & heat-treat" required error={errors.material}>
                <input {...props("material")} placeholder="e.g. H13, hardened" />
              </Field>
              <Field name="tolerances" label="Critical GD&T tolerances" hint="Optional">
                <input {...props("tolerances")} placeholder="e.g. bore position, flatness" />
              </Field>
              <Field name="lot" label="Target lot size" required error={errors.lot}>
                <input {...props("lot")} inputMode="numeric" placeholder="e.g. 50" />
              </Field>
              <Field name="delivery" label="Target delivery" required error={errors.delivery}>
                <input {...props("delivery")} placeholder="e.g. 6 weeks" />
              </Field>
              <Field name="notes" label="Drawing revision & notes" className="sm:col-span-2">
                <textarea {...props("notes")} rows={4} placeholder="Revision, surface finish, trials needed, anything else" />
              </Field>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" className="group inline-flex h-14 items-center justify-center gap-3 bg-accent px-8 font-semibold text-ink transition-colors hover:bg-paper">
                Request a Manufacturing Enquiry <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </button>
              <p id="form-note" className="text-sm text-fog">
                Opens a pre-filled email to JTS in your mail app.
              </p>
            </div>

            <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="mt-6 focus:outline-none">
              {status === "invalid" && errorCount > 0 && (
                <p className="border border-accent/60 px-5 py-4 text-sm">
                  {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`} Check the highlighted fields above.
                </p>
              )}
              {status === "drafted" && (
                <div className="border border-paper/25 bg-ink/60 p-5 md:p-6">
                  <p className="flex items-center gap-2 font-semibold">
                    <Check size={18} aria-hidden className="text-accent" /> Email draft prepared. It is not sent yet.
                  </p>
                  <p className="mt-2 text-sm text-fog">
                    Send it from your mail app
                    {files.length > 0 && <> after attaching: <span className="font-mono text-paper">{files.map((f) => f.name).join(", ")}</span></>}. If no draft opened,
                    copy the enquiry and email it to <a className="text-paper underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 border border-paper/30 px-4 text-sm hover:border-paper">
                      {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} {copied ? "Copied" : "Copy enquiry text"}
                    </button>
                    <button type="button" onClick={reset} className="inline-flex h-11 items-center px-4 text-sm text-fog hover:text-paper">
                      Start a new enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <div data-fade className="border-t border-paper/15 pt-6">
              <p className="eyebrow text-fog">Direct contact</p>
              <p className="mt-4 font-display text-2xl font-semibold">{contact.person}</p>
              <p className="text-fog">{contact.role}</p>
            </div>
            <ul className="mt-10 space-y-6">
              {contact.phones.map((p) => (
                <li data-fade key={p.href}>
                  <a href={p.href} className="group flex items-center gap-4">
                    <Phone size={18} aria-hidden className="text-accent" />
                    <span className="tnum font-mono text-lg group-hover:text-accent">{p.display}</span>
                  </a>
                </li>
              ))}
              <li data-fade>
                <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
                  <Mail size={18} aria-hidden className="shrink-0 text-accent" />
                  <span className="break-all font-mono text-[15px] group-hover:text-accent">{contact.email}</span>
                </a>
              </li>
              <li data-fade>
                <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex gap-4">
                  <MapPin size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                  <address className="not-italic group-hover:text-accent">
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                    <span className="eyebrow mt-2 block text-fog">Open in Maps (new tab)</span>
                  </address>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
