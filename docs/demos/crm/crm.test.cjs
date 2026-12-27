const { test } = require('node:test');
const assert = require('node:assert/strict');
const { initialState, transition } = require('./app.js');

const lead = { name: 'Maya Vale', phone: '+1 202 555 0131', service: 0 };
const act = (state, type, fields = {}) => transition(state, { type, ...fields });
const send = (state, fields = {}) => act(state, 'send', { lead: { ...lead, ...fields } });

test('an outage queues a lead without creating a deal or alert', () => {
  const offline = act(initialState(), 'toggleCrm');
  const queued = send(offline);
  assert.equal(queued.queue.length, 1);
  assert.equal(queued.queue[0].id, queued.lastLead.id);
  assert.equal(queued.deals.length, 0);
  assert.equal(queued.alerts.length, 0);
  assert.equal(offline.queue.length, 0);
});

test('recovery delivers all waiting leads once, even after another outage', () => {
  const offline = act(initialState(), 'toggleCrm');
  const waiting = send(send(offline), { service: 1 });
  const recovered = act(waiting, 'toggleCrm');
  const recoveredAgain = act(act(recovered, 'toggleCrm'), 'toggleCrm');
  assert.deepEqual(recoveredAgain.queue, []);
  assert.deepEqual(recoveredAgain.deals.map(deal => deal.id), [1, 2]);
  assert.deepEqual(recoveredAgain.alerts, [1, 2]);
});

test('a resend adds neither a second queue entry nor a second deal or alert', () => {
  const waiting = act(send(act(initialState(), 'toggleCrm')), 'resend');
  assert.equal(waiting.queue.length, 1);
  const repeated = act(act(waiting, 'toggleCrm'), 'resend');
  assert.equal(repeated.deals.length, 1);
  assert.equal(repeated.alerts.length, 1);
});

test('new leads with differently formatted fictional phones share a contact', () => {
  const state = send(send(initialState()), { phone: '+1 (202) 555-0131', service: 1 });
  assert.equal(state.contacts.length, 1);
  assert.equal(state.contacts[0].phone, '12025550131');
  assert.equal(state.deals.length, 2);
  assert.equal(state.deals[0].contactId, state.deals[1].contactId);
});

test('an alert failure leaves one deal and recovers independently of CRM', () => {
  const partial = act(send(act(initialState(), 'toggleAlert')), 'resend');
  assert.equal(partial.deals.length, 1);
  assert.equal(partial.alertQueue.length, 1);
  assert.deepEqual(partial.alerts, []);
  const recovered = act(act(partial, 'toggleCrm'), 'toggleAlert');
  assert.equal(recovered.crmOnline, false);
  assert.equal(recovered.deals.length, 1);
  assert.deepEqual(recovered.queue, []);
  assert.deepEqual(recovered.alertQueue, []);
  assert.deepEqual(recovered.alerts, [partial.deals[0].id]);
});
