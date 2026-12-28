(function (root, factory) {
  const store = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = store;
  } else {
    root.BookingStore = store;
    startDemo(store);
  }
})(globalThis, function () {
  'use strict';

  // Today and the next two days in the visitor's calendar.
  const DAYS = Object.freeze([0, 1, 2].map(offset => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  }));
  const TIMES = Object.freeze(['10:00', '12:00', '14:00', '16:00']);
  const SERVICES = Object.freeze(['diagnosis', 'maintenance', 'setup']);
  const CLIENTS = Object.freeze(['anna', 'mark']);

  function createState() {
    return { bookings: [], reminders: [], nextId: 1 };
  }

  function occupant(state, day, time) {
    return state.bookings.find(booking => booking.day === day && booking.time === time);
  }

  function nearestFree(state, day, time) {
    const index = TIMES.indexOf(time);
    return TIMES.filter(slot => !occupant(state, day, slot))
      .sort((a, b) => Math.abs(TIMES.indexOf(a) - index) - Math.abs(TIMES.indexOf(b) - index))
      .slice(0, 2);
  }

  function applyRequest(state, request) {
    const { action, owner, id, day, time, service } = request;
    if (!CLIENTS.includes(owner) || !['book', 'move', 'cancel'].includes(action)) {
      return { state, status: 400 };
    }

    const previous = action === 'book' ? undefined
      : state.bookings.find(booking => booking.id === id && booking.owner === owner);
    if (action !== 'book' && !previous) return { state, status: 404 };

    const remaining = state.bookings.filter(booking => booking !== previous);
    const reminders = state.reminders.filter(entry => entry.bookingId !== previous?.id);
    if (action === 'cancel') {
      return { state: { ...state, bookings: remaining, reminders }, status: 200, booking: previous };
    }

    if (!DAYS.includes(day) || !TIMES.includes(time) || (action === 'book' && !SERVICES.includes(service))) {
      return { state, status: 400 };
    }
    if (action === 'move' && previous.day === day && previous.time === time) {
      return { state, status: 400 };
    }
    // The active slot is shared across all services, just as in the SQLite index.
    if (occupant(state, day, time)) return { state, status: 409 };

    const booking = { id: state.nextId, owner, day, time, service: action === 'move' ? previous.service : service };
    return {
      state: {
        bookings: [...remaining, booking],
        reminders: [...reminders, ...[24, 2].map(hoursBefore => ({ bookingId: booking.id, hoursBefore }))],
        nextId: state.nextId + 1,
      },
      status: action === 'book' ? 201 : 200,
      booking,
    };
  }

  return { DAYS, TIMES, SERVICES, CLIENTS, createState, occupant, nearestFree, applyRequest };
});

