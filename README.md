# Egor Galtsev

### Full-Stack TypeScript Engineer · CRM & AI Workflow Automation

I build production web applications, REST APIs, Telegram bots and AI/workflow integrations, taking features from PostgreSQL schemas and Node.js/NestJS services to React/Next.js interfaces, automated Playwright checks and Docker deployments.

**Contact & Availability:**
Email: `egor.ga1ltsev@gmail.com` · Telegram: [@egorGaltsev](https://t.me/egorGaltsev) · Remote (UTC+2) · Russian (Native), English (B2)

---

## Core Tech Stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=flat-square&logo=rabbitmq&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?style=flat-square&logo=n8n&logoColor=white)
![Dify](https://img.shields.io/badge/Dify-194C3F?style=flat-square)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

---

## Featured Projects

| Project | Highlights & Engineering Scope | Stack |
| --- | --- | --- |
| [**crm-n8n-demo**](https://github.com/galtsevEgor/crm-n8n-demo) | Local CRM + n8n + Telegram lead routing stand: phone normalization across Site & Telegram (`?start=`), idempotent deal creation (`UNIQUE(submissionId)`), deduplicated manager alerts, SQLite outbox queue on 503 outages, reconciliation and 7-step E2E check | n8n, Node.js, SQLite, Telegram API, Docker Compose |
| [**telegram-booking-miniapp-demo**](https://github.com/galtsevEgor/telegram-booking-miniapp-demo) | Local Telegram Booking Mini App & Service Dispatcher Bot stand: SQLite partial unique index (`WHERE status = 'confirmed'`) blocking concurrent last-slot double-bookings (`201 vs 409`), atomic reschedule/cancel + reminders, photo dispatcher chat with claim locking and 6/6 E2E check | Node.js 22, SQLite, Telegram Bot & Mini App UI, HTML/CSS/JS |
| [**dify-estimate-rag-demo**](https://github.com/galtsevEgor/dify-estimate-rag-demo) | Local Dify 1.20 + Ollama RAG demo over synthetic construction estimate CSVs: 1 row per chunk, hybrid search (`bge-m3` + Qdrant), constrained `qwen2.5:1.5b` selection with deterministic Python validation, 5/5 automated eval and honest abstention | Dify, Ollama, Qdrant, Python, Docker |
| [**excel-crm-reconcile-demo**](https://github.com/galtsevEgor/excel-crm-reconcile-demo) | Python multi-sheet Excel/CSV cleanup and two-pass CRM reconciliation pipeline: RU/EN header alias mapping, date/phone/budget normalization, exact `(sheet, row, reason)` disputed export, idempotent SQLite import (`0` duplicates on Pass 2) and `unittest` suite | Python 3, openpyxl, SQLite, CSV, unittest |
| [**EventFlow**](https://github.com/galtsevEgor/EventFlow) | Open-source event ticketing platform: interactive hall seat map, 10-minute transactional PostgreSQL holds, idempotent test checkout, digital QR passes, RabbitMQ event flow and operator dashboard | TypeScript, Next.js, React, NestJS, PostgreSQL, RabbitMQ, Docker |
| [**crm-system-test**](https://github.com/galtsevEgor/crm-system-test) | B2B CRM task and workload analytics dashboard with weekly financial/task charts, status distribution, comments, EN/RU localization and light/dark themes | React, TypeScript, Redux Toolkit, Material UI, Recharts |
| [**university-jornal**](https://github.com/galtsevEgor/university-jornal) | Role-based academic scheduling REST API: student groups, subjects, alternating even/odd week timetables, Redis-backed sessions and RBAC guards | NestJS, TypeScript, Prisma, PostgreSQL, Redis |

---

## Commercial Experience (NDA-Safe, ~2.5 years)

- **Full-Stack Developer, B2B SaaS Team (NDA, 02.2025 - 12.2026):** Owned the requests module across React/Next.js, Node.js and PostgreSQL; delivered an approval workflow with optimistic record-version checks and atomic transactions; removed an N+1 registry bottleneck verified with `EXPLAIN ANALYZE` and a composite index; moved CSV imports to background jobs with row-level error reports; built Python scripts for multi-sheet Excel onboarding and second-pass PostgreSQL reconciliation; added API conflict tests and two-user Playwright E2E regression coverage.
- **Web & AI Automation Developer, Direct Client Projects (NDA, 09.2024 - 11.2026):** Built n8n CRM lead routing pipelines (phone normalization, idempotent deals, retry queues, Telegram alerts, reconciliation); built and evaluated a Telegram support assistant on Dify API (SOP chunk restructuring, anonymized operator eval set + Python eval runner, timeout `conversation_id` fix); shipped a Telegram dispatcher bot and PostgreSQL-backed booking Mini App; implemented GA4 Measurement Protocol and Yandex.Metrica offline conversion tracking; managed Ubuntu VPS deployments with Docker Compose, Nginx/TLS, GitHub Actions and off-host PostgreSQL backups.
- **Frontend Developer, Web Studio (06.2024 - 01.2025):** Built e-commerce catalog filters synced to URL query state, fixed slow-network stale-response race conditions via request cancellation, and ran technical SEO migrations with automated `301` redirect verification.

---

## Open to Work

Available for remote full-time/contract TypeScript engineering roles and focused automation or web delivery tasks. Reach out via [Telegram (@egorGaltsev)](https://t.me/egorGaltsev) or `egor.ga1ltsev@gmail.com`.
