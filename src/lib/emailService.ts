export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  organization?: string;
  reason?: string;
}

export interface EmailSendResult {
  success: boolean;
  message: string;
  taskId?: string;
  provider?: "celery" | "unconfigured";
}

export const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 2,
  subjectMax: 200,
  organizationMax: 150,
  reasonMax: 100,
  messageMin: 10,
  messageMax: 2000,
} as const;

const SUBMISSION_COOLDOWN_MS = 15_000;
let lastSubmissionTimestamp = 0;

const DESTINATION_EMAIL = "2023pecai442@gmail.com";

/**
 * Strips null bytes and CRLF line breaks from single-line fields to prevent
 * header injection and control-character smuggling.
 */
export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

/**
 * Strips null bytes and normalizes line endings for multi-line message bodies.
 */
export function sanitizeMessageBody(value: string): string {
  return value.replace(/\0/g, "").replace(/\r\n/g, "\n").trim();
}

/**
 * Validates that an API endpoint uses HTTPS or a same-origin relative path.
 */
export function isSafeApiEndpoint(endpoint: string): boolean {
  const trimmed = endpoint.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Resets internal cooldown tracking (intended for unit tests).
 */
export function resetSubmissionCooldown(): void {
  lastSubmissionTimestamp = 0;
}

/**
 * Validates the contact form inputs with strict length bounds and format checks.
 */
export function validateContactForm(data: ContactFormData): { valid: boolean; error?: string } {
  const cleanName = sanitizeSingleLine(data.name || "");
  if (cleanName.length < FIELD_LIMITS.nameMin) {
    return { valid: false, error: "Please enter your full name (minimum 2 characters)." };
  }
  if (cleanName.length > FIELD_LIMITS.nameMax) {
    return { valid: false, error: `Full name must not exceed ${FIELD_LIMITS.nameMax} characters.` };
  }

  const cleanEmail = sanitizeSingleLine(data.email || "");
  const emailRegex = /^[^\s@<>()[\]\\,;:\s@"]+@[^\s@<>()[\]\\,;:\s@"]+\.[^\s@<>()[\]\\,;:\s@"]{2,}$/;
  if (!cleanEmail || cleanEmail.length > FIELD_LIMITS.emailMax || !emailRegex.test(cleanEmail)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const cleanSubject = sanitizeSingleLine(data.subject || "");
  if (cleanSubject.length < FIELD_LIMITS.subjectMin) {
    return { valid: false, error: "Please provide a subject for your inquiry." };
  }
  if (cleanSubject.length > FIELD_LIMITS.subjectMax) {
    return { valid: false, error: `Subject must not exceed ${FIELD_LIMITS.subjectMax} characters.` };
  }

  if (data.organization && sanitizeSingleLine(data.organization).length > FIELD_LIMITS.organizationMax) {
    return {
      valid: false,
      error: `Organization must not exceed ${FIELD_LIMITS.organizationMax} characters.`,
    };
  }

  const cleanMessage = sanitizeMessageBody(data.message || "");
  if (cleanMessage.length < FIELD_LIMITS.messageMin) {
    return { valid: false, error: "Please write a message with at least 10 characters." };
  }
  if (cleanMessage.length > FIELD_LIMITS.messageMax) {
    return {
      valid: false,
      error: `Message must not exceed ${FIELD_LIMITS.messageMax} characters.`,
    };
  }

  return { valid: true };
}

/**
 * Dispatches the contact inquiry to the FastAPI + Celery backend endpoint (`/api/contact`)
 * which queues an asynchronous SMTP task to 2023pecai442@gmail.com.
 */
export async function sendContactEmail(data: ContactFormData): Promise<EmailSendResult> {
  const validation = validateContactForm(data);
  if (!validation.valid) {
    return { success: false, message: validation.error || "Form validation failed." };
  }

  const now = Date.now();
  if (lastSubmissionTimestamp > 0 && now - lastSubmissionTimestamp < SUBMISSION_COOLDOWN_MS) {
    const remainingSec = Math.ceil((SUBMISSION_COOLDOWN_MS - (now - lastSubmissionTimestamp)) / 1000);
    return {
      success: false,
      message: `Please wait ${remainingSec} seconds before submitting another message.`,
      provider: "celery",
    };
  }

  const endpoint = import.meta.env.VITE_CONTACT_API_ENDPOINT || "/api/contact";
  if (!isSafeApiEndpoint(endpoint)) {
    return {
      success: false,
      message: "Configured contact endpoint rejected because it does not use HTTPS.",
      provider: "celery",
    };
  }

  const payload = {
    name: sanitizeSingleLine(data.name),
    email: sanitizeSingleLine(data.email),
    subject: sanitizeSingleLine(data.subject),
    message: sanitizeMessageBody(data.message),
    organization: data.organization ? sanitizeSingleLine(data.organization) : "Not specified",
    reason: data.reason
      ? sanitizeSingleLine(data.reason).slice(0, FIELD_LIMITS.reasonMax)
      : "General Engineering Inquiry",
  };

  lastSubmissionTimestamp = now;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const body = await res.json().catch(() => null);

    if (res.ok) {
      return {
        success: true,
        taskId: body?.task_id,
        message: `Your message has been queued via Celery for delivery to ${DESTINATION_EMAIL}.`,
        provider: "celery",
      };
    }

    if (res.status === 503) {
      return {
        success: false,
        message:
          body?.detail ||
          "Celery email API is running, but SMTP credentials are not configured in backend/.env.",
        provider: "unconfigured",
      };
    }

    if (res.status >= 500 && !body) {
      return {
        success: false,
        message:
          "Celery email backend is offline. Start FastAPI + Celery worker, or send via your email client below.",
        provider: "celery",
      };
    }

    return {
      success: false,
      message:
        body?.detail ||
        `Email service returned HTTP ${res.status}. Please use the direct email option below.`,
      provider: "celery",
    };
  } catch {
    return {
      success: false,
      message: "Unable to reach the Celery email API. Please send via your email client below.",
      provider: "celery",
    };
  }
}
