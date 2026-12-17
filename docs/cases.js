const projects = [
  {
    "id": "eventflow",
    "category": "web",
    "visual": "eventflow",
    "title": [
      "EventFlow · билеты и контроль входа",
      "EventFlow · Ticketing and admission"
    ],
    "description": [
      "Два экземпляра сервиса бронируют одно и то же место. PostgreSQL фиксирует только одну бронь. Проверка билета учитывает повторное сканирование и работу без сети.",
      "Two instances of the booking service compete for the last seat. PostgreSQL commits one reservation. Admission handles repeated scans and offline operation."
    ],
    "stack": [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "RabbitMQ",
      "Docker"
    ],
    "photo": "assets/cases/eventflow-seatmap.webp",
    "alt": [
      "EventFlow: схема зала и выбор мест с бронью на 10 минут",
      "EventFlow: interactive hall seat map with 10-minute hold"
    ],
    "gallery": [
      {
        "src": "assets/cases/eventflow-seatmap.webp",
        "caption": [
          "Карта зала и выбор 2 мест в разных зонах с таймером брони 10 мин",
          "Interactive hall map selecting 2 seats under a 10-min PostgreSQL hold"
        ]
      },
      {
        "src": "assets/cases/eventflow-qr.webp",
        "caption": [
          "Подтверждённый заказ и электронный QR-билет с кодом допуска",
          "Confirmed order and digital EventFlow Pass with QR code"
        ]
      }
    ],
    "notes": [
      [
        "В интеграционном тесте сто покупателей обращаются к двум экземплярам сервиса. Сценарии допуска отдельно проверяют повтор после потери ответа и время офлайн-сканирования.",
        "The integration test sends 100 buyers to two service instances. Separate admission tests cover a lost reply and timestamps from offline scanners."
      ],
      [
        "На снимках показан встроенный деморежим. Тест проверяет целостность бронирования. Для оценки пропускной способности нужен отдельный нагрузочный прогон.",
        "The screenshots show standalone demo mode. This test checks the booking invariant. Throughput needs a separate load test."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/EventFlow"
      }
    ],
    "metric": [
      "100 запросов на одно место · одна бронь",
      "100 requests for one seat · one reservation"
    ],
    "proof": "tests/booking/concurrency.integration.mjs"
  },
  {
    "id": "crm-n8n",
    "category": "automation",
    "visual": "automation",
    "title": [
      "CRM и n8n · восстановление заявок",
      "CRM and n8n · Lead recovery"
    ],
    "description": [
      "Сделка уже есть, а уведомление менеджеру не ушло. Состояние каждого шага хранится в SQLite, поэтому после перезапуска можно повторить только доставку.",
      "A deal is saved but the manager alert fails. SQLite tracks each step so the worker can retry just the missing alert after a restart."
    ],
    "stack": [
      "n8n",
      "Node.js",
      "SQLite",
      "Telegram API",
      "Docker"
    ],
    "photo": "assets/cases/crm-n8n-deals.webp",
    "alt": [
      "CRM + n8n: две услуги одного контакта с сайта и Telegram без дубля",
      "CRM + n8n: Site and Telegram inquiries merged under one contact without duplicates"
    ],
    "gallery": [
      {
        "src": "assets/cases/crm-n8n-deals.webp",
        "caption": [
          "Сделки: две услуги одного контакта с Сайта и Telegram (?start=)",
          "Deals: Site & Telegram (?start=) merged cleanly into one contact"
        ]
      },
      {
        "src": "assets/cases/crm-n8n-outage.webp",
        "caption": [
          "Сбой CRM 503: сохранение в SQLite-очередь и панель сверки",
          "CRM 503 outage: SQLite retry queue and reconciliation bar"
        ]
      },
      {
        "src": "assets/cases/crm-n8n-graph.webp",
        "caption": [
          "Первая версия схемы. Текущий workflow.json содержит 14 узлов и отдельную ветку уведомлений.",
          "Earlier workflow diagram. The current 14-node workflow.json includes a separate alert branch."
        ]
      }
    ],
    "notes": [
      [
        "Тест моделирует сбой в SQLite. Сделка записана, уведомления нет. После перезапуска очередь восстанавливает пропущенное уведомление.",
        "The test simulates an interrupted delivery in SQLite. The deal exists but its alert is missing. The queue recovers the alert on restart."
      ],
      [
        "Локальный тест исполняет схему на JavaScript. Отдельная проверка в CI запускает n8n в Docker с имитацией CRM и Telegram. Защита от дублей проверена на этом стенде.",
        "A JavaScript harness runs the workflow locally. A separate CI job runs n8n in Docker with simulated CRM and Telegram APIs. Duplicate prevention was verified in this setup."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/crm-n8n-demo"
      },
      {
        "label": ["n8n в Docker", "n8n in Docker"],
        "href": "https://github.com/galtsevEgor/crm-n8n-demo/blob/main/.github/workflows/ci.yml"
      }
    ],
    "metric": [
      "Сбой Telegram · повтор без второй сделки",
      "Telegram outage · retry without a second deal"
    ],
    "proof": "test-reliability.mjs"
  },
  {
    "id": "telegram-booking",
    "category": "automation",
    "visual": "telegram",
    "title": [
      "Telegram Mini App · запись на услуги",
      "Telegram Mini App · Appointments"
    ],
    "description": [
      "Два клиента выбрали одно время. Частичный уникальный индекс оставляет одну активную запись, а перенос выполняется в транзакции.",
      "Two clients pick the same slot. A partial unique index allows one active appointment, and rescheduling runs inside a transaction."
    ],
    "stack": [
      "Node.js",
      "SQLite",
      "Telegram Mini Apps",
      "HMAC"
    ],
    "photo": "assets/cases/telegram-booking-race.webp",
    "alt": [
      "Booking Mini App: тест гонки 2 клиентов за последний слот (201 Created vs 409 Conflict)",
      "Booking Mini App: live 2-client race test on the last open slot (201 Created vs 409 Conflict)"
    ],
    "gallery": [
      {
        "src": "assets/cases/telegram-booking-race.webp",
        "caption": [
          "Mini App записи: живой тест гонки 2 клиентов (201 Created vs 409 Conflict)",
          "Slot Mini App: concurrent 2-client race check (201 Created vs 409 Conflict)"
        ]
      },
      {
        "src": "assets/cases/telegram-dispatcher.webp",
        "caption": [
          "Чат диспетчера: заявки с фото поломок, захват с проверкой 409 и назначение мастера",
          "Dispatcher chat: photo tickets, claim lock (409) and assignment"
        ]
      },
      {
        "src": "assets/cases/telegram-arch.webp",
        "caption": [
          "Архитектура бронирования и результаты сквозной E2E-проверки (6/6)",
          "Architecture diagram and 6/6 end-to-end check summary"
        ]
      }
    ],
    "notes": [
      [
        "В режиме Telegram сервер проверяет подпись и срок действия initData и использует идентификатор из подписанных данных. Попытка отменить чужой визит возвращает 404.",
        "In Telegram mode the server checks the signature and age of initData and derives the user ID from the signed payload. Cancelling another person’s booking returns 404."
      ],
      [
        "Тесты используют синтетические подписи. На снимках локальный режим с диспетчером. Бот по умолчанию выключен. Команда /start, повторы напоминаний и обработка ошибки 429 проверены с имитацией Telegram API.",
        "Tests use synthetic signatures. The screenshots show the local dispatcher demo. The bot is off by default. Tests cover /start, reminder retries and rate limits with a simulated Telegram API."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/telegram-booking-miniapp-demo"
      },
      {
        "label": ["Тесты бота", "Bot tests"],
        "href": "https://github.com/galtsevEgor/telegram-booking-miniapp-demo/blob/main/test/telegram-bot.test.mjs"
      }
    ],
    "metric": [
      "Один слот · ответы HTTP 201 и 409",
      "One slot · HTTP 201 and 409"
    ],
    "proof": "test/telegram-boundary.test.mjs"
  },
  {
    "id": "dify-rag",
    "category": "ai-data",
    "visual": "dify",
    "title": [
      "Dify · поиск по сметам",
      "Dify · Estimate search"
    ],
    "description": [
      "Пользователь описывает работу своими словами. Модель выбирает код позиции, а Python берёт цену и единицу измерения из строки CSV и указывает файл.",
      "The user describes a job in everyday language. The model selects an item code. Python reads its price, unit and source file directly from the CSV row."
    ],
    "stack": [
      "Dify",
      "Ollama",
      "Qdrant",
      "Python",
      "RAG Eval"
    ],
    "photo": "assets/cases/dify-found.webp",
    "alt": [
      "Чат Dify с поиском позиций EST-205 и EST-101 с указанием источника CSV",
      "Live Dify chat resolving EST-205 and EST-101 with exact CSV sources"
    ],
    "gallery": [
      {
        "src": "assets/cases/dify-found.webp",
        "caption": [
          "Живой чат Dify: разговорные запросы -> EST-205 и EST-101 с файлами CSV",
          "Live Dify chat: natural queries matched to EST-205 & EST-101"
        ]
      },
      {
        "src": "assets/cases/dify-arch.webp",
        "caption": [
          "Схема 5-узлового Chatflow и прогон demo.py test (5 из 5 сценариев)",
          "5-node Chatflow pipeline and 5/5 live verification summary"
        ]
      }
    ],
    "notes": [
      [
        "В двух учебных сметах десять позиций. Для проверки поиска подготовлены 40 запросов с ответом и 10 запросов вне базы. Метрики включают Hit@1, MRR и долю корректных отказов.",
        "Two sample estimates contain ten items. The retrieval suite includes 40 answerable questions and 10 out-of-scope queries. It measures Hit@1, MRR and abstention."
      ],
      [
        "Ответы сохранены на русском языке. Полный набор из 50 вопросов требует запущенного Dify. Результаты такого прогона здесь не заявлены.",
        "The viewer shows saved Russian responses. Running all 50 questions requires Dify. No live score for that set is claimed here."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/dify-estimate-rag-demo"
      }
    ],
    "metric": [
      "5 сохранённых ответов сверены с CSV",
      "5 saved answers checked against CSV files"
    ],
    "proof": "evaluate.py"
  },
  {
    "id": "excel-reconcile",
    "category": "ai-data",
    "visual": "excel",
    "title": [
      "Excel и CSV · сверка с CRM",
      "Excel and CSV · CRM reconciliation"
    ],
    "description": [
      "Как повторить импорт после сбоя и не создать дубли? Скрипт нормализует поля, отмечает спорные строки и сверяет записи с SQLite перед записью.",
      "How can an import restart without duplicating records? The script normalizes fields, flags disputed rows and reconciles them with SQLite before inserting."
    ],
    "stack": [
      "Python",
      "openpyxl",
      "SQLite",
      "CSV"
    ],
    "photo": "assets/cases/excel-report.webp",
    "alt": [
      "HTML-отчёт сверки Excel: 20 строк -> 11 готовы, 3 уже в CRM, 6 спорных",
      "HTML reconciliation report: 20 rows -> 11 ready, 3 in CRM, 6 disputed"
    ],
    "gallery": [
      {
        "src": "assets/cases/excel-report.webp",
        "caption": [
          "Итоговая сводка: 20 строк на 3 листах -> 11 к импорту, 3 в CRM, 6 спорных",
          "Summary KPIs across 3 sheets: 11 import-ready, 3 in CRM, 6 disputed"
        ]
      },
      {
        "src": "assets/cases/excel-disputed.webp",
        "caption": [
          "Аудит disputed_rows.csv (лист, строка, причина) и повторный прогон Pass 2 (0 дублей)",
          "Disputed rows report (sheet, row, reason) & zero-duplicate Pass 2"
        ]
      }
    ],
    "notes": [
      [
        "Локальный тест на синтетическом CSV добавил 45 000 записей и отклонил 5 000 строк. При втором проходе новых записей не появилось. Отдельный тест проверяет откат транзакции.",
        "A local synthetic CSV run added 45,000 records and rejected 5,000 rows. Replaying it inserted zero records. A separate test covers rollback."
      ],
      [
        "На иллюстрациях маленькая книга Excel с тремя листами. В отчёте об ошибках есть лист, номер строки и причина отказа.",
        "The screenshots show a small three-sheet workbook. The report lists the sheet, row number and reason for each rejection."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/excel-crm-reconcile-demo"
      }
    ],
    "metric": [
      "50 000 строк · 0 новых записей при повторе",
      "50,000 rows · 0 new records on replay"
    ],
    "proof": "benchmark.py"
  },
  {
    "id": "crm-dashboard",
    "category": "web",
    "visual": "crm",
    "title": [
      "CRM · аналитика задач",
      "CRM · Task analytics"
    ],
    "description": [
      "Менеджер выбирает проект, исполнителя и период. Список, графики и финансовые показатели обновляются вместе. Ссылку на выборку можно передать коллеге.",
      "A manager filters by project, assignee and period. The task list, charts and financial totals update together. The filtered view has a shareable URL."
    ],
    "stack": [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "MUI",
      "Recharts"
    ],
    "photo": "assets/cases/crm-tasks.png",
    "alt": [
      "B2B CRM-дашборд со списком задач, графиками по неделям и нагрузкой команды",
      "B2B CRM dashboard showing task queue, weekly charts and team workload"
    ],
    "gallery": [
      {
        "src": "assets/cases/crm-tasks.png",
        "caption": ["Фильтр выполненных задач меняет сводку и графики", "Filtering for completed tasks updates the totals and charts"]
      },
      {
        "src": "assets/cases/crm-dashboard.webp",
        "caption": [
          "Аналитика задач, фильтры и недельные метрики в одном окне",
          "Task table, filters and weekly Recharts workload analytics"
        ]
      }
    ],
    "notes": [
      [
        "Параметры ссылки проверяются при открытии. Тесты покрывают восстановление фильтров, выборку и расчёт итогов. При пустой выдаче фильтры можно сбросить одним нажатием.",
        "Query parameters are validated on load. Tests cover restoring filters, selecting tasks and calculating totals. One click resets an empty result."
      ],
      [
        "Интерфейс работает с тестовыми данными в браузере. Поддерживаются две темы, мобильные карточки и языки RU/EN.",
        "The browser uses sample data. The UI supports two themes, mobile task cards and Russian and English."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/crm-system-test"
      }
    ],
    "metric": [
      "Фильтры в URL · единая выборка для графиков",
      "URL filters · one dataset for every chart"
    ],
    "proof": "src/utils/taskFilters.test.ts"
  },
  {
    "id": "schedule-api",
    "category": "web",
    "visual": "api",
    "compact": true,
    "title": [
      "Расписание · API и роли",
      "Scheduling · API and roles"
    ],
    "description": [
      "API разделяет права пользователей и собирает расписание с учётом чётных и нечётных недель. PostgreSQL хранит связи, Redis ускоряет повторные запросы.",
      "The API separates user permissions and builds alternating weekly timetables. PostgreSQL stores relationships and Redis caches repeat queries."
    ],
    "stack": [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis"
    ],
    "photo": "assets/cases/schedule-erd.webp",
    "alt": [
      "Схема базы данных PostgreSQL и модулей NestJS для API расписания",
      "PostgreSQL ERD and NestJS module architecture diagram for the scheduling API"
    ],
    "gallery": [
      {
        "src": "assets/cases/schedule-erd.webp",
        "caption": [
          "Модель данных Prisma/PostgreSQL, Redis-сессии и RBAC-контроль доступа",
          "Prisma/PostgreSQL schema, Redis sessions and RBAC access control"
        ]
      }
    ],
    "notes": [
      [
        "Регистрация создаёт только студента. Преподаватель может изменять занятия своего предмета. В ответе о группе нет хешей паролей и почты студентов.",
        "Public registration creates students only. Teachers may edit their own lessons. Group responses omit password hashes and student emails."
      ],
      [
        "Права преподавателя проверены с подменой Prisma. Отдельный тест в CI запускает PostgreSQL и Redis. Сессия сохраняется после перезапуска API и отзывается при выходе.",
        "Teacher access tests use a Prisma test double. A separate CI test with PostgreSQL and Redis verifies that sessions survive API restart and end on logout."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/university-jornal"
      },
      {
        "label": ["Тест PostgreSQL и Redis", "PostgreSQL and Redis test"],
        "href": "https://github.com/galtsevEgor/university-jornal/blob/main/test/session.integration.mjs"
      }
    ],
    "metric": [
      "401 без сессии · 403 для чужого предмета",
      "401 without a session · 403 for another teacher’s subject"
    ],
    "proof": "src/schedule/schedule-access.spec.ts"
  }
];

