(function (factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else document.addEventListener('DOMContentLoaded', () => mount(model));
})(function () {
  function initialState() {
    return { crmOnline: true, alertOnline: true, lastLead: null, nextId: 1,
      queue: [], contacts: [], deals: [], alertQueue: [], alerts: [], events: [] };
  }

  function record(state, type, lead) {
    return { ...state, events: [{ type, lead }, ...state.events].slice(0, 6) };
  }

  function deliverAlert(state, deal) {
    if (state.alertOnline) {
      return record({ ...state, alerts: [...state.alerts, deal.id] }, 'alertSent', deal);
    }
    return record({ ...state, alertQueue: [...state.alertQueue, deal] }, 'alertQueued', deal);
  }

  function deliverDeal(state, lead) {
    const phone = lead.phone.replace(/\D/g, '');
    const match = state.contacts.find(contact => contact.phone === phone);
    const contact = match || { id: state.contacts.length + 1, phone, name: lead.name };
    const deal = { ...lead, contactId: contact.id };
    const updated = {
      ...state,
      contacts: match ? state.contacts : [...state.contacts, contact],
      deals: [...state.deals, deal]
    };
    return deliverAlert(record(updated, match ? 'dealMatched' : 'dealSaved', deal), deal);
  }

  function transition(state, action) {
    switch (action.type) {
      case 'send': {
        const lead = { ...action.lead, id: state.nextId };
        const received = record({ ...state, lastLead: lead, nextId: state.nextId + 1 }, 'received', lead);
        if (state.crmOnline) return deliverDeal(received, lead);
        return record({ ...received, queue: [...received.queue, lead] }, 'leadQueued', lead);
      }
      case 'resend': {
        if (!state.lastLead) return state;
        const waiting = state.queue.some(lead => lead.id === state.lastLead.id);
        return record(state, waiting ? 'repeatQueued' : 'repeatSaved', state.lastLead);
      }
      case 'toggleCrm': {
        const updated = { ...state, crmOnline: !state.crmOnline };
        if (!updated.crmOnline) return record(updated, 'crmDown');
        return state.queue.reduce(deliverDeal, record({ ...updated, queue: [] }, 'crmUp'));
      }
      case 'toggleAlert': {
        const updated = { ...state, alertOnline: !state.alertOnline };
        if (!updated.alertOnline) return record(updated, 'alertDown');
        return state.alertQueue.reduce(deliverAlert, record({ ...updated, alertQueue: [] }, 'alertUp'));
      }
      case 'reset':
        return initialState();
      default:
        return state;
    }
  }

  return { initialState, transition };
});

