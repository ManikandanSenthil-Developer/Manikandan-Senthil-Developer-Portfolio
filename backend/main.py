import os
import re
import time
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

from backend.celery_app import celery_app
from backend.tasks import is_smtp_configured, sanitize_header_text, send_portfolio_email_task

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

EMAIL_RE = re.compile(r"^[^\s@<>()[\]\\,;:\s@\"]+@[^\s@<>()[\]\\,;:\s@\"]+\.[^\s@<>()[\]\\,;:\s@\"]{2,}$")
RATE_WINDOW_SEC = 60
RATE_MAX_REQUESTS = 5
_ip_requests: dict[str, list[float]] = defaultdict(list)


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., max_length=254)
    subject: str = Field(..., min_length=2, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)
    organization: Optional[str] = Field(default="Not specified", max_length=150)
    reason: Optional[str] = Field(default="General Engineering Inquiry", max_length=100)

    @field_validator("name", "subject", "organization", "reason", mode="before")
    @classmethod
    def clean_single_line(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return v
        return sanitize_header_text(str(v), 200)

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, v: str) -> str:
        cleaned = sanitize_header_text(v, 254)
        if not EMAIL_RE.match(cleaned):
            raise ValueError("Invalid email address format.")
        return cleaned

    @field_validator("message")
    @classmethod
    def clean_message(cls, v: str) -> str:
        cleaned = v.replace("\0", "").replace("\r\n", "\n").strip()
        if len(cleaned) < 10:
            raise ValueError("Message must be at least 10 characters.")
        return cleaned


def _check_rate_limit(client_ip: str) -> None:
    now = time.time()
    recent = [ts for ts in _ip_requests[client_ip] if now - ts < RATE_WINDOW_SEC]
    if len(recent) >= RATE_MAX_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail="Rate limit exceeded. Please wait a minute before sending another message.",
        )
    recent.append(now)
    _ip_requests[client_ip] = recent


app = FastAPI(title="Portfolio Celery Email API", version="1.0.0")

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:8080,http://127.0.0.1:8080").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health_check() -> dict:
    return {
        "status": "ok",
        "broker": "celery",
        "smtp_configured": is_smtp_configured(),
    }


@app.post("/api/contact", status_code=202)
def enqueue_contact_email(payload: ContactRequest, request: Request) -> dict:
    client_ip = request.client.host if request.client else "unknown"
    _check_rate_limit(client_ip)

    if not is_smtp_configured():
        raise HTTPException(
            status_code=503,
            detail="SMTP credentials (SMTP_USER / SMTP_PASSWORD) are not configured in backend/.env.",
        )

    inquiry = {
        "name": payload.name,
        "email": payload.email,
        "subject": payload.subject,
        "message": payload.message,
        "organization": payload.organization or "Not specified",
        "reason": payload.reason or "General Engineering Inquiry",
        "submitted_at": datetime.now(timezone.utc).isoformat(),
    }

    async_result = send_portfolio_email_task.delay(inquiry)
    return {
        "queued": True,
        "task_id": async_result.id,
        "message": "Your message has been queued via Celery for delivery.",
    }


@app.get("/api/contact/status/{task_id}")
def get_email_task_status(task_id: str) -> dict:
    res = celery_app.AsyncResult(task_id)
    return {
        "task_id": task_id,
        "state": res.state,
        "ready": res.ready(),
    }
