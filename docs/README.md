# Egor Galtsev, portfolio / Егор Гальцев, портфолио

A static site with nine projects. No build and no server: open `index.html`, choose RU or EN.

Статический сайт с девятью проектами. Сборка и сервер не нужны: откройте `index.html` и выберите язык.

## Try it / Что попробовать

- **[Ticket refund](index.html?case=ticket-agent)**. Change the price, time and cancellation reason. The 18 examples come from the Python policy in [ticket-support-agent](https://github.com/galtsevEgor/ticket-support-agent). No payment or model call is made.
- **[Two phones, one slot](demos/booking/index.html)**. Both clients ask for the same time and one gets it. A simplified in-browser model of the [booking Mini App](https://github.com/galtsevEgor/telegram-booking-miniapp-demo).
- **[A CRM outage](demos/crm/index.html)**. Turn off Telegram, send the same lead twice and check the missing notification. Restore Telegram and download the CSV. A simplified in-browser model of [CRM + n8n](https://github.com/galtsevEgor/crm-n8n-demo).
- **[Task dashboard](assets/dashboard/index.html#/tasks)**. The bundled build of [crm-system-test](https://github.com/galtsevEgor/crm-system-test) with sample data and the interactive 3D project skyline. Notices are in [licenses.txt](assets/dashboard/licenses.txt).
- **[3D floor estimate inspector](demos/dify/index.html)**. Rotate and explode floor layers, search CSV items and replay saved Dify retrieval queries locally.
- **[Campus timetable & RBAC demo](demos/schedule/index.html)**. Interactive scene for odd/even weeks and 200/403 teacher ownership checks.
- **Excel and CSV import**. Open the project, load the sample, import it and load it again, or inspect the [interactive HTML reconciliation report](demos/excel/index.html) with row map. Everything stays in the tab. The Python project also handles XLSX and SQLite.
- **[Briefly](https://briefly-ten-zeta.vercel.app)**. Press «Взять пример», then «Получить итоги». Use invented data only.

EventFlow is shown with screenshots, a step-by-step walkthrough and a link to the concurrency test.

## Links / Ссылки

`?lang=en` sets the language, `?role=backend` opens a selection for a role, `?case=excel-reconcile` opens one project. PDF versions are in [assets/downloads](assets/downloads).

Tests: `node --test csv-lab.test.cjs portfolio.test.cjs demos/booking/booking.test.cjs demos/crm/crm.test.cjs`

Fonts: Sofia Sans Extra Condensed and Golos Text, SIL Open Font License 1.1.
