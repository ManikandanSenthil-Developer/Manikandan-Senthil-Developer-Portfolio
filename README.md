<div align="center">

# MANIKANDAN SENTHIL — PORTFOLIO 2026

**AI & Software Engineer · Backend Development · Computer Vision**

[![React](https://img.shields.io/badge/React-18.3-171717?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-171717?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-171717?style=flat-square&logo=vite&logoColor=646CFF)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-171717?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.165-171717?style=flat-square&logo=fastapi&logoColor=009688)](https://fastapi.tiangolo.com/)
[![Celery](https://img.shields.io/badge/Celery-5.7-171717?style=flat-square&logo=celery&logoColor=37814A)](https://docs.celeryq.dev/)

*Swiss Minimalism · Modern Web Brutalism · Asynchronous Task-Queued Contact Backend*

[LinkedIn](https://www.linkedin.com/in/manikandansenthil2005/) · [GitHub](https://github.com/ManikandanSenthil2005) · [Email](mailto:2023pecai442@gmail.com) · [Full Documentation](./PROJECT_DOCUMENTATION.md)

</div>

---

## Overview

Personal engineering portfolio of **Manikandan Senthil** (B.Tech Artificial Intelligence & Data Science, Panimalar Engineering College, Class of 2027). Built with a structured editorial-brutalist frontend (`React` + `TypeScript` + `Tailwind CSS`) paired with a `FastAPI` + `Celery` backend for asynchronous SMTP contact delivery.

### Featured Engineering Showcase

| Project | Domain | Highlights |
| :--- | :--- | :--- |
| **LandSense** *(Flagship)* | Geo-Architectural AI | Hybrid procedural/learned spatial layout prototype, deterministic non-overlap geometry checks, interactive SVG renderer (`LAYOUT` / `ZONING` / `SOLAR` / `EARTH` Google Satellite view + CV parcel contour overlay), and full architecture modal |
| **Real-Time Object Detection** | Computer Vision | Custom YOLO pipeline trained on `3,000+` annotated images across `4` classes · `0.86` mAP@0.5 · `0.64` mAP@0.5:0.95 · `91.3%` precision · `87.8%` recall · `89.5%` F1 · `~33 ms/frame` (`30 FPS`) |
| **Employee Management System** | Backend Engineering | Multi-tier Java + Spring Boot + MySQL REST service with DTO validation, JPA/Hibernate persistence, and standardized CRUD endpoint contracts |

---

## Design Language

| Token | Value | Purpose |
| :--- | :--- | :--- |
| **Background** | `#F5F4EF` | Warm off-white editorial paper canvas |
| **Surface** | `#FFFFFF` / `#FAF9F5` | Crisp brutalist cards and elevated panels |
| **Ink** | `#171717` / `#777777` | High-contrast primary text and muted metadata |
| **Borders** | `#D4D1CA` / `#171717` | 1px grid rules and offset brutalist borders |
| **Accent** | `#3157D5` | Cobalt blue for active states and technical highlights |
| **Typography** | `Space Grotesk` · `Inter` · `JetBrains Mono` | Display headings, readable copy, and tabular telemetry |

---

## Architecture

```text
┌───────────────────────────────────────────────────────────────────────┐
│  FRONTEND — React 18 + TypeScript + Vite (http://localhost:8080)      │
│  • Sections: Hero · About · Expertise · Projects · Experience ·       │
│              Education · Certifications · Contact · Footer            │
│  • Subtle full-page canvas particle network (prefers-reduced-motion)  │
└──────────────────────────────────┬────────────────────────────────────┘
                                   │ POST /api/contact (Vite proxy)
                                   ▼
┌───────────────────────────────────────────────────────────────────────┐
│  API LAYER — FastAPI + Uvicorn (http://127.0.0.1:8000)                │
│  • Pydantic validation, CRLF sanitization & per-IP rate limiting      │
│  • Enqueues send_portfolio_email_task -> HTTP 202 { queued, task_id } │
└──────────────────────────────────┬────────────────────────────────────┘
                                   │ Celery Broker (SQLite / Redis)
                                   ▼
┌───────────────────────────────────────────────────────────────────────┐
│  WORKER — Celery (--pool=solo on Windows)                             │
│  • Executes backend.tasks.send_portfolio_email_task                   │
│  • Delivers via SMTP_SSL / STARTTLS with exponential retry (max 3)    │
└───────────────────────────────────────────────────────────────────────┘
```

---

## Quick Start

### 1. Frontend
```bash
npm install
npm run dev
```
Runs Vite on `http://localhost:8080` and proxies `/api/*` requests to `http://127.0.0.1:8000`.

### 2. Backend (FastAPI + Celery)
```powershell
python -m venv backend/.venv
backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
```

Create `backend/.env` from [`backend/.env.example`](./backend/.env.example):
```env
CONTACT_TO_EMAIL=2023pecai442@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USE_SSL=true
SMTP_USER=2023pecai442@gmail.com
SMTP_PASSWORD=your_16_char_gmail_app_password
CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
```

Start the Celery worker and FastAPI API in separate terminals:
```bash
npm run dev:worker
npm run dev:api
```

---

## Scripts & Verification

```bash
npm run test                                              # Vitest suite (17 frontend unit tests)
backend\.venv\Scripts\python.exe -m pytest backend        # Pytest suite (5 backend API/Celery tests)
npm run lint                                              # ESLint check
npx tsc --noEmit                                          # TypeScript strict typecheck
npm run build                                             # Production build + CSP header injection
```

---

## Security Highlights

- **Secret Hygiene:** `.env`, `.env.*`, `backend/.venv/`, and local SQLite broker files are excluded via `.gitignore`.
- **Input & Transport Safety:** Strict field length bounds, CRLF/null-byte stripping against SMTP header injection, HTTPS enforcement on external endpoints, honeypot field, client cooldown, and per-IP rate limiting.
- **Browser Hardening:** Build-time `Content-Security-Policy` injection in `vite.config.ts`, `public/_headers` security rules (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`), and CSS identifier allowlisting in `ChartStyle`.

---

For the complete file-by-file breakdown, see **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)**.
# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
