# Egor Galtsev · Project portfolio / Портфолио

Open `index.html` from the extracted folder. Choose EN for English. No server, account or API key is required. Links to GitHub and Telegram open external sites.

Откройте `index.html` после распаковки. В меню «Подборка для роли» выберите направление. Кнопки PDF откроют одностраничную подборку. Для полной версии вернитесь ко всем проектам.

## Try it / Что проверить

- **CRM Dashboard** — open the working dashboard, change status and inspect the URL, totals and charts. The bundled dashboard uses sample data from [crm-system-test](https://github.com/galtsevEgor/crm-system-test/tree/eaefadd7732aabb75cce2f6a331d4c71e3f17b87). Dependency notices are in [licenses.txt](assets/dashboard/licenses.txt).
- **Excel / CSV** — load the sample, import the valid rows, then reload it. The reconciliation runs in browser memory. The Python project also handles XLSX and SQLite. Use synthetic records only.
- **Dify** — inspect five recorded answers in Russian. The extended suite has 50 prompts. No live model runs in the browser.
- **EventFlow, Telegram, n8n, Scheduling** — step through illustrated scenarios, then follow the evidence link to the corresponding test. Walkthroughs do not connect to live services.

Для проверки сверки CSV загрузите встроенный пример, импортируйте корректные строки и загрузите пример ещё раз. Данные остаются в памяти вкладки. В CRM можно отфильтровать задачи и сверить итоговые показатели. Сценарии остальных сервисов иллюстрируют ход тестов. Для проверки реализации у каждого кейса есть ссылка на исходный код.

## Navigation / Навигация

Append `?role=backend&lang=en` to the page URL for a shortlist or `?case=excel-reconcile` to open one case directly. Local file URLs may keep the original query string. Full PDFs and nine role editions in each language are in [assets/downloads](assets/downloads).

Run `node --test csv-lab.test.cjs portfolio.test.cjs` in this directory to check the project list, downloadable files and CSV widget.
