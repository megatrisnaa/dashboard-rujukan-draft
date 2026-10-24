import { describe, it, expect } from 'vitest';
import { krisIndicators, idrgIndicators } from './kris-idrg-data';
import { indicators, meetsTarget, targetLabel } from './rbkp-data';

describe('tanda target', () => {
  it('min → ≥, max → ≤', () => {
    expect(targetLabel(indicators.find(i => i.id === 'uptime')!)).toBe('≥ 99%');
    expect(targetLabel(indicators.find(i => i.id === 'mttr')!)).toBe('≤ 30 menit');
  });
  it('BOR KRIS rentang 80–85%', () => {
    const bor = krisIndicators.find(i => i.id === 'kris-bor')!;
    expect(targetLabel(bor)).toBe('80–85%');
    expect(meetsTarget({ ...bor, value: 82 })).toBe(true);
    expect(meetsTarget({ ...bor, value: 86 })).toBe(false);
    expect(meetsTarget({ ...bor, value: 79 })).toBe(false);
  });
  it('jumlah dan target dari lembar indikator', () => {
    expect(krisIndicators).toHaveLength(7);
    expect(idrgIndicators.map(i => targetLabel(i))).toEqual(['≥ 90%', '≥ 85%', '≥ 90%', '≤ 5%']);
  });
});
