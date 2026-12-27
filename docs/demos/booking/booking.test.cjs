const test = require('node:test');
const assert = require('node:assert/strict');
const { DAYS, TIMES, SERVICES, createState, occupant, nearestFree, applyRequest } = require('./app.js');

const [day, nextDay] = DAYS;
const [morning, noon, afternoon, late] = TIMES;

function book(state, owner = 'anna', time = afternoon, service = SERVICES[0]) {
  return applyRequest(state, { action: 'book', owner, day, time, service });
}

function move(state, id, owner, targetDay, time) {
  return applyRequest(state, { action: 'move', id, owner, day: targetDay, time });
}

test('same-slot requests yield one booking and one conflict in either arrival order', async () => {
  for (const owners of [['anna', 'mark'], ['mark', 'anna']]) {
    let state = createState();
    const results = await Promise.all(owners.map((owner, index) => Promise.resolve().then(() => {
      const result = book(state, owner, afternoon, SERVICES[index]);
      state = result.state;
      return result.status;
    })));
    assert.deepEqual(results, [201, 409]);
    assert.equal(state.bookings.length, 1);
    assert.equal(occupant(state, day, afternoon).owner, owners[0]);
    assert.deepEqual(nearestFree(state, day, afternoon), [noon, late]);
    assert.equal(state.reminders.length, 2);
  }
});

test('moving frees the old slot and replaces the two queued reminders', () => {
  const original = book(createState());
  const moved = move(original.state, original.booking.id, 'anna', nextDay, noon);
  assert.equal(moved.status, 200);
  assert.equal(occupant(moved.state, day, afternoon), undefined);
  assert.equal(occupant(moved.state, nextDay, noon), moved.booking);
  assert.equal(occupant(original.state, day, afternoon), original.booking);
  assert.equal(moved.booking.service, original.booking.service);
  assert.deepEqual(moved.state.reminders, [24, 2].map(hoursBefore => ({
    bookingId: moved.booking.id, hoursBefore,
  })));
  assert.equal(book(moved.state, 'mark').status, 201);
});

test('a failed move keeps both slots and their reminders intact', () => {
  const original = book(createState());
  const second = book(original.state, 'mark', morning);
  const failed = move(second.state, original.booking.id, 'anna', day, morning);
  assert.equal(failed.status, 409);
  assert.equal(failed.state, second.state);
  assert.equal(occupant(failed.state, day, afternoon), original.booking);
  assert.equal(occupant(failed.state, day, morning), second.booking);
});

test('a client cannot move or cancel another client’s booking', () => {
  const original = book(createState());
  const id = original.booking.id;
  const moved = move(original.state, id, 'mark', nextDay, noon);
  const cancelled = applyRequest(original.state, { action: 'cancel', id, owner: 'mark' });
  assert.equal(moved.status, 404);
  assert.equal(cancelled.status, 404);
  assert.equal(moved.state, original.state);
  assert.equal(cancelled.state, original.state);
});

test('cancelling frees the slot and removes its reminders from the queue', () => {
  const original = book(createState());
  const cancelled = applyRequest(original.state, { action: 'cancel', id: original.booking.id, owner: 'anna' });
  assert.equal(cancelled.status, 200);
  assert.equal(occupant(cancelled.state, day, afternoon), undefined);
  assert.equal(cancelled.state.reminders.length, 0);
  assert.equal(book(cancelled.state, 'mark').status, 201);
});
