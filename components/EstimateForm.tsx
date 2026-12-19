"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, ImagePlus, Loader2, Phone, Trash2, UploadCloud } from "lucide-react";
import { ACCEPTED_TYPES, MAX_FILES, MAX_TOTAL_BYTES, PLAN_KEY, budgets, estimateServices, projectSizes, type SavedPlan } from "@/lib/estimate";
import { site } from "@/lib/site";

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Photo = { id: string; file: File; preview?: string; name: string; size: number };

const steps = ["Contact", "Property", "Project", "Availability", "Photos", "Review"] as const;

const initial = {
  firstName: "",
  lastName: "",
  company: "",
  email: "",
  phone: "",
  street: "",
  unit: "",
  city: "",
  state: "NV",
  zip: "",
  propertyType: "Residential",
  services: [] as string[],
  size: "",
  budget: "",
  description: "",
  preferredDate: "",
  altDate: "",
  arrival: "Flexible",
  smsConsent: false,
  website: "", // honeypot
};

type Data = typeof initial;

const fmtBytes = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`);

async function compressImage(file: File): Promise<File> {
  if (!/image\/(jpeg|png|webp)/.test(file.type)) return file; // HEIC etc. are sent as-is
  try {
    const bmp = await createImageBitmap(file);
    const max = 1600;
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.78));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export default function EstimateForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(initial);
  const [plan, setPlan] = useState<SavedPlan | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [processing, setProcessing] = useState(0);
  const [drag, setDrag] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "not_configured">("idle");
  const [progress, setProgress] = useState(0);
  const [serverMsg, setServerMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const startedAt = useRef(Date.now());
  const idemKey = useRef<string>("");
  const topRef = useRef<HTMLDivElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);

  // Prefill from URL params and saved estimator/visualizer plans
  useEffect(() => {
    idemKey.current = crypto.randomUUID?.() ?? String(Math.random()).slice(2);
    const p = new URLSearchParams(window.location.search);
    const patch: Partial<Data> = {};
    const svc = p.get("service");
    if (svc && (estimateServices as readonly string[]).includes(svc)) patch.services = [svc];
    if (p.get("zip")) patch.zip = p.get("zip")!.slice(0, 5);
    if (p.get("type") === "commercial") patch.propertyType = "Commercial";
    if (p.get("financing")) patch.description = "I'd like to learn about available financing options for my project.\n\n";
    try {
      const raw = sessionStorage.getItem(PLAN_KEY);
      if (raw && (p.get("plan") || p.get("from"))) {
        const pl = JSON.parse(raw) as SavedPlan;
        setPlan(pl);
        if (pl.services?.length) patch.services = pl.services.filter((s) => (estimateServices as readonly string[]).includes(s));
        if (pl.size && (projectSizes as readonly string[]).includes(pl.size)) patch.size = pl.size;
        if (pl.budget && (budgets as readonly string[]).includes(pl.budget)) patch.budget = pl.budget;
        if (pl.propertyType) patch.propertyType = pl.propertyType;
      }
    } catch {}
    setData((d) => ({ ...d, ...patch }));
  }, []);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }, []);

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!data.firstName.trim()) e.firstName = "Please enter your first name.";
      if (!data.lastName.trim()) e.lastName = "Please enter your last name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) e.email = "Please enter a valid email address.";
      if (data.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a 10-digit phone number.";
    }
    if (s === 1) {
      if (!data.street.trim()) e.street = "Street address is required.";
      if (!data.city.trim()) e.city = "City is required.";
      if (!/^\d{5}$/.test(data.zip)) e.zip = "Enter a 5-digit ZIP code.";
    }
    if (s === 2) {
      if (!data.services.length) e.services = "Choose at least one service.";
      if (data.description.trim().length < 20) e.description = "Please describe your project (at least 20 characters).";
    }
    if (s === 3) {
      if (!data.preferredDate) e.preferredDate = "Choose a preferred consultation date.";
      else if (data.preferredDate < minDate) e.preferredDate = "Please choose a future date.";
    }
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      setTimeout(() => document.getElementById(`f-${first}`)?.focus(), 50);
    }
    return !Object.keys(e).length;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const back = () => {
    setStep((s) => Math.max(0, s - 1));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const totalBytes = photos.reduce((a, p) => a + p.size, 0);

  const addFiles = useCallback(
    async (list: FileList | File[]) => {
      const arr = Array.from(list);
      const room = MAX_FILES - photos.length;
      const msgs: string[] = [];
      if (arr.length > room) msgs.push(`Only ${MAX_FILES} photos allowed — extra files were skipped.`);
      const accepted = arr.slice(0, Math.max(0, room)).filter((f) => {
        const ok = ACCEPTED_TYPES.includes(f.type) || /\.(heic|heif)$/i.test(f.name);
        if (!ok) msgs.push(`${f.name}: unsupported file type (use JPG, PNG, HEIC or WebP).`);
        if (f.size > 20_000_000) {
          msgs.push(`${f.name}: file is larger than 20 MB.`);
          return false;
        }
        return ok;
      });
      setProcessing(accepted.length);
      let running = totalBytes;
      const out: Photo[] = [];
      for (const f of accepted) {
        const c = await compressImage(f);
        if (running + c.size > MAX_TOTAL_BYTES) {
          msgs.push(`${f.name}: skipped — total upload size limit reached.`);
        } else {
          running += c.size;
          out.push({
            id: Math.random().toString(36).slice(2),
            file: c,
            name: f.name,
            size: c.size,
            preview: /image\/(jpeg|png|webp)/.test(c.type) ? URL.createObjectURL(c) : undefined,
          });
        }
        setProcessing((n) => n - 1);
      }
      setPhotos((p) => [...p, ...out]);
      setErrors((e) => ({ ...e, photos: msgs.join(" ") }));
    },
    [photos.length, totalBytes]
  );

  const removePhoto = (id: string) =>
    setPhotos((p) => {
      const x = p.find((q) => q.id === id);
      if (x?.preview) URL.revokeObjectURL(x.preview);
      return p.filter((q) => q.id !== id);
    });

  const submit = () => {
    if (status === "sending" || status === "success") return;
    for (let s = 0; s < 4; s++) {
      if (!validate(s)) {
        setStep(s);
        return;
      }
    }
    if (TURNSTILE_KEY && !turnstileToken) {
      setErrors({ turnstile: "Please complete the verification check." });
      return;
    }
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => fd.append(k, Array.isArray(v) ? v.join(", ") : String(v)));
    fd.append("plan", plan?.summary ?? "");
    fd.append("elapsed", String(Date.now() - startedAt.current));
    fd.append("idempotencyKey", idemKey.current);
    fd.append("turnstileToken", turnstileToken);
    photos.forEach((p) => fd.append("photos", p.file, p.name));

    setStatus("sending");
    setProgress(0);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/estimate");
    xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      let body: { ok?: boolean; code?: string; message?: string } = {};
      try {
        body = JSON.parse(xhr.responseText);
      } catch {}
      if (xhr.status >= 200 && xhr.status < 300 && body.ok) {
        setStatus("success");
        try {
          sessionStorage.removeItem(PLAN_KEY);
        } catch {}
        topRef.current?.scrollIntoView({ behavior: "smooth" });
      } else if (body.code === "not_configured") {
        setStatus("not_configured");
      } else {
        setStatus("error");
        setServerMsg(body.message || "Something went wrong sending your request.");
      }
    };
    xhr.onerror = () => {
      setStatus("error");
      setServerMsg("Network error — please check your connection and try again.");
    };
    xhr.send(fd);
  };

  // Turnstile callback
  useEffect(() => {
    (window as unknown as Record<string, unknown>).apexTurnstile = (t: string) => setTurnstileToken(t);
  }, []);

  if (status === "success") {
    return (
      <div ref={topRef} className="card scroll-mt-28 p-8 text-center sm:p-14">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage/15">
          <CheckCircle2 className="h-10 w-10 text-sage" aria-hidden />
        </motion.div>
        <h2 className="mt-6 text-3xl font-extrabold text-forest">Request received</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-charcoal/75" role="status">
          Thank you for contacting Apex Landscaping LLC! Your project request has been received. Our team will contact you to discuss your outdoor vision and confirm your consultation.
        </p>
        <p className="mt-3 text-sm text-charcoal/55">A confirmation has been sent to {data.email}.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/projects" className="btn btn-dark">Browse Our Projects</Link>
          <Link href="/" className="btn btn-ghost-dark">Back to Home</Link>
        </div>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({ id: `f-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <div ref={topRef} className={`scroll-mt-28 ${compact ? "" : "card p-6 sm:p-10"}`}>
      {TURNSTILE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}

      {/* Progress */}
      <ol className="mb-8 grid grid-cols-6 gap-1.5" aria-label="Form progress">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-col gap-2">
            <span className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-sage" : "bg-forest/10"}`} />
            <span className={`hidden text-[11px] font-semibold uppercase tracking-wider sm:block ${i === step ? "text-forest" : "text-charcoal/40"}`}>
              {i < step ? <Check className="mr-1 inline h-3 w-3" aria-hidden /> : null}
              {s}
            </span>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">Step {step + 1} of {steps.length}: {steps[step]}</p>

      {plan && step === 0 && (
        <div className="mb-6 rounded-2xl bg-sage/10 p-4 text-sm text-forest">
          <strong>Your saved {plan.source === "visualizer" ? "visualizer design" : "project plan"} is attached</strong> to this request.
        </div>
      )}

      {/* honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} /></label>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
          {step === 0 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Contact details</legend>
              <p className="mt-1 text-sm text-charcoal/60">How can our team reach you?</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="f-firstName">First name *</label><input {...aria("firstName")} className="field" autoComplete="given-name" value={data.firstName} onChange={(e) => set("firstName", e.target.value)} />{err("firstName")}</div>
                <div><label className="label" htmlFor="f-lastName">Last name *</label><input {...aria("lastName")} className="field" autoComplete="family-name" value={data.lastName} onChange={(e) => set("lastName", e.target.value)} />{err("lastName")}</div>
                <div className="sm:col-span-2"><label className="label" htmlFor="f-company">Company name <span className="font-normal text-charcoal/50">(optional)</span></label><input id="f-company" className="field" autoComplete="organization" value={data.company} onChange={(e) => set("company", e.target.value)} /></div>
                <div><label className="label" htmlFor="f-email">Email address *</label><input {...aria("email")} type="email" className="field" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />{err("email")}</div>
                <div><label className="label" htmlFor="f-phone">Phone number *</label><input {...aria("phone")} type="tel" className="field" autoComplete="tel" placeholder="(775) 555-0123" value={data.phone} onChange={(e) => set("phone", e.target.value)} />{err("phone")}</div>
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Property address</legend>
              <p className="mt-1 text-sm text-charcoal/60">Where is the project located?</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-6">
                <div className="sm:col-span-4"><label className="label" htmlFor="f-street">Street address *</label><input {...aria("street")} className="field" autoComplete="address-line1" value={data.street} onChange={(e) => set("street", e.target.value)} />{err("street")}</div>
                <div className="sm:col-span-2"><label className="label" htmlFor="f-unit">Apt, unit or suite</label><input id="f-unit" className="field" autoComplete="address-line2" value={data.unit} onChange={(e) => set("unit", e.target.value)} /></div>
                <div className="sm:col-span-3"><label className="label" htmlFor="f-city">City *</label><input {...aria("city")} className="field" autoComplete="address-level2" value={data.city} onChange={(e) => set("city", e.target.value)} />{err("city")}</div>
                <div className="sm:col-span-1"><label className="label" htmlFor="f-state">State</label><input id="f-state" className="field" autoComplete="address-level1" value={data.state} onChange={(e) => set("state", e.target.value.toUpperCase().slice(0, 2))} /></div>
                <div className="sm:col-span-2"><label className="label" htmlFor="f-zip">ZIP code *</label><input {...aria("zip")} inputMode="numeric" className="field" autoComplete="postal-code" value={data.zip} onChange={(e) => set("zip", e.target.value.replace(/\D/g, "").slice(0, 5))} />{err("zip")}</div>
              </div>
              <div className="mt-6">
                <p className="label">Property type</p>
                <div className="flex flex-wrap gap-2">
                  {["Residential", "Commercial", "HOA property"].map((t) => (
                    <Chip key={t} selected={data.propertyType === t} onClick={() => set("propertyType", t)} type="radio" name="propertyType">{t}</Chip>
                  ))}
                </div>
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Service details</legend>
              <p className="mt-1 text-sm text-charcoal/60">Please provide as much information as possible about your landscape project to help our team prepare before arrival.</p>
              <p className="label mt-6" id="f-services" tabIndex={-1}>Requested services *</p>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="f-services">
                {estimateServices.map((s) => (
                  <Chip key={s} selected={data.services.includes(s)} onClick={() => set("services", data.services.includes(s) ? data.services.filter((x) => x !== s) : [...data.services, s])}>
                    {s}
                  </Chip>
                ))}
              </div>
              {err("services")}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="f-size">Estimated project size</label>
                  <select id="f-size" className="field" value={data.size} onChange={(e) => set("size", e.target.value)}>
                    <option value="">Select size</option>
                    {projectSizes.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="f-budget">Preferred budget <span className="font-normal text-charcoal/50">(optional)</span></label>
                  <select id="f-budget" className="field" value={data.budget} onChange={(e) => set("budget", e.target.value)}>
                    <option value="">Select budget</option>
                    {budgets.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="label" htmlFor="f-description">Detailed project description *</label>
                <textarea {...aria("description")} rows={5} maxLength={3000} className="field" placeholder="E.g. Replace the backyard lawn with turf and add a 300 sq ft paver patio with a fire pit. HOA approval needed." value={data.description} onChange={(e) => set("description", e.target.value)} />
                <div className="flex justify-between">{err("description")}<span className="ml-auto mt-1 text-xs text-charcoal/40">{data.description.length}/3000</span></div>
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Your availability</legend>
              <p className="mt-1 text-sm text-charcoal/60">Requested dates are subject to confirmation — our team will contact you to confirm your consultation.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="f-preferredDate">Preferred consultation date *</label><input {...aria("preferredDate")} type="date" min={minDate} className="field" value={data.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} />{err("preferredDate")}</div>
                <div><label className="label" htmlFor="f-altDate">Alternative date</label><input id="f-altDate" type="date" min={minDate} className="field" value={data.altDate} onChange={(e) => set("altDate", e.target.value)} /></div>
              </div>
              <p className="label mt-6">Preferred arrival time</p>
              <div className="flex flex-wrap gap-2">
                {["Morning", "Afternoon", "Flexible"].map((t) => (
                  <Chip key={t} selected={data.arrival === t} onClick={() => set("arrival", t)} type="radio" name="arrival">{t}</Chip>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Property photos</legend>
              <p className="mt-1 text-sm text-charcoal/60">Optional, but helpful. Upload up to {MAX_FILES} images (JPG, PNG, HEIC or WebP). Photos are resized automatically.</p>
              <label
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
                className={`mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-12 text-center transition ${drag ? "border-sage bg-sage/10" : "border-forest/15 bg-ivory hover:border-sage"}`}
              >
                <UploadCloud className="h-10 w-10 text-sage" aria-hidden />
                <span className="mt-3 font-display font-bold text-forest">Drag &amp; drop photos here</span>
                <span className="mt-1 text-sm text-charcoal/60">or <span className="font-semibold text-forest underline">browse your device</span></span>
                <input type="file" multiple accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/*" className="sr-only" onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} disabled={photos.length >= MAX_FILES} />
              </label>
              <div className="mt-3 flex justify-between text-xs text-charcoal/55">
                <span>{photos.length}/{MAX_FILES} photos</span>
                <span>{fmtBytes(totalBytes)} of {fmtBytes(MAX_TOTAL_BYTES)}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-forest/10"><div className="h-full bg-sage transition-all" style={{ width: `${Math.min(100, (totalBytes / MAX_TOTAL_BYTES) * 100)}%` }} /></div>
              {processing > 0 && <p className="mt-3 flex items-center gap-2 text-sm text-forest"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Preparing {processing} photo{processing > 1 ? "s" : ""}…</p>}
              {err("photos")}
              {photos.length > 0 && (
                <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {photos.map((p) => (
                    <li key={p.id} className="group relative aspect-square overflow-hidden rounded-xl bg-ivory-2">
                      {p.preview ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.preview} alt={p.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full flex-col items-center justify-center p-2 text-center text-[10px] text-charcoal/60"><ImagePlus className="mb-1 h-5 w-5" aria-hidden />{p.name}</span>
                      )}
                      <button type="button" onClick={() => removePhoto(p.id)} className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white hover:bg-red-600" aria-label={`Remove ${p.name}`}>
                        <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      </button>
                      <span className="absolute inset-x-0 bottom-0 bg-black/50 px-1.5 py-0.5 text-[10px] text-white">{fmtBytes(p.size)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>
          )}

          {step === 5 && (
            <fieldset>
              <legend className="font-display text-2xl font-extrabold text-forest">Review &amp; submit</legend>
              <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-2xl bg-ivory p-5 text-sm sm:grid-cols-2">
                <Row k="Name" v={`${data.firstName} ${data.lastName}${data.company ? ` · ${data.company}` : ""}`} />
                <Row k="Contact" v={`${data.email} · ${data.phone}`} />
                <Row k="Address" v={`${data.street}${data.unit ? `, ${data.unit}` : ""}, ${data.city}, ${data.state} ${data.zip}`} />
                <Row k="Property" v={data.propertyType} />
                <Row k="Services" v={data.services.join(", ")} />
                <Row k="Size / Budget" v={`${data.size || "—"} / ${data.budget || "—"}`} />
                <Row k="Consultation" v={`${data.preferredDate}${data.altDate ? ` (alt ${data.altDate})` : ""} · ${data.arrival}`} />
                <Row k="Photos" v={`${photos.length} attached`} />
                <div className="sm:col-span-2"><dt className="font-semibold text-forest">Description</dt><dd className="mt-1 whitespace-pre-line text-charcoal/75">{data.description}</dd></div>
                {plan && <div className="sm:col-span-2"><dt className="font-semibold text-forest">Attached plan</dt><dd className="mt-1 whitespace-pre-line text-charcoal/75">{plan.summary}</dd></div>}
              </dl>

              <div className="mt-6 rounded-2xl border border-forest/10 p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#172C22]" checked={data.smsConsent} onChange={(e) => set("smsConsent", e.target.checked)} />
                  <span className="text-sm leading-relaxed text-charcoal/75">
                    <strong className="text-forest">Optional:</strong> I agree to receive transactional text messages from Apex Landscaping LLC at the phone number provided, such as appointment reminders and service-related updates. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance. Consent is not a condition of requesting an estimate. See our <Link href="/sms-terms" className="font-semibold text-forest underline">SMS Terms</Link> and <Link href="/privacy-policy" className="font-semibold text-forest underline">Privacy Policy</Link>.
                  </span>
                </label>
              </div>

              {TURNSTILE_KEY && (
                <div className="mt-5">
                  <div ref={tsRef} className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-callback="apexTurnstile" />
                  {err("turnstile")}
                </div>
              )}

              {status === "sending" && (
                <div className="mt-5" aria-live="polite">
                  <div className="flex justify-between text-xs text-charcoal/60"><span>Uploading your request…</span><span>{progress}%</span></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-forest/10"><div className="h-full bg-sage transition-all" style={{ width: `${progress}%` }} /></div>
                </div>
              )}

              {status === "error" && (
                <div role="alert" className="mt-5 rounded-2xl bg-red-50 p-4 text-sm text-red-800">
                  {serverMsg} You can also call <a href={site.phoneHref} className="font-bold underline">{site.phone}</a>.
                </div>
              )}

              {status === "not_configured" && (
                <div role="alert" className="mt-5 rounded-2xl border border-sand bg-sand/10 p-5 text-sm text-charcoal/80">
                  <p className="font-display font-bold text-forest">Online submissions are being set up.</p>
                  <p className="mt-1">Your request was <strong>not</strong> sent. Please use our existing request form or call us — we&apos;d love to hear about your project.</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={site.jobber.requestForm} target="_blank" rel="noopener noreferrer" className="btn btn-dark !py-2.5">Open Request Form</a>
                    <a href={site.phoneHref} className="btn btn-ghost-dark !py-2.5"><Phone className="h-4 w-4" aria-hidden /> {site.phone}</a>
                  </div>
                </div>
              )}
            </fieldset>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-forest/10 pt-6">
        {step > 0 ? (
          <button type="button" onClick={back} className="btn btn-ghost-dark" disabled={status === "sending"}>
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back
          </button>
        ) : <span />}
        {step < steps.length - 1 ? (
          <button type="button" onClick={next} className="btn btn-dark" disabled={processing > 0}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button type="button" onClick={submit} className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <>Submit Request <ArrowRight className="h-4 w-4" aria-hidden /></>}
          </button>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-charcoal/50">
        Prefer our existing system? <a href={site.jobber.requestForm} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Use the Jobber request form</a>.
      </p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-semibold text-forest">{k}</dt>
      <dd className="mt-0.5 text-charcoal/75">{v || "—"}</dd>
    </div>
  );
}

export function Chip({
  selected,
  onClick,
  children,
  type = "checkbox",
  name,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  type?: "checkbox" | "radio";
  name?: string;
}) {
  return (
    <button
      type="button"
      role={type}
      aria-checked={selected}
      data-name={name}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
        selected ? "bg-forest text-ivory shadow" : "bg-white text-forest ring-1 ring-forest/15 hover:ring-forest/50"
      }`}
    >
      {selected && <Check className="h-3.5 w-3.5 text-sand" aria-hidden />}
      {children}
    </button>
  );
}
