const projects = [
  {
    "id": "ticket-agent",
    "category": "ai-data",
    "title": [
      "ИИ-агент поддержки для магазина билетов",
      "AI support agent for a ticket shop"
    ],
    "headline": [
      "ИИ готовит возврат. Решает человек.",
      "AI prepares the refund. A person approves it."
    ],
    "bg": "#FFB3CC",
    "fg": "#4A0D26",
    "description": [
      "Отвечает по справке и показывает, откуда взят ответ. Проверяет заказ и готовит возврат или перенос. Сумму считает код, подтверждает клиент, а всё, что больше €100, одобряет оператор.",
      "Answers from the help centre and shows the source. Checks the order and prepares a refund or an exchange. Code calculates the amount, the customer confirms it, and anything above €100 waits for an operator."
    ],
    "metric": [
      "Прошёл 36 из 40 новых диалогов",
      "Passed 36 of 40 new conversations"
    ],
    "stack": [
      "Python",
      "FastAPI",
      "PostgreSQL + pgvector",
      "MCP",
      "LLM evals"
    ],
    "photo": "assets/cases/ticket-agent-refund.webp",
    "alt": [
      "Чат с агентом: карточка возврата €90 ждёт подтверждения, справа шаги агента",
      "Agent chat with a €90 refund card waiting for confirmation and the agent steps on the right"
    ],
    "gallery": [
      {
        "src": "assets/cases/ticket-agent-card.png",
        "caption": [
          "Обновлённый экран возврата: голографическая карточка билета со штампом «Выполнено» после подтверждения клиента и оператора",
          "Updated refund view: holographic ticket card stamped Executed after customer and operator approval"
        ]
      },
      {
        "src": "assets/cases/ticket-agent-refund.webp",
        "caption": [
          "Агент подготовил возврат и ответил на вопрос по справке. Справа видны его шаги",
          "The agent prepared a refund and answered a help question. Its steps are on the right"
        ]
      },
      {
        "src": "assets/cases/ticket-agent-operator.webp",
        "caption": [
          "Возврат €168 за отменённый концерт ждёт решения оператора",
          "A €168 refund for a cancelled concert waits for an operator"
        ]
      }
    ],
    "notes": [
      [
        "Агент настроен на 81 диалоге и проходит 79 из них. Из 40 новых диалогов прошёл 36. Отдельные тесты на PostgreSQL проверяют, что 20 одновременных подтверждений дают один возврат.",
        "The agent was tuned on 81 conversations and passes 79 of them. On 40 new ones it passed 36. Separate PostgreSQL tests check that 20 simultaneous confirmations produce one refund."
      ],
      [
        "Магазин и платежи вымышленные. Результаты получены на модели qwen3.5:9b с видеокартой RTX 2080 Ti. Снимки сделаны на модели поменьше, qwen3.5:4b.",
        "The shop and payments are invented. The scores come from qwen3.5:9b on an RTX 2080 Ti. The screenshots show the smaller qwen3.5:4b."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/ticket-support-agent"
      }
    ],
    "proof": "evals/holdout.jsonl",
    "demo": "?case=ticket-agent"
  },
  {
    "id": "crm-n8n",
    "category": "automation",
    "title": [
      "Заявки в CRM, которые не теряются при сбое",
      "Lead intake that survives a CRM outage"
    ],
    "headline": [
      "CRM упала. Заявка дошла.",
      "CRM went down. The lead got through."
    ],
    "bg": "#FFC21A",
    "fg": "#17130A",
    "demo": "demos/crm/index.html",
    "description": [
      "Заявки с сайта и из Telegram попадают в CRM через n8n. Если CRM не отвечает, заявка ждёт в очереди и уходит после восстановления. Повторная отправка не создаёт вторую сделку.",
      "Leads from a website and Telegram reach the CRM through n8n. If the CRM is down, the lead waits in a queue and goes through later. Sending it again does not create a second deal."
    ],
    "metric": [
      "После сбоя: одна сделка и одно уведомление",
      "After an outage: one deal and one alert"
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
        "src": "assets/cases/crm-n8n-route.png",
        "caption": [
          "Живой 3D-маршрут заявки с закреплением ID: видно прохождение через n8n, CRM и доставку уведомления в Telegram",
          "Live 3D delivery route with pinned lead ID showing n8n, CRM deal creation and Telegram notification"
        ]
      },
      {
        "src": "assets/cases/crm-audit.png",
        "caption": [
          "Три заявки и три сделки. Сверка нашла одну сделку без уведомления в Telegram.",
          "Three leads, three deals. One deal is missing its Telegram notification."
        ]
      },
      {
        "src": "assets/cases/crm-n8n-deals.webp",
        "caption": [
          "Две услуги одного клиента, с сайта и из Telegram, записаны на один контакт",
          "Two services for one client, from the site and Telegram, under one contact"
        ]
      },
      {
        "src": "assets/cases/crm-n8n-outage.webp",
        "caption": [
          "CRM выключена, заявка ждёт в очереди",
          "The CRM is off, the lead waits in a queue"
        ]
      },
      {
        "src": "assets/cases/crm-n8n-graph.webp",
        "caption": [
          "Первая версия схемы. В текущем workflow.json 14 узлов и отдельная ветка уведомлений",
          "First version of the workflow. The current workflow.json has 14 nodes and a separate alert branch"
        ]
      }
    ],
    "notes": [
      [
        "Сверка по ID показывает, где остановилась заявка. В тесте имитирую остановку после создания сделки. Очередь восстанавливает уведомление без новой сделки.",
        "An ID audit pinpoints where delivery stopped. A test simulates a crash after a deal is saved. The queue recovers the missing alert without duplicating the deal."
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
        "label": [
          "n8n в Docker",
          "n8n in Docker"
        ],
        "href": "https://github.com/galtsevEgor/crm-n8n-demo/blob/main/.github/workflows/ci.yml"
      }
    ],
    "proof": "test-reliability.mjs"
  },
  {
    "id": "telegram-booking",
    "category": "automation",
    "title": [
      "Запись клиентов через Telegram Mini App",
      "Booking through a Telegram Mini App"
    ],
    "headline": [
      "Двое нажали. Записался один.",
      "Two people tap. One gets the slot."
    ],
    "bg": "#6CC4FF",
    "fg": "#0B2540",
    "demo": "demos/booking/index.html",
    "description": [
      "Клиент выбирает услугу и время, переносит или отменяет запись, получает напоминания. Если двое нажали на одно время, запишется один, второму предложат другое.",
      "Clients pick a service and a time, move or cancel the booking and get reminders. If two people tap the same time, one gets it and the other is offered another."
    ],
    "metric": [
      "Два запроса на одно время дают одну запись",
      "Two requests for one slot give one booking"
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
        "src": "assets/cases/telegram-booking-flight.png",
        "caption": [
          "Анимация гонки двух клиентов за один слот (201 Created и 409 Conflict) поверх защищённого SQLite-индекса",
          "Live slot-race animation showing two clients competing for one slot (201 Created vs 409 Conflict)"
        ]
      },
      {
        "src": "assets/cases/booking-move.png",
        "caption": [
          "Новая дата и время для записи №1. До подтверждения два напоминания остаются на прежнюю дату.",
          "Moving booking #1. Both reminders stay on the original date until the new slot is confirmed."
        ]
      },
      {
        "src": "assets/cases/telegram-booking-race.webp",
        "caption": [
          "Запись, перенос и проверка двух одновременных запросов",
          "Booking, moving and a test with two simultaneous requests"
        ]
      },
      {
        "src": "assets/cases/telegram-dispatcher.webp",
        "caption": [
          "Заявки с фото поломок попадают диспетчеру, он назначает мастера",
          "Photo requests go to the dispatcher, who assigns a technician"
        ]
      },
      {
        "src": "assets/cases/telegram-arch.webp",
        "caption": [
          "Как устроена запись и что проверяют тесты",
          "How booking works and what the tests cover"
        ]
      }
    ],
    "notes": [
      [
        "Перенесите визит на другую дату в локальном приложении. Если время уже заняли, остаются прежняя бронь и оба напоминания. После успешного переноса напоминания создаются заново.",
        "Move a visit to another date in the local app. A conflict preserves the old booking and both reminders. A successful move reschedules the reminders."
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
        "label": [
          "Тесты бота",
          "Bot tests"
        ],
        "href": "https://github.com/galtsevEgor/telegram-booking-miniapp-demo/blob/main/test/telegram-bot.test.mjs"
      }
    ],
    "proof": "test/telegram-boundary.test.mjs"
  },
  {
    "id": "briefly",
    "category": "ai-data",
    "title": [
      "Briefly: задачи из текста встречи",
      "Briefly: tasks from a meeting transcript"
    ],
    "headline": [
      "Встреча закончилась. Задачи уже записаны.",
      "The meeting is over. The tasks are written."
    ],
    "bg": "#C8B4FF",
    "fg": "#24104F",
    "demo": "https://briefly-ten-zeta.vercel.app/",
    "description": [
      "Вставляете текст встречи и получаете краткие итоги и список задач с исполнителями. Нажатие на задачу показывает реплику, из которой она взята. Список выгружается в CSV.",
      "Paste a transcript and get a short summary with tasks and owners. Click a task to see the line it came from. Export the list to CSV. The interface is in Russian."
    ],
    "metric": [
      "Автопроверка V8 · 71 из 80 встреч в первом прогоне",
      "71 of 80 test meetings passed the first V8 evaluation"
    ],
    "stack": [
      "Next.js",
      "TypeScript",
      "Zod",
      "LLM API",
      "Playwright"
    ],
    "photo": "assets/cases/briefly-wave.png",
    "alt": [
      "Интерактивная волна расшифровки Briefly: выбор задачи подсвечивает точную цитату и место на шкале встречи",
      "Briefly interactive transcript waveform highlighting the exact quote for the selected task"
    ],
    "gallery": [
      {
        "src": "assets/cases/briefly-wave.png",
        "caption": [
          "Интерактивная волна расшифровки: клик по сегменту или задаче подсвечивает точную реплику в тексте",
          "Interactive transcript waveform: clicking a segment or task highlights the exact quote in the transcript"
        ]
      },
      {
        "src": "assets/cases/briefly.png",
        "caption": [
          "Проверка поручения Бориса по расшифровке встречи и экспорт итогов",
          "Checking Boris’s task against the meeting transcript and exporting results"
        ]
      }
    ],
    "notes": [
      [
        "Автопроверку прошли 55 из 60 прежних встреч и 16 из 20 новых. Проверяю, что отложенная идея не попадает в поручения, а пропущенные сроки остаются пустыми.",
        "55 of 60 earlier meetings and 16 of 20 new ones passed. Checks catch postponed ideas turned into tasks and invented deadlines."
      ],
      [
        "В демо нажмите «Взять пример», затем «Получить итоги». На снимке показан тестовый ответ. Используйте вымышленные данные.",
        "In the demo, select “Взять пример” and then “Получить итоги”. The screenshot shows a test response. Use fictional data."
      ]
    ],
    "links": [
      {
        "label": [
          "Репозиторий",
          "Repository"
        ],
        "href": "https://github.com/galtsevEgor/Briefly"
      }
    ],
    "proof": "DEVELOPMENT.md"
  },
  {
    "id": "crm-dashboard",
    "category": "web",
    "title": [
      "Панель задач с графиками и фильтрами",
      "Task dashboard with charts and filters"
    ],
    "headline": [
      "Один фильтр меняет весь отчёт",
      "One filter updates the whole report"
    ],
    "bg": "#0B4A57",
    "fg": "#FFFFFF",
    "demo": "assets/dashboard/index.html#/tasks",
    "description": [
      "Менеджер выбирает проект, исполнителя и период, и сразу меняются сводка, графики и список. Ссылку на готовую выборку можно отправить коллеге. Есть тёмная тема и версия для телефона.",
      "Pick a project, a person and a period, and the totals, charts and list change together. The link keeps the selection, so you can send it to a colleague. Dark theme and phone layout included."
    ],
    "metric": [
      "Список, графики и итоги считаются по одной выборке",
      "The list, charts and totals use one selection"
    ],
    "stack": [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "MUI",
      "Recharts"
    ],
    "photo": "assets/cases/crm-skyline.png",
    "alt": [
      "3D-город проектов в B2B CRM: высота башни показывает выручку, светлые окна — прибыль, клик фильтрует таблицу и графики",
      "3D project skyline in the B2B CRM: tower height shows revenue, lit windows show profit, and clicking filters the dashboard"
    ],
    "gallery": [
      {
        "src": "assets/cases/crm-skyline.png",
        "caption": [
          "3D-город проектов на экране задач: клик по башне фильтрует таблицу, сводку и графики по выбранному проекту",
          "3D project skyline on the tasks view: clicking a tower filters the table, totals and charts by project"
        ]
      },
      {
        "src": "assets/cases/crm-tasks.png",
        "caption": [
          "Фильтр выполненных задач меняет сводку и графики",
          "Filtering finished tasks changes the totals and charts"
        ]
      },
      {
        "src": "assets/cases/crm-dashboard.webp",
        "caption": [
          "Задачи, фильтры и показатели по неделям в одном окне",
          "Tasks, filters and weekly figures in one view"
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
    "proof": "src/utils/taskFilters.test.ts"
  },
  {
    "id": "eventflow",
    "category": "web",
    "title": [
      "EventFlow: билеты с выбором места",
      "EventFlow: tickets with a seat map"
    ],
    "headline": [
      "100 покупателей. Одно место. Одна бронь.",
      "100 buyers. One seat. One booking."
    ],
    "bg": "#EF4A2F",
    "fg": "#FFF3DC",
    "small": "#290600",
    "description": [
      "Покупатель выбирает место на схеме зала, и оно держится за ним 10 минут. После тестовой оплаты приходит билет с QR-кодом. На входе его можно проверить даже без сети.",
      "A buyer picks a seat on the map and it is held for 10 minutes. After a test payment they get a QR ticket, which can be checked at the door even offline."
    ],
    "metric": [
      "100 одновременных запросов дают одну бронь",
      "100 simultaneous requests give one booking"
    ],
    "stack": [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "RabbitMQ",
      "Docker"
    ],
    "photo": "assets/cases/eventflow-symphony.png",
    "alt": [
      "EventFlow: витрина «Электронная симфония», 3D-зал на 50 мест и интерактивный выбор кресел",
      "EventFlow: Electronic Symphony storefront, 50-seat 3D hall and interactive seat selection"
    ],
    "gallery": [
      {
        "src": "assets/cases/eventflow-symphony.png",
        "caption": [
          "Главная витрина EventFlow с 3D-афишей «Электронной симфонии», аудиопревью и поиском",
          "EventFlow storefront with the 3D Electronic Symphony showcase, audio preview and search"
        ]
      },
      {
        "src": "assets/cases/eventflow-hall.png",
        "caption": [
          "3D-зал «Электронной симфонии»: ракурс с выбранного кресла, сравнение мест и три световые сцены концерта",
          "3D concert hall: seat-level view, side-by-side seat comparison and three lighting presets"
        ]
      },
      {
        "src": "assets/cases/eventflow-vinyl.png",
        "caption": [
          "«Винил на крыше»: 3D-прогулка по террасе на 50 мест со шкалой времени от заката до рассвета и стереозвуком",
          "Rooftop Vinyl: walkable 50-seat 3D terrace with sunset-to-sunrise lighting and spatial stereo sound"
        ]
      },
      {
        "src": "assets/cases/eventflow-seatmap.webp",
        "caption": [
          "Выбор двух мест, бронь держится 10 минут",
          "Two seats selected and held for 10 minutes"
        ]
      },
      {
        "src": "assets/cases/eventflow-qr.webp",
        "caption": [
          "Заказ подтверждён, билет с QR-кодом готов",
          "The order is confirmed and the QR ticket is ready"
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
    "proof": "tests/booking/concurrency.integration.mjs"
  },
  {
    "id": "excel-reconcile",
    "category": "ai-data",
    "title": [
      "Загрузка Excel и CSV в базу без дублей",
      "Excel and CSV import without duplicates"
    ],
    "headline": [
      "Файл загрузили дважды. Дублей нет.",
      "Same file, imported twice. No duplicates."
    ],
    "bg": "#0E7A41",
    "fg": "#FFFFFF",
    "demo": "?case=excel-reconcile",
    "description": [
      "Скрипт приводит в порядок телефоны, даты и суммы, отделяет спорные строки и пишет причину по каждой. Если загрузить тот же файл ещё раз, новых записей не появится.",
      "The script cleans phone numbers, dates and amounts, sets disputed rows aside and explains each one. Importing the same file again adds nothing."
    ],
    "metric": [
      "50 000 строк, при повторе 0 новых записей",
      "50,000 rows, 0 new records on the second run"
    ],
    "stack": [
      "Python",
      "openpyxl",
      "SQLite",
      "CSV"
    ],
    "photo": "assets/cases/excel-row-map.png",
    "alt": [
      "HTML-отчёт сверки Excel с интерактивной картой строк: 11 готовы к импорту, 3 в CRM, 6 спорных",
      "Excel reconciliation HTML report with an interactive row map: 11 ready, 3 in CRM, 6 disputed"
    ],
    "gallery": [
      {
        "src": "assets/cases/excel-row-map.png",
        "caption": [
          "Интерактивная карта строк в HTML-отчёте: клик по спорной клавише открывает причину и переводит к строке таблицы",
          "Interactive row map inside the HTML report: clicking a disputed key explains the issue and jumps to the row"
        ]
      },
      {
        "src": "assets/cases/excel-report.webp",
        "caption": [
          "Отчёт до загрузки: 20 строк, из них 11 готовы, 3 уже есть в CRM, 6 спорных",
          "Report before import: 20 rows, 11 ready, 3 already in the CRM, 6 disputed"
        ]
      },
      {
        "src": "assets/cases/excel-disputed.webp",
        "caption": [
          "У каждой спорной строки есть лист, номер и причина",
          "Every disputed row has a sheet, a number and a reason"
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
      },
      {
        "label": [
          "Интерактивный HTML-отчёт",
          "Interactive HTML report"
        ],
        "href": "demos/excel/index.html"
      }
    ],
    "proof": "benchmark.py"
  },
  {
    "id": "dify-rag",
    "category": "ai-data",
    "title": [
      "ИИ-поиск по строительным сметам",
      "AI search over construction estimates"
    ],
    "headline": [
      "Вопрос своими словами. Цена из сметы.",
      "Ask in plain words. Get the price from the file."
    ],
    "bg": "#2A3FF0",
    "fg": "#FFFFFF",
    "demo": "demos/dify/index.html",
    "description": [
      "Пишете «стяжка из цемента и песка 6 см» и получаете позицию, единицу, цену и файл, откуда они взяты. Цену подставляет код из таблицы, модель её не придумывает.",
      "Ask for a \"cement and sand screed, 6 cm\" and get the item, unit, price and source file. Code reads the price from the table, so the model cannot invent it."
    ],
    "metric": [
      "5 сохранённых ответов сверены с таблицей",
      "5 saved answers checked against the table"
    ],
    "stack": [
      "Dify",
      "Ollama",
      "Qdrant",
      "Python",
      "RAG Eval"
    ],
    "photo": "assets/cases/dify-3d.png",
    "alt": [
      "3D-инспектор строительных смет Dify: разрез пола, стяжка 60 мм (EST-205) и точная строка из CSV",
      "3D construction estimate inspector for Dify: exploded floor layers, 60 mm screed (EST-205) and exact CSV source"
    ],
    "gallery": [
      {
        "src": "assets/cases/dify-3d.png",
        "caption": [
          "Интерактивный 3D-разрез пола и инспектор смет: при выборе слоя или запроса подтягиваются код, площадь, цена и строка CSV",
          "Interactive 3D floor cross-section and estimate inspector linking each layer and saved query to exact CSV prices"
        ]
      },
      {
        "src": "assets/cases/dify-found.webp",
        "caption": [
          "Обычный вопрос, а в ответе код позиции, цена и файл",
          "A plain question, answered with the item code, price and file"
        ]
      },
      {
        "src": "assets/cases/dify-arch.webp",
        "caption": [
          "Схема из пяти узлов и прогон проверки, 5 из 5 сценариев",
          "The five-node flow and a check run, 5 of 5 scenarios"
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
      },
      {
        "label": [
          "Проверка ответов",
          "Answer checks"
        ],
        "href": "https://github.com/galtsevEgor/dify-estimate-rag-demo/blob/main/chatflow-results.json"
      },
      {
        "label": [
          "Проверка поиска",
          "Retrieval checks"
        ],
        "href": "https://github.com/galtsevEgor/dify-estimate-rag-demo/blob/main/retrieval-results.json"
      }
    ],
    "proof": "evaluate.py"
  },
  {
    "id": "schedule-api",
    "category": "web",
    "title": [
      "API расписания с ролями",
      "Scheduling API with user roles"
    ],
    "headline": [
      "Студент смотрит. Учитель правит.",
      "Students view. Teachers edit."
    ],
    "bg": "#D3EA4A",
    "fg": "#1C2608",
    "demo": "demos/schedule/index.html",
    "description": [
      "Студент видит своё расписание, преподаватель меняет занятия только своего предмета и на чужом получает отказ. Учтены чётные и нечётные недели.",
      "Students see their timetable. Teachers edit lessons in their own subject only and are refused elsewhere. Odd and even weeks are supported."
    ],
    "metric": [
      "Чужой предмет изменить нельзя, ответ 403",
      "Another teacher’s subject cannot be edited, the reply is 403"
    ],
    "stack": [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis"
    ],
    "photo": "assets/cases/schedule-timetable.png",
    "alt": [
      "Веб-экран расписания группы с иллюстрацией кампуса, выбором дня и чётности недели",
      "Read-only group timetable view with campus illustration, day picker and odd/even week toggle"
    ],
    "gallery": [
      {
        "src": "assets/cases/schedule-timetable.png",
        "caption": [
          "Экран расписания /timetable/ поверх NestJS API: выбор группы, дня и чётности недели с подсветкой окон кампуса",
          "Read-only /timetable/ view over the NestJS API with group, day and odd/even week switching"
        ]
      },
      {
        "src": "assets/cases/schedule-erd.webp",
        "caption": [
          "Модель данных, сессии в Redis и проверка прав",
          "Data model, Redis sessions and access checks"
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
        "label": [
          "Тест PostgreSQL и Redis",
          "PostgreSQL and Redis test"
        ],
        "href": "https://github.com/galtsevEgor/university-jornal/blob/main/test/session.integration.mjs"
      }
    ],
    "proof": "src/schedule/schedule-access.spec.ts"
  }
];

const experiencePeriods = [
  {
    "period": [
      "02.2025 - 12.2026",
      "02.2025 - 12.2026"
    ],
    "role": [
      "Full-Stack Developer · B2B SaaS (команда 7 инженеров, NDA)",
      "Full-Stack Developer · B2B SaaS (7-engineer team, NDA)"
    ],
    "summary": [
      "В команде из семи разработчиков работал над закупками на Next.js, NestJS и PostgreSQL. Добавил контроль версий при согласовании заявок и убрал лишние SQL-запросы из списка.",
      "Worked on a procurement module with a team of seven using Next.js, NestJS and PostgreSQL. Added version checks for approvals and removed redundant SQL queries."
    ]
  },
  {
    "period": [
      "09.2024 - 11.2026",
      "09.2024 - 11.2026"
    ],
    "role": [
      "Web & AI Automation Developer · Прямые клиенты (NDA)",
      "Web & AI Automation Developer · Direct Client Projects (NDA)"
    ],
    "summary": [
      "Выполнил 11 заказов для семи клиентов. Подключил сайт и Telegram к amoCRM, разработал онлайн-запись и чат диспетчера. Проверял помощника на Dify вместе с операторами.",
      "Completed 11 projects for seven clients. Connected websites and Telegram to amoCRM, built booking and dispatcher tools, and evaluated a Dify assistant with support staff."
    ]
  },
  {
    "period": [
      "06.2024 - 01.2025",
      "06.2024 - 01.2025"
    ],
    "role": [
      "Junior Frontend Developer · Веб-студия",
      "Junior Frontend Developer · Web Studio"
    ],
    "summary": [
      "Работал над каталогом интернет-магазина. Сохранял фильтры в адресе страницы, отменял устаревшие запросы и проверял перенаправления при смене URL.",
      "Built online store catalogue features. Kept filters in the URL, cancelled stale requests and checked redirects when pages moved."
    ]
  }
];

const difyExamples = [
  {
    "query": "Найди EST-101",
    "queryEn": "Find EST-101",
    "answer": "EST-101 · Штукатурка внутренних кирпичных стен цементно-песчаным раствором слоем 20 мм\n\n- Единица: m2\n- Количество: 120.0\n- Цена за единицу: 185.50\n- Источник: estimate_walls.csv",
    "answerEn": "Exact code match · Interior brick wall cement-sand plaster, 20 mm · 120.0 m2 · 185.50 / unit · Source: estimate_walls.csv"
  },
  {
    "query": "Нужно поштукатурить кирпичную стену внутри цементным раствором, слой два сантиметра",
    "queryEn": "Need to plaster an interior brick wall with cement mortar, 2 cm thick",
    "answer": "EST-101 · Штукатурка внутренних кирпичных стен цементно-песчаным раствором слоем 20 мм\n\n- Единица: m2\n- Количество: 120.0\n- Цена за единицу: 185.50\n- Источник: estimate_walls.csv",
    "answerEn": "Matched EST-101 (2 cm -> 20 mm) · 120.0 m2 · 185.50 / unit · Source: estimate_walls.csv"
  },
  {
    "query": "Стяжка из цемента и песка толщиной 6 см",
    "queryEn": "Cement and sand floor screed, 6 cm thick",
    "answer": "EST-205 · Устройство цементно-песчаной стяжки пола толщиной 60 мм\n\n- Единица: m2\n- Количество: 42.0\n- Цена за единицу: 218.00\n- Источник: estimate_floors.csv",
    "answerEn": "Matched EST-205 (6 cm -> 60 mm floor screed) · 42.0 m2 · 218.00 / unit · Source: estimate_floors.csv"
  },
  {
    "query": "Положить керамогранит на пол на клей",
    "queryEn": "Lay porcelain floor tiles with adhesive",
    "answer": "EST-203 · Укладка керамогранитной плитки на пол на клею\n\n- Единица: m2\n- Количество: 48.0\n- Цена за единицу: 315.50\n- Источник: estimate_floors.csv",
    "answerEn": "Matched EST-203 (porcelain floor tiles) · 48.0 m2 · 315.50 / unit · Source: estimate_floors.csv"
  },
  {
    "query": "Монтаж медных труб отопления диаметром 22 мм",
    "queryEn": "Install 22 mm copper heating pipes (out of catalog)",
    "answer": "В сметах не найдено",
    "answerEn": "Abstained cleanly: Not found in estimates (no hallucinated price)"
  }
];
