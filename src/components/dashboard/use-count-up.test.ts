import { describe, expect, it } from 'vitest';
import { countUpSteps } from './use-count-up';

describe('countUpSteps', () => {
  it('85 increments by 10 and ends exactly at 85', () => {
    expect(countUpSteps(85)).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 85]);
  });
  it('decimal 96.8 ends at 96.8 without overshoot', () => {
    const s = countUpSteps(96.8);
    expect(s.at(-1)).toBe(96.8);
    expect(Math.max(...s)).toBe(96.8);
  });
  it('values under 10 end exactly at value', () => {
    const s = countUpSteps(1.6);
    expect(s.at(-1)).toBe(1.6);
    expect(Math.max(...s)).toBe(1.6);
  });
});
