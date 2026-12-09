import { describe, expect, it } from 'vitest';
import { playgroundCaseExpired, PLAYGROUND_CASE_TTL_MS, PLAYGROUND_SAMPLE_FILES } from './playground';

describe('playgroundCaseExpired', () => {
  it('returns false for a date in the future', () => {
    expect(playgroundCaseExpired(new Date(Date.now() + 1000))).toBe(false);
  });

  it('returns true for a date in the past', () => {
    expect(playgroundCaseExpired(new Date(Date.now() - 1000))).toBe(true);
  });

  it('matches the documented 24h TTL', () => {
    expect(PLAYGROUND_CASE_TTL_MS).toBe(24 * 60 * 60 * 1000);
  });
});

describe('PLAYGROUND_SAMPLE_FILES', () => {
  it('lists at least one fictitious sample file', () => {
    expect(PLAYGROUND_SAMPLE_FILES.length).toBeGreaterThan(0);
  });
});