const difyExamples = [
  {
    "query": "Найди EST-101",
    "answer": "EST-101 · Штукатурка внутренних кирпичных стен цементно-песчаным раствором слоем 20 мм\n\n- Единица: m2\n- Количество: 120.0\n- Цена за единицу: 185.50\n- Источник: estimate_walls.csv"
  },
  {
    "query": "Нужно поштукатурить кирпичную стену внутри цементным раствором, слой два сантиметра",
    "answer": "EST-101 · Штукатурка внутренних кирпичных стен цементно-песчаным раствором слоем 20 мм\n\n- Единица: m2\n- Количество: 120.0\n- Цена за единицу: 185.50\n- Источник: estimate_walls.csv"
  },
  {
    "query": "Стяжка из цемента и песка толщиной 6 см",
    "answer": "EST-205 · Устройство цементно-песчаной стяжки пола толщиной 60 мм\n\n- Единица: m2\n- Количество: 42.0\n- Цена за единицу: 218.00\n- Источник: estimate_floors.csv"
  },
  {
    "query": "Положить керамогранит на пол на клей",
    "answer": "EST-203 · Укладка керамогранитной плитки на пол на клею\n\n- Единица: m2\n- Количество: 48.0\n- Цена за единицу: 315.50\n- Источник: estimate_floors.csv"
  },
  {
    "query": "Монтаж медных труб отопления диаметром 22 мм",
    "answer": "В сметах не найдено"
  }
];
