import test from 'node:test'; import assert from 'node:assert/strict'; import { classify } from '../src/health.mjs';
test('classifies 2xx and 5xx responses', () => { assert.equal(classify({ status: 204, durationMs: 20 }).status, 'healthy'); assert.equal(classify({ status: 503, durationMs: 120 }).status, 'degraded'); });
