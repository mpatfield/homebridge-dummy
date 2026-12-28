import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';

import { HOUR, MAX_TIMEOUT, Timeout } from '../src/timeout/timeout.js';

class TestTimeout extends Timeout {
  public start(callback: () => void, delay: number) {
    this.startTimer(callback, delay);
  }
}

const dependency = {} as ConstructorParameters<typeof Timeout>[0];

let delays: number[];
const realSetTimeout = globalThis.setTimeout;

beforeEach(() => {
  mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  delays = [];
  const mocked = globalThis.setTimeout;
  globalThis.setTimeout = ((fn: () => void, ms?: number) => {
    delays.push(ms ?? 0);
    return mocked(fn, ms);
  }) as typeof setTimeout;
});

afterEach(() => {
  globalThis.setTimeout = realSetTimeout;
  mock.timers.reset();
});

test('600 hours does not fire early and fires once at the end', () => {
  const timeout = new TestTimeout(dependency);
  let fired = 0;

  timeout.start(() => {
    fired++;
  }, 600 * HOUR);
  assert.ok(delays.every(ms => ms <= MAX_TIMEOUT));

  mock.timers.tick(599 * HOUR);
  assert.equal(fired, 0);

  mock.timers.tick(HOUR);
  assert.equal(fired, 1);

  mock.timers.tick(600 * HOUR);
  assert.equal(fired, 1);
});

test('cancel stops a long timer between steps', () => {
  const timeout = new TestTimeout(dependency);
  let fired = 0;

  timeout.start(() => {
    fired++;
  }, 600 * HOUR);
  mock.timers.tick(MAX_TIMEOUT);
  timeout.cancel();

  mock.timers.tick(600 * HOUR);
  assert.equal(fired, 0);
});

test('a short delay uses a single timer', () => {
  const timeout = new TestTimeout(dependency);
  let fired = 0;

  timeout.start(() => {
    fired++;
  }, 5 * HOUR);
  assert.deepEqual(delays, [5 * HOUR]);

  mock.timers.tick(5 * HOUR);
  assert.equal(fired, 1);
});
