import { useState } from "react";
import SectionHeader from "./SectionHeader";
import {
  sendContactEmail,
  ContactFormData,
  validateContactForm,
  FIELD_LIMITS,
  sanitizeSingleLine,
  sanitizeMessageBody,
} from "@/lib/emailService";
import {
  Mail,
  Linkedin,
  Github,
  FileText,
  Send,
  CheckCircle,
  AlertCircle,
  Copy,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    organization: "",
    reason: "Internship / Full-Time Role",
  });

  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "unconfigured">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("2023pecai442@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDirectMailFallback = () => {
    const subject = sanitizeSingleLine(formData.subject || "Engineering Inquiry").slice(0, FIELD_LIMITS.subjectMax);
    const name = sanitizeSingleLine(formData.name || "").slice(0, FIELD_LIMITS.nameMax);
    const email = sanitizeSingleLine(formData.email || "").slice(0, FIELD_LIMITS.emailMax);
    const org = sanitizeSingleLine(formData.organization || "N/A").slice(0, FIELD_LIMITS.organizationMax);
    const reason = sanitizeSingleLine(formData.reason || "General").slice(0, FIELD_LIMITS.reasonMax);
    const message = sanitizeMessageBody(formData.message || "").slice(0, FIELD_LIMITS.messageMax);

    const mailto = `mailto:2023pecai442@gmail.com?subject=${encodeURIComponent(
      `[Inquiry] ${subject}${name ? ` - ${name}` : ""}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${org}\nReason: ${reason}\n\nMessage:\n${message}`
    )}`;
    window.open(mailto, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot detection
    if (honeypot) {
      return;
    }

    const val = validateContactForm(formData);
    if (!val.valid) {
      setStatus("error");
      setStatusMessage(val.error || "Please check required fields.");
      return;
    }

    setLoading(true);
    setStatus("idle");
    setStatusMessage("");

    try {
      const res = await sendContactEmail(formData);

      if (res.success) {
        setStatus("success");
        setStatusMessage(res.message);
        // Reset form ONLY on confirmed successful delivery
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          organization: "",
          reason: "Internship / Full-Time Role",
        });
      } else if (res.provider === "unconfigured") {
        setStatus("unconfigured");
        setStatusMessage(
          "Email service credentials have not been configured yet in your environment variables. You can still transmit your message directly using the pre-formatted email client fallback below."
        );
      } else {
        setStatus("error");
        setStatusMessage(res.message || "Failed to deliver message.");
      }
    } catch (err: unknown) {
      setStatus("error");
      setStatusMessage("Network transmission error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-pad bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CONTACT"
          title="LET'S BUILD SOMETHING USEFUL."
          subtitle="Have an interesting engineering problem, collaboration opportunity or professional inquiry? Send me a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column (5 cols): Direct Channels */}
          <div className="lg:col-span-5 space-y-6">

            <p className="text-base text-[#262626] leading-relaxed">
              Open to software engineering roles, applied AI and computer vision internships, research collaborations, and backend development opportunities.
            </p>

            {/* Direct Email Card */}
            <div className="bg-white border border-[#171717] p-5 shadow-brutal space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[#171717] uppercase flex items-center gap-1.5">
                  <Mail size={14} className="text-[#3157D5]" />
                  DIRECT EMAIL
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-[#3157D5] hover:underline font-bold flex items-center gap-1"
                >
                  <Copy size={11} />
                  <span>{copied ? "COPIED" : "COPY"}</span>
                </button>
              </div>

              <a
                href="mailto:2023pecai442@gmail.com"
                className="font-mono text-sm sm:text-base font-bold text-[#171717] hover:text-[#3157D5] transition-colors block break-all"
              >
                2023pecai442@gmail.com
              </a>
            </div>

            {/* Channels List */}
            <div className="space-y-2 font-mono text-xs">
              <a
                href="https://www.linkedin.com/in/manikandansenthil2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-white border border-[#D4D1CA] hover:border-[#171717] flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={16} className="text-[#171717] group-hover:text-[#3157D5]" />
                  <div>
                    <span className="font-bold text-[#171717] block">LINKEDIN</span>
                    <span className="text-[11px] text-[#777777]">in/manikandansenthil2005</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-[#777777] group-hover:text-[#171717]" />
              </a>

              <a
                href="https://github.com/ManikandanSenthil2005"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-white border border-[#D4D1CA] hover:border-[#171717] flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Github size={16} className="text-[#171717] group-hover:text-[#3157D5]" />
                  <div>
                    <span className="font-bold text-[#171717] block">GITHUB</span>
                    <span className="text-[11px] text-[#777777]">github.com/ManikandanSenthil2005</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-[#777777] group-hover:text-[#171717]" />
              </a>

              <a
                href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-white border border-[#D4D1CA] hover:border-[#171717] flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-[#171717] group-hover:text-[#3157D5]" />
                  <div>
                    <span className="font-bold text-[#171717] block">RESUME</span>
                    <span className="text-[11px] text-[#777777]">PDF Document</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-[#777777] group-hover:text-[#171717]" />
              </a>
            </div>

          </div>

          {/* Right Column (7 cols): Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#171717] p-6 sm:p-8 shadow-brutal">

            <div className="border-b border-[#171717] pb-3 mb-6 flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-[#171717] uppercase">
                SEND A MESSAGE
              </span>
              <span className="text-[#3157D5] font-semibold">* REQUIRED</span>
            </div>

            {/* Success State */}
            {status === "success" && (
              <div className="p-6 bg-[#FAF9F5] border border-emerald-600 space-y-3 mb-6">
                <div className="flex items-center gap-2 text-emerald-800 font-mono font-bold text-sm">
                  <CheckCircle size={18} />
                  <span>MESSAGE DELIVERED</span>
                </div>
                <p className="text-xs text-[#262626] font-mono leading-relaxed">
                  {statusMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 px-3 py-1.5 font-mono text-xs font-bold bg-[#171717] text-white"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            )}

            {/* Unconfigured / Missing Keys Notice */}
            {status === "unconfigured" && (
              <div className="p-5 bg-[#FAF9F5] border border-amber-600 space-y-3 mb-6">
                <div className="flex items-center gap-2 text-amber-900 font-mono font-bold text-xs">
                  <AlertCircle size={16} />
                  <span>SMTP CREDENTIALS NOT CONFIGURED</span>
                </div>
                <p className="text-xs text-[#262626] font-sans leading-relaxed">
                  The Celery email worker is active, but <code>SMTP_USER</code> and <code>SMTP_PASSWORD</code> have not been added to <code>backend/.env</code> yet. You can send your message directly using your email client below.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleDirectMailFallback}
                    className="w-full py-2.5 font-mono text-xs font-bold text-white bg-[#3157D5] hover:bg-[#2546b5] transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail size={14} />
                    <span>OPEN EMAIL CLIENT WITH MESSAGE</span>
                  </button>
                </div>
              </div>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div className="p-4 bg-rose-50 border border-rose-600 text-rose-900 font-mono text-xs space-y-2 mb-6">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle size={14} />
                  <span>SUBMISSION ERROR</span>
                </div>
                <p className="text-[11px] leading-relaxed">{statusMessage}</p>
                <button
                  type="button"
                  onClick={handleDirectMailFallback}
                  className="font-bold underline text-[#171717]"
                >
                  Click here to send directly via email client instead &rarr;
                </button>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Spam Honeypot */}
              <input
                type="text"
                name="honeypot_website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={FIELD_LIMITS.nameMin}
                    maxLength={FIELD_LIMITS.nameMax}
                    disabled={loading}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#171717] text-[#171717] placeholder:text-[#777777]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#3157D5]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.emailMax}
                    disabled={loading}
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#171717] text-[#171717] placeholder:text-[#777777]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#3157D5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                    ORGANIZATION (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    maxLength={FIELD_LIMITS.organizationMax}
                    disabled={loading}
                    placeholder="Company or university"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#D4D1CA] text-[#171717] placeholder:text-[#777777]/60 focus:bg-white focus:outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                    REASON FOR CONTACTING
                  </label>
                  <select
                    disabled={loading}
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#D4D1CA] text-[#171717] focus:bg-white focus:outline-none focus:border-[#171717]"
                  >
                    <option value="Internship / Full-Time Role">Internship / Full-Time Role</option>
                    <option value="AI / Computer Vision Project">AI / Computer Vision Project</option>
                    <option value="Backend Engineering Collaboration">Backend Engineering Collaboration</option>
                    <option value="LandSense Research Inquiry">LandSense Research Inquiry</option>
                    <option value="General Professional Question">General Professional Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                  SUBJECT *
                </label>
                <input
                  type="text"
                  required
                  minLength={FIELD_LIMITS.subjectMin}
                  maxLength={FIELD_LIMITS.subjectMax}
                  disabled={loading}
                  placeholder="Subject of your message"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#171717] text-[#171717] placeholder:text-[#777777]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#3157D5]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#171717] mb-1 uppercase">
                  MESSAGE DETAILS *
                </label>
                <textarea
                  required
                  rows={5}
                  minLength={FIELD_LIMITS.messageMin}
                  maxLength={FIELD_LIMITS.messageMax}
                  disabled={loading}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 font-mono text-xs bg-[#FAF9F5] border border-[#171717] text-[#171717] placeholder:text-[#777777]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#3157D5] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 font-mono text-xs font-bold uppercase text-white bg-[#171717] hover:bg-[#3157D5] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>TRANSMITTING MESSAGE...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>
            </form>

          </div>

        </div>
      </div>
    </section>
  );
}
