import { describe, expect, it } from 'vitest';
import { DEFAULT_PERIOD, formatRange, periodRange, slotCount, switchMode } from './period-range';

describe('period range', () => {
  it('defaults to October 2026', () => {
    expect(formatRange(DEFAULT_PERIOD)).toBe('1 Okt 2026 - 31 Okt 2026');
  });
  it('Triwulan 3 2026 = 1 Jul – 30 Sep', () => {
    expect(formatRange({ mode: '3', year: 2026, index: 2 })).toBe('1 Jul 2026 - 30 Sep 2026');
  });
  it('Semester 1 = 1 Jan – 30 Jun', () => {
    expect(formatRange({ mode: '6', year: 2026, index: 0 })).toBe('1 Jan 2026 - 30 Jun 2026');
  });
  it('1 bulan Mei = 1 – 31 Mei', () => {
    expect(formatRange({ mode: '1', year: 2026, index: 4 })).toBe('1 Mei 2026 - 31 Mei 2026');
  });
  it('Februari 2028 has 29 days', () => {
    expect(periodRange({ mode: '1', year: 2028, index: 1 }).end.getDate()).toBe(29);
  });
  it('switching mode keeps the starting month', () => {
    expect(switchMode({ mode: '1', year: 2026, index: 7 }, '3')).toEqual({ mode: '3', year: 2026, index: 2 });
  });
  it('1 Tahun covers January 1 through December 31 of the selected year', () => {
    expect(formatRange({ mode: '12', year: 2026, index: 0 })).toBe('1 Jan 2026 - 31 Des 2026');
    expect(slotCount('12')).toBe(1);
  });
  it('switching from October to 1 Tahun selects the same calendar year', () => {
    expect(switchMode(DEFAULT_PERIOD, '12')).toEqual({ mode: '12', year: 2026, index: 0 });
  });
  it('1 Tahun includes all 366 days in a leap year', () => {
    const { start, end } = periodRange({ mode: '12', year: 2028, index: 0 });
    const days = (Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000 + 1;
    expect(days).toBe(366);
  });
});
