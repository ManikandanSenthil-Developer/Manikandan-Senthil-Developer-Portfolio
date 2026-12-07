import os
from unittest.mock import MagicMock, patch
from fastapi.testclient import TestClient

from backend.main import app, _ip_requests
from backend.tasks import sanitize_header_text

client = TestClient(app)


def test_sanitize_header_text_strips_crlf_and_null():
    assert sanitize_header_text("Hello\r\nBcc: evil@test.com\0") == "Hello  Bcc: evil@test.com"


def test_health_endpoint():
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["broker"] == "celery"


def test_contact_rejects_invalid_payload():
    _ip_requests.clear()
    res = client.post(
        "/api/contact",
        json={
            "name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        },
    )
    assert res.status_code == 422


def test_contact_returns_503_when_smtp_not_configured():
    _ip_requests.clear()
    with patch.dict(os.environ, {"SMTP_USER": "", "SMTP_PASSWORD": ""}, clear=False):
        res = client.post(
            "/api/contact",
            json={
                "name": "Jane Smith",
                "email": "jane@example.com",
                "subject": "Backend Role",
                "message": "Hello, we would like to discuss a software engineering role.",
            },
        )
    assert res.status_code == 503
    assert "SMTP" in res.json()["detail"]


def test_contact_enqueues_celery_task_when_smtp_configured():
    _ip_requests.clear()
    mock_task = MagicMock()
    mock_task.id = "celery-task-123"

    with patch.dict(
        os.environ,
        {"SMTP_USER": "2023pecai442@gmail.com", "SMTP_PASSWORD": "real_app_password"},
        clear=False,
    ), patch("backend.main.send_portfolio_email_task.delay", return_value=mock_task) as mock_delay:
        res = client.post(
            "/api/contact",
            json={
                "name": "Kenji Sato",
                "email": "kenji@example.com",
                "subject": "AI Internship\r\nInjected: bad",
                "message": "We would like to collaborate on a computer vision project.",
                "organization": "Tokyo Labs",
                "reason": "AI / Computer Vision Project",
            },
        )

    assert res.status_code == 202
    data = res.json()
    assert data["queued"] is True
    assert data["task_id"] == "celery-task-123"
    mock_delay.assert_called_once()
    queued_inquiry = mock_delay.call_args[0][0]
    assert "\r" not in queued_inquiry["subject"]
    assert "\n" not in queued_inquiry["subject"]
