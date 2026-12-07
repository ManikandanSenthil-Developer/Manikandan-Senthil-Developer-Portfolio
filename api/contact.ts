/**
 * Serverless API endpoint for transactional contact email delivery via Resend.
 * Compatible with Vercel Functions / Node runtimes.
 *
 * Required server environment variables (never prefix with VITE_):
 * - RESEND_API_KEY: Your Resend API key
 * - CONTACT_FROM_EMAIL: Verified sender address (e.g. "Portfolio <noreply@yourdomain.com>")
 */

interface IncomingRequest {
  method?: string;
  body?: Record<string, unknown>;
  headers?: Record<string, string | string[] | undefined>;
}

interface OutgoingResponse {
  status: (code: number) => OutgoingResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

const DESTINATION_EMAIL = "2023pecai442@gmail.com";
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function cleanLine(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\r\n\0]+/g, " ").trim().slice(0, maxLen);
}

function cleanBody(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/\0/g, "").replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export default async function handler(req: IncomingRequest, res: OutgoingResponse) {
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const forwarded = req.headers?.["x-forwarded-for"];
  const clientIp =
    typeof forwarded === "string"
      ? forwarded.split(",")[0].trim()
      : "unknown";

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: "Too many requests. Please wait a minute." });
  }

  const body = req.body || {};
  const name = cleanLine(body.from_name ?? body.name, 100);
  const email = cleanLine(body.from_email ?? body.email, 254);
  const subject = cleanLine(body.subject, 200);
  const organization = cleanLine(body.organization, 150) || "Not specified";
  const reason = cleanLine(body.reason, 100) || "General Engineering Inquiry";
  const message = cleanBody(body.message, 2000);

  const emailRegex = /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@<>()[\]\\,;:\s@"]+\.[^\s@<>()[\]\\,;:\s@"]{2,}$/;
  if (name.length < 2 || !emailRegex.test(email) || subject.length < 2 || message.length < 10) {
    return res.status(400).json({ error: "Invalid or incomplete form submission." });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return res.status(503).json({
      error: "Server email credentials (RESEND_API_KEY) are not configured.",
    });
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const submittedAt = new Date().toISOString();

  const html = `
    <h2>New Portfolio Inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Organization:</strong> ${escapeHtml(organization)}</p>
    <p><strong>Reason:</strong> ${escapeHtml(reason)}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <p><strong>Submitted At:</strong> ${escapeHtml(submittedAt)}</p>
    <hr />
    <pre style="font-family: sans-serif; white-space: pre-wrap;">${escapeHtml(message)}</pre>
  `;

  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html,
      }),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: "Upstream email provider rejected delivery." });
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ error: "Failed to contact email provider." });
  }
}
