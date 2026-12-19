import { NextResponse } from "next/server";
import { z } from "zod";
import { ACCEPTED_TYPES, MAX_FILES, MAX_TOTAL_BYTES } from "@/lib/estimate";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  company: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "Invalid phone"),
  street: z.string().trim().min(1).max(160),
  unit: z.string().trim().max(60).optional().default(""),
  city: z.string().trim().min(1).max(80),
  state: z.string().trim().max(2).optional().default("NV"),
  zip: z.string().trim().regex(/^\d{5}$/),
  propertyType: z.string().trim().max(40),
  services: z.string().trim().min(1).max(600),
  size: z.string().trim().max(60).optional().default(""),
  budget: z.string().trim().max(60).optional().default(""),
  description: z.string().trim().min(20).max(3000),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  altDate: z.string().max(10).optional().default(""),
  arrival: z.string().max(20).optional().default("Flexible"),
  smsConsent: z.enum(["true", "false"]).default("false"),
  plan: z.string().max(4000).optional().default(""),
});

// Best-effort in-memory protections (per serverless instance).
const hits = new Map<string, number[]>();
const seenKeys = new Map<string, number>();

function rateLimited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Email provider error ${res.status}`);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, message: "Too many requests. Please wait a few minutes or call us." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid submission." }, { status: 400 });
  }

  // Honeypot + minimum fill time: quietly accept bots without sending anything.
  const elapsed = Number(form.get("elapsed") ?? 0);
  if (String(form.get("website") ?? "") !== "" || elapsed < 4000) {
    return NextResponse.json({ ok: true });
  }

  // Duplicate submission guard
  const key = String(form.get("idempotencyKey") ?? "");
  if (key && seenKeys.has(key)) return NextResponse.json({ ok: true, duplicate: true });

  // Optional Cloudflare Turnstile verification
  if (process.env.TURNSTILE_SECRET_KEY) {
    const token = String(form.get("turnstileToken") ?? "");
    const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!v.success) return NextResponse.json({ ok: false, message: "Verification failed. Please try again." }, { status: 400 });
  }

  const raw = Object.fromEntries(Array.from(form.entries()).filter(([, v]) => typeof v === "string"));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Please check the required fields and try again." }, { status: 422 });
  }
  const d = parsed.data;

  // Validate uploads
  const files = form.getAll("photos").filter((f): f is File => typeof f === "object" && "arrayBuffer" in f);
  if (files.length > MAX_FILES) return NextResponse.json({ ok: false, message: `Up to ${MAX_FILES} photos allowed.` }, { status: 400 });
  let total = 0;
  for (const f of files) {
    total += f.size;
    const okType = ACCEPTED_TYPES.includes(f.type) || /\.(heic|heif)$/i.test(f.name);
    if (!okType) return NextResponse.json({ ok: false, message: `Unsupported file: ${f.name}` }, { status: 400 });
  }
  if (total > MAX_TOTAL_BYTES + 200_000) return NextResponse.json({ ok: false, message: "Photos are too large in total." }, { status: 413 });

  if (!process.env.RESEND_API_KEY) {
    // Pending configuration: never pretend the request was sent.
    return NextResponse.json({ ok: false, code: "not_configured", message: "Email delivery is not configured yet." }, { status: 503 });
  }

  const attachments = await Promise.all(
    files.map(async (f, i) => ({
      filename: `${String(i + 1).padStart(2, "0")}-${f.name.replace(/[^\w.\-]+/g, "_").slice(0, 80)}`,
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    }))
  );

  const rows: [string, string][] = [
    ["Name", `${d.firstName} ${d.lastName}`],
    ["Company", d.company],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Address", `${d.street}${d.unit ? `, ${d.unit}` : ""}, ${d.city}, ${d.state} ${d.zip}`],
    ["Property type", d.propertyType],
    ["Services", d.services],
    ["Project size", d.size],
    ["Budget (customer preference)", d.budget],
    ["Preferred date", d.preferredDate],
    ["Alternative date", d.altDate],
    ["Arrival time", d.arrival],
    ["SMS consent", d.smsConsent === "true" ? "Yes — opted in to transactional SMS" : "No"],
    ["Photos", `${files.length} attached`],
  ];
  const table = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#555;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px;font-weight:600">${esc(v)}</td></tr>`)
    .join("");

  const ownerHtml = `<div style="font-family:Arial,sans-serif;max-width:640px">
    <h2 style="color:#172C22">New estimate request</h2>
    <table style="border-collapse:collapse;font-size:14px">${table}</table>
    <h3 style="color:#172C22">Project description</h3><p style="white-space:pre-line">${esc(d.description)}</p>
    ${d.plan ? `<h3 style="color:#172C22">Estimator / visualizer plan</h3><pre style="white-space:pre-wrap;font-family:inherit;background:#F7F5EF;padding:12px;border-radius:8px">${esc(d.plan)}</pre>` : ""}
  </div>`;

  try {
    await sendEmail({
      from: process.env.ESTIMATE_FROM_EMAIL || "Apex Landscaping <onboarding@resend.dev>",
      to: [process.env.ESTIMATE_TO_EMAIL || site.email],
      reply_to: d.email,
      subject: `New estimate request — ${d.firstName} ${d.lastName} (${d.city})`,
      html: ownerHtml,
      attachments,
    });
  } catch {
    return NextResponse.json({ ok: false, message: "We couldn't send your request right now." }, { status: 502 });
  }

  if (key) seenKeys.set(key, Date.now());

  // Customer confirmation (failure here should not fail the request)
  try {
    await sendEmail({
      from: process.env.ESTIMATE_FROM_EMAIL || "Apex Landscaping <onboarding@resend.dev>",
      to: [d.email],
      reply_to: process.env.ESTIMATE_TO_EMAIL || site.email,
      subject: "We received your project request — Apex Landscaping LLC",
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#202420">
        <h2 style="color:#172C22">Thank you, ${esc(d.firstName)}!</h2>
        <p>Thank you for contacting Apex Landscaping LLC! Your project request has been received. Our team will contact you to discuss your outdoor vision and confirm your consultation.</p>
        <p><strong>Requested services:</strong> ${esc(d.services)}<br/><strong>Preferred date:</strong> ${esc(d.preferredDate)} (subject to confirmation)</p>
        <p>Questions? Call or text ${site.phone}.</p>
        <p style="color:#87966B">Apex Landscaping LLC · Design. Build. Maintain.</p>
      </div>`,
    });
  } catch {}

  return NextResponse.json({ ok: true });
}
