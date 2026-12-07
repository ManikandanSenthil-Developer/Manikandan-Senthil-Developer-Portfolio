import os
import smtplib
from email.message import EmailMessage
from email.utils import formataddr
from pathlib import Path
from dotenv import load_dotenv

from backend.celery_app import celery_app

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

DESTINATION_EMAIL = os.getenv("CONTACT_TO_EMAIL", "2023pecai442@gmail.com")


def sanitize_header_text(value: str, max_len: int = 200) -> str:
    """Strip CR/LF/NUL characters to prevent SMTP header injection."""
    return value.replace("\r", " ").replace("\n", " ").replace("\0", "").strip()[:max_len]


def is_smtp_configured() -> bool:
    user = os.getenv("SMTP_USER", "").strip()
    password = os.getenv("SMTP_PASSWORD", "").strip()
    return bool(user and password and password != "your_16_char_gmail_app_password_here")


@celery_app.task(
    bind=True,
    name="backend.tasks.send_portfolio_email_task",
    autoretry_for=(smtplib.SMTPException, OSError),
    retry_backoff=True,
    retry_kwargs={"max_retries": 3},
)
def send_portfolio_email_task(self, inquiry: dict) -> dict:
    """
    Celery background task that formats and dispatches a portfolio contact
    inquiry via SMTP to 2023pecai442@gmail.com.
    """
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com").strip()
    smtp_port = int(os.getenv("SMTP_PORT", "465"))
    use_ssl = os.getenv("SMTP_USE_SSL", "true").strip().lower() == "true"
    smtp_user = os.getenv("SMTP_USER", "").strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()

    if not is_smtp_configured():
        raise RuntimeError(
            "SMTP_USER and SMTP_PASSWORD must be configured in backend/.env before sending email."
        )

    sender_name = sanitize_header_text(str(inquiry.get("name", "")), 100)
    sender_email = sanitize_header_text(str(inquiry.get("email", "")), 254)
    subject = sanitize_header_text(str(inquiry.get("subject", "Portfolio Inquiry")), 200)
    organization = sanitize_header_text(str(inquiry.get("organization", "Not specified")), 150)
    reason = sanitize_header_text(str(inquiry.get("reason", "General Engineering Inquiry")), 100)
    submitted_at = sanitize_header_text(str(inquiry.get("submitted_at", "")), 64)
    body_text = str(inquiry.get("message", "")).replace("\0", "").strip()[:2000]

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio] {subject}"
    msg["From"] = formataddr(("Portfolio Contact", smtp_user))
    msg["To"] = DESTINATION_EMAIL
    msg["Reply-To"] = formataddr((sender_name, sender_email))

    plain_body = (
        f"New Portfolio Inquiry\n"
        f"{'=' * 40}\n"
        f"Name:         {sender_name}\n"
        f"Email:        {sender_email}\n"
        f"Organization: {organization}\n"
        f"Reason:       {reason}\n"
        f"Submitted At: {submitted_at}\n"
        f"{'=' * 40}\n\n"
        f"{body_text}\n"
    )
    msg.set_content(plain_body)

    if use_ssl:
        with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=15) as server:
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
    else:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)

    return {
        "status": "sent",
        "to": DESTINATION_EMAIL,
        "reply_to": sender_email,
        "task_id": self.request.id,
    }
