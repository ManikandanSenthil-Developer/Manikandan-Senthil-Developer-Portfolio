import os
from pathlib import Path
from celery import Celery
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

DEFAULT_BROKER = f"sqla+sqlite:///{(BASE_DIR / 'celery_broker.db').as_posix()}"
DEFAULT_BACKEND = f"db+sqlite:///{(BASE_DIR / 'celery_results.db').as_posix()}"

CELERY_BROKER_URL = os.getenv("CELERY_BROKER_URL", DEFAULT_BROKER)
CELERY_RESULT_BACKEND = os.getenv("CELERY_RESULT_BACKEND", DEFAULT_BACKEND)

celery_app = Celery(
    "portfolio_email_worker",
    broker=CELERY_BROKER_URL,
    backend=CELERY_RESULT_BACKEND,
    include=["backend.tasks"],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_acks_late=True,
    task_reject_on_worker_lost=True,
    broker_connection_retry_on_startup=True,
)
