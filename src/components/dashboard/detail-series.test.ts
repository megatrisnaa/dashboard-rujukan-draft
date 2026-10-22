import { describe, it, expect } from 'vitest';
import { detailSeries, statusLabel } from './rbkp-data';

describe('detail indikator per jenis rujukan', () => {
  it('batas maksimum: durasi 21,8 ≤ 24 tercapai, 26,3 > 23 belum', () => {
    expect(detailSeries('duration', 'rawat-jalan', '2026', false)?.status).toBe('Tercapai');
    expect(detailSeries('duration', 'rawat-inap', '2026', false)?.status).toBe('Belum tercapai');
  });
  it('target minimum: kelompok layanan IGD 79,6 < 82 belum tercapai', () => {
    expect(detailSeries('service', 'igd', '2026', false)?.status).toBe('Belum tercapai');
  });
  it('target kosong → Target belum ditetapkan', () => {
    expect(statusLabel(10, null, 'min')).toBe('Target belum ditetapkan');
    expect(detailSeries('tracking', 'igd', '2026', false, { igd: null })?.status).toBe('Target belum ditetapkan');
  });
  it('indikator sistem tidak berubah per jenis rujukan', () => {
    expect(detailSeries('uptime', 'igd', '2026', false)?.value).toBe(detailSeries('uptime', 'all', '2026', false)?.value);
  });
});
