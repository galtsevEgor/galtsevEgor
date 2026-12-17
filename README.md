# Egor Galtsev · Full-stack TypeScript & automation

I build booking systems, CRM integrations and tools for reconciling data. I like working on the parts users notice when something goes wrong, from competing reservations to a notification that never arrived.

**[Portfolio in English](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/Egor-Galtsev-IT-Portfolio-EN.pdf) · [Портфолио на русском](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/Egor-Galtsev-IT-Portfolio-RU.pdf) · [Interactive demos ↓](https://github.com/galtsevEgor/galtsevEgor/archive/refs/heads/main.zip)**

Unzip the demos and open `docs/index.html`. Try a CSV import twice or filter the CRM dashboard. Both run locally with sample data. No server or API key is required.

## Three places to start

| Project | What happens when something goes wrong? | Evidence |
| --- | --- | --- |
| [EventFlow](https://github.com/galtsevEgor/EventFlow) · NestJS, Next.js, PostgreSQL | Two service instances receive 100 requests for the last seat. Only one reservation should succeed. | [Concurrency test](https://github.com/galtsevEgor/EventFlow/blob/main/tests/booking/concurrency.integration.mjs) · [Offline check-in](https://github.com/galtsevEgor/EventFlow/blob/main/tests/tickets/offline.integration.mjs) |
| [CRM + n8n](https://github.com/galtsevEgor/crm-n8n-demo) · Node.js, SQLite, Docker | A deal is saved, then the notification fails. A separate retry queue can recover the alert while the CRM is offline. | [SQLite recovery test](https://github.com/galtsevEgor/crm-n8n-demo/blob/main/test-reliability.mjs#L289-L327) · [n8n in Docker](https://github.com/galtsevEgor/crm-n8n-demo/blob/main/.github/workflows/ci.yml#L38-L80) |
| [Telegram Booking](https://github.com/galtsevEgor/telegram-booking-miniapp-demo) · Mini Apps, SQLite | The server validates the signed identity and rejects attempts to change another user's reservation. Tests simulate a rate limit and an expired reminder lease for a single worker. | [Access tests](https://github.com/galtsevEgor/telegram-booking-miniapp-demo/blob/main/test/telegram-boundary.test.mjs) · [Bot tests](https://github.com/galtsevEgor/telegram-booking-miniapp-demo/blob/main/test/telegram-bot.test.mjs) |

## Data, frontend and APIs

- [Excel / CSV reconciliation](https://github.com/galtsevEgor/excel-crm-reconcile-demo) · A [synthetic 50,000-row run](https://github.com/galtsevEgor/excel-crm-reconcile-demo/blob/main/benchmark.py) accepted 45,000 records, flagged 5,000 and inserted zero on replay.
- [Dify estimate search](https://github.com/galtsevEgor/dify-estimate-rag-demo) · [Check five saved answers](https://github.com/galtsevEgor/dify-estimate-rag-demo/blob/main/evaluate.py) against source rows. The separate 50-question suite requires a running Dify instance.
- [React CRM dashboard](https://github.com/galtsevEgor/crm-system-test) · [Filter tests](https://github.com/galtsevEgor/crm-system-test/blob/master/src/utils/taskFilters.test.ts) verify that URL parameters, charts, totals and task lists use the same selection.
- [Scheduling API](https://github.com/galtsevEgor/university-jornal) · [NestJS HTTP tests](https://github.com/galtsevEgor/university-jornal/blob/main/src/schedule/schedule-access.spec.ts) cover teacher ownership and student registration with a Prisma test double. A [separate test](https://github.com/galtsevEgor/university-jornal/blob/main/test/session.integration.mjs) verifies session recovery and logout against PostgreSQL and Redis.

These repositories use demonstration data. The local recovery test runs a JavaScript workflow harness and seeds interrupted states in SQLite. A separate CI job runs n8n in Docker with simulated CRM and Telegram endpoints. The booking tests simulate Bot API responses.

## One-page project selections

[Full-stack](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/full-stack-EN.pdf) · [Backend](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/backend-EN.pdf) · [Frontend](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/frontend-EN.pdf) · [Automation](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/automation-EN.pdf) · [Telegram](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/telegram-EN.pdf) · [Data](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/data-EN.pdf) · [RAG](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/ai-EN.pdf) · [QA](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/qa-EN.pdf) · [DevOps](https://github.com/galtsevEgor/galtsevEgor/blob/main/docs/assets/downloads/devops-EN.pdf)

[Все подборки на русском и английском](https://github.com/galtsevEgor/galtsevEgor/tree/main/docs/assets/downloads)

## Commercial work

My work includes a B2B SaaS requests module with versioned approvals, background CSV imports and PostgreSQL query tuning. For direct clients I connected web forms, Telegram and CRM systems. I have also worked on search filters and URL migrations for web stores. Client repositories and data remain private.

**Remote · Russian native · English B2**

[Telegram](https://t.me/egorGaltsev) · [egor.ga1ltsev@gmail.com](mailto:egor.ga1ltsev@gmail.com)
