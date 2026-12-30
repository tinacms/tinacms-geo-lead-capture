import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { leadOutcome } from './lead-outcome.mjs';

describe('leadOutcome', () => {
  it('treats a 2xx as sent', () => {
    assert.equal(leadOutcome(200, 0), 'sent');
  });

  it('keeps the gate open when rate-limited, however many rejections came first', () => {
    assert.equal(leadOutcome(429, 5), 'rate-limited');
  });

  it('offers a retry on the first rejection', () => {
    assert.equal(leadOutcome(400, 1), 'retry');
  });

  it('gives up on the second rejection instead of looping', () => {
    assert.equal(leadOutcome(400, 2), 'unsent');
  });

  it('reports server errors and network failures as unsent', () => {
    assert.equal(leadOutcome(500, 0), 'unsent');
    assert.equal(leadOutcome(0, 0), 'unsent');
  });
});
