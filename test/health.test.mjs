import test from 'node:test';
import assert from 'node:assert/strict';
import { classify } from '../src/health.mjs';

test('classifies HTTP status and latency at the default boundaries', () => {
  const cases = [
    { status: 200, durationMs: 999, want: 'healthy' },
    { status: 399, durationMs: 1_000, want: 'degraded' },
    { status: 200, durationMs: 4_999, want: 'degraded' },
    { status: 204, durationMs: 5_000, want: 'unhealthy' },
    { status: 503, durationMs: 20, want: 'degraded' },
    { status: 503, durationMs: 5_000, want: 'unhealthy' },
    { status: 404, durationMs: 20, want: 'unhealthy' },
  ];

  for (const { want, ...response } of cases) {
    assert.equal(classify(response).status, want, JSON.stringify(response));
  }
});

test('allows callers to configure latency thresholds', () => {
  assert.equal(
    classify({ status: 204, durationMs: 600 }, { degradedAfterMs: 500, unhealthyAfterMs: 2_000 }).status,
    'degraded',
  );
});

test('preserves response fields while adding the classification', () => {
  const response = { status: 204, durationMs: 20, url: 'https://example.test/health' };

  assert.deepEqual(classify(response), { ...response, status: 'healthy' });
});

test('rejects missing, negative, or non-finite response times', () => {
  for (const durationMs of [undefined, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => classify({ status: 200, durationMs }), TypeError);
  }
});

test('rejects invalid latency thresholds', () => {
  assert.throws(
    () => classify({ status: 200, durationMs: 10 }, { degradedAfterMs: 2_000, unhealthyAfterMs: 1_000 }),
    RangeError,
  );
});
