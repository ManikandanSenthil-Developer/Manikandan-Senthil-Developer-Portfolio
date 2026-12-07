import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  validateContactForm,
  sendContactEmail,
  sanitizeSingleLine,
  sanitizeMessageBody,
  isSafeApiEndpoint,
  resetSubmissionCooldown,
  FIELD_LIMITS,
} from "@/lib/emailService";

describe("Contact Form Validation, Sanitization & Celery API Dispatch", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    resetSubmissionCooldown();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("rejects submission when name is missing or too short", () => {
    const res = validateContactForm({
      name: "A",
      email: "test@domain.com",
      subject: "Hello",
      message: "This is a valid long message.",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("full name");
  });

  it("rejects submission when email format is invalid", () => {
    const res = validateContactForm({
      name: "Alex Johnson",
      email: "invalid-email-address",
      subject: "Hello",
      message: "This is a valid long message.",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("valid email");
  });

  it("rejects submission when message is shorter than 10 characters", () => {
    const res = validateContactForm({
      name: "Kenji Sato",
      email: "kenji@example.com",
      subject: "Hello",
      message: "Too short",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("10 characters");
  });

  it("rejects oversized inputs exceeding field limits", () => {
    const res = validateContactForm({
      name: "Kenji Sato",
      email: "kenji@example.com",
      subject: "Hello",
      message: "a".repeat(FIELD_LIMITS.messageMax + 1),
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("must not exceed");
  });

  it("strips CRLF and null bytes from single-line header fields", () => {
    expect(sanitizeSingleLine("Test\r\nBcc: evil@attacker.com\0")).toBe(
      "Test Bcc: evil@attacker.com"
    );
    expect(sanitizeMessageBody("Line1\r\nLine2\0")).toBe("Line1\nLine2");
  });

  it("rejects insecure http:// custom endpoints and protocol-relative URLs", () => {
    expect(isSafeApiEndpoint("https://api.example.com/contact")).toBe(true);
    expect(isSafeApiEndpoint("/api/contact")).toBe(true);
    expect(isSafeApiEndpoint("http://api.example.com/contact")).toBe(false);
    expect(isSafeApiEndpoint("//evil.example.com/contact")).toBe(false);
    expect(isSafeApiEndpoint("javascript:alert(1)")).toBe(false);
  });

  it("accepts valid submission payload", () => {
    const res = validateContactForm({
      name: "Sarah Connor",
      email: "sarah@cyberdyne.com",
      subject: "Software Engineering Opportunity",
      message: "We have an open backend engineering position for you.",
      organization: "Cyberdyne Systems",
      reason: "Internship / Full-Time Role",
    });
    expect(res.valid).toBe(true);
  });

  it("enqueues email via FastAPI + Celery endpoint and returns task ID", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 202,
      json: async () => ({ queued: true, task_id: "task-abc-123" }),
    } as Response);

    const res = await sendContactEmail({
      name: "Recruiter Name",
      email: "recruiter@hiring.com",
      subject: "Interview Invitation",
      message: "We would like to invite you for a technical discussion.",
    });

    expect(res.provider).toBe("celery");
    expect(res.success).toBe(true);
    expect(res.taskId).toBe("task-abc-123");
    expect(globalThis.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("reports unconfigured SMTP cleanly when backend returns 503", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({
        detail: "SMTP credentials (SMTP_USER / SMTP_PASSWORD) are not configured in backend/.env.",
      }),
    } as Response);

    const res = await sendContactEmail({
      name: "Recruiter Name",
      email: "recruiter@hiring.com",
      subject: "Interview Invitation",
      message: "We would like to invite you for a technical discussion.",
    });

    expect(res.provider).toBe("unconfigured");
    expect(res.success).toBe(false);
  });

  it("enforces submission cooldown against rapid duplicate submits", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 202,
      json: async () => ({ queued: true, task_id: "task-1" }),
    } as Response);

    const payload = {
      name: "Recruiter Name",
      email: "recruiter@hiring.com",
      subject: "Interview Invitation",
      message: "We would like to invite you for a technical discussion.",
    };

    const first = await sendContactEmail(payload);
    const second = await sendContactEmail(payload);

    expect(first.success).toBe(true);
    expect(second.success).toBe(false);
    expect(second.message).toContain("Please wait");
  });
});
