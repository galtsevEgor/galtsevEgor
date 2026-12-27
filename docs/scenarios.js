function proofUrl(project) {
  const branch = project.id === 'crm-dashboard' ? 'master' : 'main';
  return project.links[0].href + '/blob/' + branch + '/' + project.proof;
}

const walkthroughs = {
  eventflow: [
    ['100 → A / B', 'Сто покупателей запрашивают последнее место через два экземпляра сервиса.', 'One hundred buyers request the last seat through two service instances.'],
    ['1 / 100', 'Один запрос получает бронь. Остальные не могут занять то же место.', 'One request reserves the seat. The others cannot claim that same seat.'],
    ['1 × QR', 'После оплаты проверяем отдельный сценарий. При повторе того же запроса после потери ответа контролёр видит прежнее решение.', 'After payment, a separate test covers a lost reply. Repeating the same check-in request returns the original decision.']
  ],
  'crm-n8n': [
    ['CRM ✓   TG 503', 'Сделка создана. Уведомление не дошло до менеджера и попало в очередь.', 'The CRM accepted the deal. The alert failed and was queued.'],
    ['CRM ✕   TG ✓', 'После перезапуска CRM недоступна. Повтор уведомления обходит создание контакта и сделки.', 'After a restart the CRM is down. Retrying the alert skips contact and deal creation.'],
    ['1 + 1', 'Сверка находит одну сделку и одно уведомление. Повторная доставка с тем же ключом не создаёт копий.', 'Reconciliation finds one deal and one notification. The same key prevents a duplicate in the demo.']
  ],
  'ticket-agent': [
    ['€90', 'Клиент просит вернуть деньги. Агент проверяет заказ и готовит карточку. Сумму считает код.', 'The customer asks for a refund. The agent checks the order and prepares a card. Code sets the amount.'],
    ['20 → 1', 'Двадцать одновременных подтверждений дают один возврат.', 'Twenty simultaneous confirmations produce one refund.'],
    ['€168', 'Возврат больше €100 после согласия клиента ждёт оператора.', 'After the customer agrees, a refund above €100 waits for an operator.']
  ],
  'telegram-booking': [
    ['A + B → 14:00', 'Два клиента запрашивают один свободный слот.', 'Two clients request the same available slot.'],
    ['201 / 409', 'Сохранена одна запись. Второй клиент получает конфликт и выбирает другое время.', 'One booking is saved. The second client receives a conflict and can choose another time.'],
    ['B → A · 404', 'В режиме Telegram попытка второго клиента отменить чужой визит не меняет запись.', 'In Telegram mode the second client cannot cancel the first client’s booking.']
  ],
  'schedule-api': [
    ['401', 'Без сессии запрос расписания отклоняется.', 'The API rejects a timetable request without a session.'],
    ['403', 'Преподаватель авторизован, но не может менять предмет коллеги.', 'An authenticated teacher cannot edit a colleague’s subject.'],
    ['200', 'Для своего предмета преподаватель может обновить занятие. Сценарий выполняется с подменой Prisma в тестах NestJS.', 'Teachers may update their own lessons. The NestJS HTTP suite uses a Prisma test double.']
  ]
};

function walkthrough(id) {
  const steps = walkthroughs[id];
  const panel = element('section', 'walkthrough');
  const heading = element('h3', '', translate('sample'));
  const metric = element('strong');
  const explanation = element('p');
  const status = element('div', 'walkthrough-step');
  status.setAttribute('aria-live', 'polite');
  status.append(metric, explanation);
  const advance = element('button', 'button button-ink button-small');
  advance.type = 'button';
  let index = 0;
  const display = () => {
    const [value, ru, en] = steps[index];
    heading.textContent = translate('sample');
    metric.textContent = value;
    explanation.textContent = localize([ru, en]);
    advance.textContent = translate(index === steps.length - 1 ? 'replay' : 'nextStep');
  };
  advance.addEventListener('click', () => {
    index = (index + 1) % steps.length;
    display();
  });
  display();
  panel.append(heading, status, advance);
  return panel;
}
