// Precomputed by ticket-support-agent: python -m app.refund_examples …/refund-examples.js
// Keep the shop's financial rules in Python. No client data or live agent on the static site.
function refundTicket(lang, initial = {}) {
  const t = (ru, en) => lang === 'ru' ? ru : en;
  const state = { price: '€160.00', hours: 48, cancelled: false, ...initial };
  const sheet = element('section', 'ticket');
  const title = t('Возврат билета', 'Ticket refund');
  sheet.setAttribute('aria-label', title);
  const header = element('div', 'ticket-heading');
  header.append(element('h3', '', title), element('span', 'barcode'));
  const select = element('select');
  const priceLabel = element('label', 'ticket-price', t('Билет и сбор', 'Ticket and fee'));
  for (const price of [...new Set(refundExamples.map(row => row.price))]) {
    const fee = refundExamples.find(r => r.price === price).fee;
    select.add(new Option(compact(price) + ' + ' + compact(fee), price, false, state.price === price));
  }
  priceLabel.append(select);
  const clock = element('fieldset', 'ticket-clock');
  clock.append(element('legend', '', t('До начала', 'Time until the event')));
  const choices = element('div');
  for (const [hours, label] of [[168, t('7 дней', '7 days')], [48, t('48 часов', '48 hours')], [24, t('24 часа', '24 hours')]]) {
    const option = element('button', '', label);
    option.type = 'button';
    option.dataset.hours = hours;
    option.onclick = () => { state.hours = hours; update(); };
    choices.append(option);
  }
  clock.append(choices);
  const cancelled = element('input');
  cancelled.type = 'checkbox';
  cancelled.checked = state.cancelled;
  const cancellation = element('label', 'ticket-cancel');
  cancellation.append(cancelled, t('Организатор отменил событие', 'The organiser cancelled the event'));
  const output = element('div', 'ticket-result');
  output.setAttribute('role', 'status');
  output.setAttribute('aria-atomic', 'true');
  const reasons = {
    less_than_48_hours_left: t('Меньше 48 часов. По правилам магазина возврат закрыт.', 'Under 48 hours left. The shop no longer offers a refund.'),
    event_cancelled_full_refund: t('Вернётся цена билета и весь сбор.', 'Full ticket price and fee refunded.'),
    full_ticket_price: t('Вся цена билета. Сбор остаётся у магазина.', 'Full ticket price. The shop keeps the fee.'),
    half_ticket_price: t('Половина цены билета. Сбор остаётся у магазина.', 'Half the ticket price. The shop keeps the fee.'),
  };
  function compact(amount) { return amount.replace(/\.00$/, ''); }
  function update() {
    state.price = select.value;
    state.cancelled = cancelled.checked;
    for (const btn of choices.children) btn.setAttribute('aria-pressed', String(+btn.dataset.hours === state.hours));
    clock.disabled = state.cancelled;
    const row = refundExamples.find(r => r.price === state.price && r.hours === state.hours && r.cancelled === state.cancelled);
    const amount = element('div', 'ticket-total');
    amount.append(t('К возврату', 'Refund'), element('strong', '', compact(row.total)));
    const review = row.review ? t('Нужно согласие клиента и оператора.', 'Customer and operator approval required.')
      : row.total === '€0.00' ? '' : t('Подтверждает клиент.', 'The customer confirms.');
    output.replaceChildren(amount, element('p', '', reasons[row.rule] + ' ' + review));
    sheet.dataset.rule = row.rule;
    sheet.dispatchEvent(new CustomEvent('refundchange', {detail: {...state}}));
  }
  select.onchange = cancelled.onchange = update;
  sheet.append(header, priceLabel, clock, cancellation, output);
  update();
  return sheet;
}