function startDemo(store) {
  'use strict';

  const copy = {
    ru: {
      heading: ['Двое нажали.', 'Записался один.'],
      note: 'Упрощённая модель в браузере на вымышленных данных. В проекте то же правило держит SQLite.',
      back: 'Портфолио', code: 'Код', language: 'Язык', race: 'Запросить одно время вдвоём',
      again: 'Сбросить и повторить', waiting: 'Запрашиваем время…', both: 'Оба клиента запросят',
      raceResult: (winner, loser) => `${winner}: запись есть. ${loser}: время занято.`,
      activity: 'Журнал событий', empty: 'Здесь появятся результаты запросов.', reset: 'Сбросить',
      clients: { anna: 'Анна', mark: 'Марк' },
      services: { diagnosis: 'Диагностика', maintenance: 'Обслуживание', setup: 'Настройка' },
      service: 'Услуга', days: 'День', times: 'Время', free: 'Свободно', taken: 'Занято', mine: 'Ваше время',
      book: 'Записаться', move: 'Перенести', cancel: 'Отменить', save: 'Подтвердить перенос',
      keep: 'Оставить как есть', pick: 'Выберите день и время.', pickMove: 'Выберите новое время.',
      booked: 'Вы записаны', moved: 'Запись перенесена', cancelled: 'Запись отменена',
      reminder: 'Напоминания в очереди', conflict: 'Это время только что заняли',
      alternatives: 'Ближайшее свободное время', noAlternatives: 'Выберите другой день.',
      error: 'Запрос не выполнен. Попробуйте снова.',
      log: (date, name, result, status) => `${date}, ${name}: ${result} (${status})`,
      logBooked: 'запись подтверждена', logTaken: 'время уже занято',
      logMoved: 'запись перенесена', logCancelled: 'запись отменена', logError: 'запрос отклонён',
    },
    en: {
      heading: ['Two people tap.', 'One gets the slot.'],
      note: 'A simplified in-browser model with invented data. In the project, SQLite enforces the same rule.',
      back: 'Portfolio', code: 'Code', language: 'Language', race: 'Request the same slot together',
      again: 'Reset and try again', waiting: 'Requesting the slot…', both: 'Both clients will request',
      raceResult: (winner, loser) => `${winner}: booked. ${loser}: slot taken.`,
      activity: 'Event log', empty: 'Request results will appear here.', reset: 'Reset',
      clients: { anna: 'Anna', mark: 'Mark' },
      services: { diagnosis: 'Diagnostics', maintenance: 'Maintenance', setup: 'Setup' },
      service: 'Service', days: 'Day', times: 'Time', free: 'Free', taken: 'Taken', mine: 'Your slot',
      book: 'Book', move: 'Move', cancel: 'Cancel', save: 'Confirm move',
      keep: 'Keep current booking', pick: 'Choose a day and time.', pickMove: 'Choose a new time.',
      booked: 'You’re booked', moved: 'Booking moved', cancelled: 'Booking cancelled',
      reminder: 'Reminders queued', conflict: 'That slot was just taken',
      alternatives: 'Nearest free times', noAlternatives: 'Choose another day.',
      error: 'The request failed. Try again.',
      log: (date, name, result, status) => `${date}, ${name}: ${result} (${status})`,
      logBooked: 'booked', logTaken: 'already taken',
      logMoved: 'booking moved', logCancelled: 'booking cancelled', logError: 'request declined',
    },
  };
  const lang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru';
  const t = copy[lang];
  const formatDate = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'ru-RU', {
    day: 'numeric', month: 'short', timeZone: 'UTC',
  });
  const dateLabel = day => formatDate.format(new Date(day));
  const slotLabel = (day, time) => `${dateLabel(day)}, ${time}`;
  const $ = id => document.getElementById(id);
  const raceDay = store.DAYS[1];
  const raceTime = store.TIMES[2];
  let state = store.createState();
  let racing = false;
  let run = 0;
  let raceResult = '';

  document.documentElement.lang = lang;
  document.title = t.heading.join(' ');
  const headingLines = $('title').querySelectorAll('span');
  headingLines.forEach((line, index) => { line.textContent = t.heading[index]; });
  $('note').textContent = t.note;
  $('back').textContent = `← ${t.back}`;
  $('back').href = `../../index.html?lang=${lang}`;
  $('code').textContent = t.code;
  $('language').setAttribute('aria-label', t.language);
  $('language').querySelector('[aria-current]').removeAttribute('aria-current');
  $('language').querySelector(`[lang=${lang}]`).setAttribute('aria-current', 'page');
  $('activity-title').textContent = t.activity;
  $('empty-log').textContent = t.empty;
  $('reset').textContent = t.reset;

  function initialView() {
    return { day: raceDay, time: raceTime, service: store.SERVICES[0], moving: false, result: null };
  }

  const phones = store.CLIENTS.map(owner => {
    const node = $('phone').content.firstElementChild.cloneNode(true);
    const part = name => node.querySelector(`.${name}`);
    const heading = part('client');
    heading.textContent = t.clients[owner];
    heading.id = `client-${owner}`;
    node.setAttribute('aria-labelledby', heading.id);
    part('service-label').textContent = t.service;

    const phone = {
      owner, view: initialView(), services: part('services'), result: part('result'),
      alternatives: part('alternatives'), apply: part('apply'), change: part('change'), cancel: part('cancel'),
    };
    phone.services.replaceChildren(...store.SERVICES.map(service => new Option(t.services[service], service)));
    phone.services.addEventListener('change', () => { phone.view.service = phone.services.value; });
    phone.alternatives.setAttribute('aria-label', t.alternatives);

    const days = part('days');
    days.setAttribute('aria-label', t.days);
    phone.days = store.DAYS.map(day => {
      const button = makeButton(dateLabel(day), () => {
        Object.assign(phone.view, { day, time: null, result: null });
        render();
      });
      days.append(button);
      return button;
    });

    const slots = part('slots');
    slots.setAttribute('aria-label', t.times);
    phone.slots = store.TIMES.map(time => {
      const button = makeButton('', () => {
        Object.assign(phone.view, { time, result: null });
        render();
      });
      const label = document.createElement('strong');
      const status = document.createElement('small');
      label.textContent = time;
      button.className = 'slot';
      button.append(label, status);
      slots.append(button);
      return { button, status };
    });

    phone.apply.addEventListener('click', () => submit(phone, phone.view.moving ? 'move' : 'book'));
    phone.change.addEventListener('click', () => {
      const booking = activeBooking(phone);
      Object.assign(phone.view, { day: booking.day, time: null, moving: true, result: null });
      render();
      phone.days[store.DAYS.indexOf(booking.day)].focus();
    });
    phone.cancel.addEventListener('click', () => {
      if (phone.view.moving) {
        const booking = activeBooking(phone);
        Object.assign(phone.view, { day: booking.day, time: booking.time, moving: false, result: null });
        render();
        phone.change.focus();
      } else {
        submit(phone, 'cancel');
      }
    });
    $('phones').append(node);
    return phone;
  });

  function makeButton(label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
  }

  function activeBooking(phone) {
    return state.bookings.find(booking => booking.owner === phone.owner);
  }

  function setResult(node, stateName, title, detail = '') {
    if (node.dataset.state === stateName && node.firstChild?.textContent === title &&
        (node.lastChild === node.firstChild ? '' : node.lastChild?.textContent) === detail) return;
    node.dataset.state = stateName;
    const main = document.createElement('strong');
    main.textContent = title;
    node.replaceChildren(main);
    if (detail) {
      const text = document.createElement('span');
      text.textContent = detail;
      node.append(text);
    }
  }

  function renderPhone(phone) {
    const { view } = phone;
    const booking = activeBooking(phone);
    const choosing = !booking || view.moving;
    const blocked = view.time && store.occupant(state, view.day, view.time);
    const conflict = view.result === 'conflict' && blocked;
    phone.services.value = view.service;
    phone.services.disabled = !!booking || racing;
    phone.days.forEach((button, index) => {
      button.disabled = racing;
      button.setAttribute('aria-pressed', String(store.DAYS[index] === view.day));
    });
    phone.slots.forEach(({ button, status }, index) => {
      const time = store.TIMES[index];
      const occupied = store.occupant(state, view.day, time);
      const kind = occupied ? (occupied.owner === phone.owner ? 'mine' : 'taken') : 'free';
      button.dataset.state = kind;
      status.textContent = t[kind];
      button.disabled = !choosing || racing || !!occupied;
      button.setAttribute('aria-pressed', String(choosing && !occupied && time === view.time));
    });

    const alternatives = conflict ? store.nearestFree(state, view.day, view.time) : [];
    if (alternatives.join('|') !== phone.alternatives.dataset.times) {
      phone.alternatives.dataset.times = alternatives.join('|');
      phone.alternatives.replaceChildren(...alternatives.map(time => {
        const action = view.moving ? 'move' : 'book';
        const button = makeButton(time, () => {
          view.time = time;
          submit(phone, action);
        });
        button.setAttribute('aria-label', `${t[action]} ${time}`);
        return button;
      }));
    }
    phone.alternatives.hidden = !alternatives.length;
    for (const button of phone.alternatives.children) button.disabled = racing;

    if (conflict) {
      setResult(phone.result, 'conflict', t.conflict, alternatives.length ? t.alternatives : t.noAlternatives);
    } else if (view.result === 'error') {
      setResult(phone.result, 'conflict', t.error);
    } else if (view.result === 'waiting') {
      setResult(phone.result, 'idle', t.waiting, slotLabel(view.day, view.time));
    } else if (view.moving) {
      setResult(phone.result, 'idle', t.pickMove, slotLabel(booking.day, booking.time));
    } else if (booking) {
      setResult(phone.result, 'success', view.result === 'moved' ? t.moved : t.booked,
        `${slotLabel(booking.day, booking.time)} · ${t.reminder}`);
    } else {
      setResult(phone.result, 'idle', view.result === 'cancelled' ? t.cancelled : t.pick);
    }

    phone.apply.hidden = !choosing || alternatives.length > 0;
    phone.apply.disabled = racing || !view.time || !!blocked;
    phone.apply.textContent = view.moving ? t.save : t.book;
    phone.change.hidden = choosing;
    phone.change.disabled = racing;
    phone.change.textContent = t.move;
    phone.cancel.hidden = !booking;
    phone.cancel.disabled = racing;
    phone.cancel.textContent = view.moving ? t.keep : t.cancel;
  }

  function render() {
    phones.forEach(renderPhone);
    $('race').textContent = racing ? t.waiting : state.bookings.length ? t.again : t.race;
    $('race').setAttribute('aria-disabled', String(racing));
    const target = raceResult || `${t.both} ${slotLabel(raceDay, raceTime)}`;
    if ($('race-target').textContent !== target) $('race-target').textContent = target;
    $('empty-log').hidden = $('events').childElementCount > 0;
  }

  function submit(phone, action, fromRace = false) {
    if (racing && !fromRace) return;
    if (!fromRace) raceResult = '';
    const { view, owner } = phone;
    const current = activeBooking(phone);
    const request = { action, owner, id: current?.id, day: view.day, time: view.time, service: view.service };
    const { state: nextState, status, booking } = store.applyRequest(state, request);
    state = nextState;
    let outcome;
    if (status === 409) {
      view.result = 'conflict';
      outcome = t.logTaken;
    } else if (status >= 400) {
      view.result = 'error';
      outcome = t.logError;
    } else if (action === 'cancel') {
      Object.assign(view, { day: booking.day, time: booking.time, result: 'cancelled' });
      outcome = t.logCancelled;
    } else {
      Object.assign(view, { moving: false, result: action === 'move' ? 'moved' : 'booked' });
      outcome = action === 'move' ? t.logMoved : t.logBooked;
    }

    const slot = booking || request;
    const event = document.createElement('li');
    event.textContent = t.log(slotLabel(slot.day, slot.time), t.clients[owner], outcome, status);
    const events = $('events');
    if (events.childElementCount === 6) events.firstElementChild.remove();
    events.append(event);
    render();
    if (!fromRace && status < 400) (action === 'cancel' ? phone.apply : phone.change).focus();
  }

  function reset() {
    run += 1;
    state = store.createState();
    racing = false;
    raceResult = '';
    phones.forEach(phone => { phone.view = initialView(); });
    $('events').replaceChildren();
    render();
  }

  $('reset').addEventListener('click', reset);
  $('race').addEventListener('click', async () => {
    if (racing) return;
    if (state.bookings.length) reset();
    const currentRun = ++run;
    racing = true;
    phones.forEach(phone => {
      phone.view = { ...initialView(), service: phone.view.service, result: 'waiting' };
    });
    render();

    // Sample distinct delays. Each timer submits to the current shared state when it fires.
    const firstDelay = Math.floor(Math.random() * 160);
    const secondDraw = Math.floor(Math.random() * 159);
    const secondDelay = secondDraw >= firstDelay ? secondDraw + 1 : secondDraw;
    await Promise.all(phones.map((phone, index) => new Promise(resolve => {
      setTimeout(() => {
        if (currentRun === run) submit(phone, 'book', true);
        resolve();
      }, 90 + [firstDelay, secondDelay][index]);
    })));

    if (currentRun === run) {
      racing = false;
      const [winner] = state.bookings;
      const loser = phones.find(phone => phone.owner !== winner.owner);
      raceResult = t.raceResult(t.clients[winner.owner], t.clients[loser.owner]);
      render();
    }
  });

  render();
}