function mount(model) {
  const language = new URLSearchParams(location.search).get('lang');
  const english = language === 'en';
  const copy = english ? {
    back: 'Portfolio', code: 'Code', nav: 'Language and code', titleStart: 'CRM went down.',
    titleEnd: 'The lead got through.',
    model: 'A simplified in-browser model with invented data. In the project the queue lives in SQLite and the route runs in n8n.',
    reset: 'Reset', newLead: 'New lead', name: 'Name', service: 'Service', phone: 'Contact phone',
    send: 'Send lead', resend: 'Send the same lead again', another: 'Load another lead',
    route: 'Lead route', form: 'Form', manager: 'Manager alert', deals: 'CRM deals', events: 'Event log',
    crmLabel: 'CRM availability', crmUp: 'CRM works', crmDown: 'CRM is down',
    alertLabel: 'Manager alert availability', alertUp: 'Alerts work', alertDown: 'Alerts are down',
    tryOutage: 'Turn off the CRM, send a lead, then turn it back on.',
    trySend: 'Send a lead to put it in the queue.',
    tryRecovery: 'Turn the CRM back on to deliver the queue.',
    tryResend: 'Send the same lead again to check for duplicates.',
    queueCount: 'Lead queue', alertCount: 'Alerts waiting', deliveryCount: 'Delivered to CRM',
    noDeals: 'No deals yet.', noEvents: 'No events yet.', alertSent: 'Manager notified',
    alertWaiting: 'Alert waiting', resetDone: 'Demo reset.',
    names: ['Maya Vale', 'Theo Lane', 'Nora Pike'],
    services: ['Hardware repair', 'Window adjustment', 'Seal replacement'],
    log: {
      received: id => `n8n received lead #${id}.`,
      leadQueued: id => `CRM returned 503. Lead #${id} is waiting.`,
      dealSaved: id => `CRM saved deal #${id}.`,
      dealMatched: id => `CRM saved deal #${id} under an existing contact.`,
      alertSent: id => `Manager received the alert for deal #${id}.`,
      alertQueued: id => `The alert for deal #${id} is waiting.`,
      repeatQueued: id => `Lead #${id} is already in the queue.`,
      repeatSaved: id => `Deal #${id} already exists. The resend created no new deal.`,
      crmDown: () => 'CRM went down.',
      crmUp: () => 'CRM is back online.',
      alertDown: () => 'Manager alerts went down.',
      alertUp: () => 'Manager alerts are back online.'
    }
  } : {
    back: 'Портфолио', code: 'Код', nav: 'Язык и код', titleStart: 'CRM упала.',
    titleEnd: 'Заявка дошла.',
    model: 'Упрощённая модель в браузере на вымышленных данных. В проекте очередь хранится в SQLite, а маршрут работает в n8n.',
    reset: 'Сбросить', newLead: 'Новая заявка', name: 'Имя', service: 'Услуга', phone: 'Телефон контакта',
    send: 'Отправить заявку', resend: 'Отправить ту же заявку', another: 'Другой пример',
    route: 'Маршрут заявки', form: 'Форма', manager: 'Уведомление', deals: 'Сделки в CRM', events: 'Журнал событий',
    crmLabel: 'Доступность CRM', crmUp: 'CRM работает', crmDown: 'CRM не работает',
    alertLabel: 'Доступность уведомлений', alertUp: 'Уведомления работают', alertDown: 'Уведомления отключены',
    tryOutage: 'Выключите CRM, отправьте заявку и включите CRM снова.',
    trySend: 'Отправьте заявку, чтобы поставить её в очередь.',
    tryRecovery: 'Включите CRM снова, чтобы доставить заявки из очереди.',
    tryResend: 'Отправьте ту же заявку ещё раз, чтобы проверить, появится ли дубль.',
    queueCount: 'Очередь заявок', alertCount: 'Уведомления ждут', deliveryCount: 'Доставлено в CRM',
    noDeals: 'Сделок пока нет.', noEvents: 'Событий пока нет.', alertSent: 'Менеджер уведомлён',
    alertWaiting: 'Уведомление ждёт', resetDone: 'Демо сброшено.',
    names: ['Майя Вейл', 'Тео Лейн', 'Нора Пайк'],
    services: ['Ремонт фурнитуры', 'Регулировка окон', 'Замена уплотнителя'],
    log: {
      received: id => `n8n принял заявку №${id}.`,
      leadQueued: id => `CRM вернула 503. Заявка №${id} ждёт в очереди.`,
      dealSaved: id => `CRM сохранила сделку №${id}.`,
      dealMatched: id => `CRM сохранила сделку №${id} для существующего контакта.`,
      alertSent: id => `Менеджер получил уведомление о сделке №${id}.`,
      alertQueued: id => `Уведомление о сделке №${id} ждёт отправки.`,
      repeatQueued: id => `Заявка №${id} уже в очереди.`,
      repeatSaved: id => `Сделка №${id} уже есть. Повтор не создал новую сделку.`,
      crmDown: () => 'CRM перестала отвечать.',
      crmUp: () => 'CRM снова работает.',
      alertDown: () => 'Уведомления отключены.',
      alertUp: () => 'Уведомления снова работают.'
    }
  };

  const byId = id => document.getElementById(id);
  const stops = [...document.querySelectorAll('.stop')];
  const map = byId('route-map');
  const track = byId('track');
  const packet = byId('packet');
  const failure = byId('failure');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const vertical = matchMedia('(max-width: 640px)');
  let state = model.initialState();
  let person = 0;
  let distances = {};
  let frame;

  document.documentElement.lang = english ? 'en' : 'ru';
  document.title = copy.titleStart + ' ' + copy.titleEnd;
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = copy[element.dataset.text];
  });
  byId('header-nav').setAttribute('aria-label', copy.nav);
  byId(english ? 'en' : 'ru').setAttribute('aria-current', 'page');
  byId('back').href = '../../index.html' + (language === 'en' || language === 'ru' ? '?lang=' + language : '');
  byId('crm-switch').setAttribute('aria-label', copy.crmLabel);
  byId('alert-switch').setAttribute('aria-label', copy.alertLabel);
  copy.services.forEach((service, index) => byId('service').add(new Option(service, index)));

  function fillForm() {
    byId('name').value = copy.names[person];
    byId('service').value = person;
    byId('phone').value = '+1 202 555 01' + [31, 46, 72][person];
  }

  function position(element, point) {
    element.style.left = point.x + 'px';
    element.style.top = point.y + 'px';
  }

  function drawRoute() {
    const bounds = map.getBoundingClientRect();
    const points = stops.map(stop => {
      const box = stop.getBoundingClientRect();
      return {
        x: (vertical.matches ? box.right : box.left + 4) - bounds.left,
        y: (vertical.matches ? box.top + box.height / 2 : box.top + box.height / 2) - bounds.top
      };
    });
    const point = vertical.matches ? (along, lift) => ({ x: points[0].x + lift, y: along })
      : (along, lift) => ({ x: along, y: points[0].y - lift });
    const along = points.map(p => vertical.matches ? p.y : p.x);
    const [form, n8n, crm, manager] = along;
    const junction = vertical.matches ? (n8n + crm) / 2 : (stops[1].getBoundingClientRect().right - bounds.left + crm) / 2;
    const height = vertical.matches ? 104 : 148;
    const radius = vertical.matches ? 52 : 112;
    const coords = (a, h = 0) => {
      const p = point(a, h);
      return p.x + ' ' + p.y;
    };
    const measure = document.createElementNS(track.namespaceURI, 'path');
    const length = path => {
      measure.setAttribute('d', path);
      return measure.getTotalLength();
    };
    const start = 'M ' + coords(form) + ' L ' + coords(n8n);
    distances = { n8n: length(start) };
    let path = start;
    if (!state.crmOnline) {
      path += ' L ' + coords(junction)
        + ' C ' + coords(junction + radius) + ' ' + coords(junction + radius, height) + ' ' + coords(junction, height);
      distances.queue = length(path);
      path += ' C ' + coords(junction - radius, height) + ' ' + coords(junction - radius) + ' ' + coords(junction);
      position(failure, vertical.matches ? point(junction - 33, height + 12) : point(junction + 62, height - 6));
    }
    path += ' L ' + coords(crm);
    distances.crm = length(path);
    path += ' L ' + coords(manager);
    track.setAttribute('d', path);
    distances.manager = track.getTotalLength();
    failure.hidden = state.crmOnline;
  }

  function restingPoint() {
    if (state.queue.length) return 'queue';
    if (state.alertQueue.length) return 'crm';
    return state.alerts.length ? 'manager' : null;
  }

  function movePacket(destination, start = 0) {
    cancelAnimationFrame(frame);
    const settle = () => {
      const resting = restingPoint();
      packet.hidden = !resting;
      if (resting) position(packet, track.getPointAtLength(distances[resting]));
    };
    if (!destination || motion.matches) {
      settle();
      return;
    }
    const end = distances[destination];
    const startTime = performance.now();
    const duration = Math.min(1000, Math.max(330, Math.abs(end - start) * 1.6));
    packet.hidden = false;
    position(packet, track.getPointAtLength(start));
    function animate(now) {
      const fraction = Math.min(1, (now - startTime) / duration);
      position(packet, track.getPointAtLength(start + (end - start) * fraction));
      if (fraction < 1) frame = requestAnimationFrame(animate);
      else settle();
    }
    frame = requestAnimationFrame(animate);
  }

  function list(container, items, empty, makeItem, ordered = false) {
    const element = document.createElement(items.length ? (ordered ? 'ol' : 'ul') : 'p');
    if (items.length) element.append(...items.map(makeItem));
    else {
      element.className = 'empty';
      element.textContent = empty;
    }
    byId(container).replaceChildren(element);
  }

  function logText(event) {
    return copy.log[event.type](event.lead?.id);
  }

  byId('audit-title').textContent = english ? 'Match by lead ID' : 'Сверка по ID';
  byId('audit-export').textContent = english ? 'Download CSV' : 'Скачать CSV';
  function renderAudit() {
    const ids = new Set(state.alerts);
    const report = auditDelivery({
      submissions: [...state.deals, ...state.queue].map(({id}) => ({id, channel: 'site', source: 'demo'})),
      deals: state.deals.map(({id, contactId}) => ({id, submissionId: id, contactId})),
      notifications: state.deals.filter(d => ids.has(d.id)).map(({id, contactId}) => ({dealId: id, submissionId: id, contactId})),
    });
    const counts = report.sources[0];
    const issues = report.exceptions.map(r => '#' + r.id + ' ' + (r.status === 'missing_deal'
      ? (english ? 'missing deal' : 'нет сделки') : (english ? 'missing alert' : 'нет сообщения')));
    byId('audit-result').textContent = !counts ? (english ? 'Send a test lead to start.' : 'Отправьте пробную заявку.')
      : (english ? 'Delivered ' : 'Доставлено ') + counts.delivered + ' / ' + counts.received +
        (issues.length ? ' · ' + issues.join(', ') : (english ? ' · All matched' : ' · Всё совпало'));
    const download = byId('audit-export');
    download.disabled = !counts;
    download.onclick = () => {
      const file = new Blob([deliveryCsv(report)], {type: 'text/csv;charset=utf-8'});
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = 'delivery-demo.csv';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    };
  }

  function render() {
    renderAudit();
    byId('crm-switch').setAttribute('aria-checked', state.crmOnline);
    byId('alert-switch').setAttribute('aria-checked', state.alertOnline);
    byId('crm-state').textContent = state.crmOnline ? copy.crmUp : copy.crmDown;
    byId('alert-state').textContent = state.alertOnline ? copy.alertUp : copy.alertDown;
    byId('prompt').textContent = state.crmOnline
      ? (state.deals.length ? copy.deliveryCount + ': ' + state.deals.length + '. ' + copy.tryResend : copy.tryOutage)
      : (state.queue.length ? copy.queueCount + ': ' + state.queue.length + '. ' + copy.tryRecovery : copy.trySend);
    byId('resend').disabled = !state.lastLead;
    byId('queue-count').textContent = copy.queueCount + ': ' + state.queue.length;
    byId('alert-count').textContent = copy.alertCount + ': ' + state.alertQueue.length;
    byId('delivery-count').textContent = copy.deliveryCount + ': ' + state.deals.length;
    byId('delivery-count').hidden = !state.deals.length;
    byId('deal-count').textContent = state.deals.length;
    list('deals', [...state.deals].reverse(), copy.noDeals, deal => {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = deal.name + ' · ' + (english ? '#' : '№') + deal.id;
      const service = document.createElement('span');
      service.textContent = copy.services[deal.service];
      const status = document.createElement('span');
      const sent = state.alerts.includes(deal.id);
      status.className = 'tag ' + (sent ? 'delivered' : 'waiting');
      status.textContent = sent ? copy.alertSent : copy.alertWaiting;
      item.append(title, service, status);
      return item;
    });
    list('events', state.events, copy.noEvents, event => {
      const item = document.createElement('li');
      item.textContent = logText(event);
      return item;
    }, true);
    drawRoute();
  }

  function dispatch(action) {
    const previous = state;
    state = model.transition(state, action);
    render();
    const event = state.events[0];
    byId('announcement').textContent = (event ? logText(event) : copy.resetDone)
      + ' ' + byId('queue-count').textContent + '. ' + copy.deals + ': ' + state.deals.length + '.';
    if (action.type === 'send') {
      movePacket(state.crmOnline ? (state.alertOnline ? 'manager' : 'crm') : 'queue');
    } else if (action.type === 'resend') {
      movePacket('n8n');
    } else if (action.type === 'toggleCrm' && previous.queue.length && state.crmOnline) {
      movePacket(state.alertOnline ? 'manager' : 'crm', distances.n8n);
    } else if (action.type === 'toggleAlert' && previous.alertQueue.length && state.alertOnline) {
      movePacket('manager', distances.crm);
    } else {
      movePacket();
    }
  }

  byId('lead-form').addEventListener('submit', event => {
    event.preventDefault();
    dispatch({ type: 'send', lead: {
      name: byId('name').value, phone: byId('phone').value, service: byId('service').value
    } });
  });
  byId('resend').addEventListener('click', () => dispatch({ type: 'resend' }));
  byId('crm-switch').addEventListener('click', () => dispatch({ type: 'toggleCrm' }));
  byId('alert-switch').addEventListener('click', () => dispatch({ type: 'toggleAlert' }));
  byId('another').addEventListener('click', () => {
    person = (person + 1) % copy.names.length;
    fillForm();
    byId('announcement').textContent = copy.newLead + ': ' + copy.names[person] + '.';
  });
  byId('reset').addEventListener('click', () => {
    person = 0;
    fillForm();
    dispatch({ type: 'reset' });
  });
  fillForm();
  render();
  new ResizeObserver(() => {
    drawRoute();
    movePacket();
  }).observe(map);
  document.fonts.ready.then(() => {
    drawRoute();
    movePacket();
  });
}
