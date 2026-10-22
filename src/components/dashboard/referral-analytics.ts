import { getIndicators, type ReferralType } from './rbkp-data';

/** Illustrative volume shares, independent of geographic and period filters. */
export const referralVolumeFactors: Record<ReferralType, number> = {
  all: 1, 'rawat-jalan': 0.55, 'rawat-inap': 0.3, igd: 0.15,
};

export function getReferralOutput(period: string, scoped: boolean, type: ReferralType) {
  const data = getIndicators(period, scoped, type);
  const duration = data.find(i => i.id === 'duration');
  const transfers = data.find(i => i.id === 'transfers');
  return {
    duration: type === 'all' ? 24.4 : duration?.value ?? 24.4,
    transfers: type === 'all' ? 1.6 : transfers?.value ?? 1.6,
    durationTarget: duration?.target ?? 25,
    transfersTarget: transfers?.target ?? 2,
    durationSeries: type === 'all' ? undefined : duration?.series,
    transferSeries: type === 'all' ? undefined : transfers?.series,
  };
}

export function facilityOutput(value: number, aggregate: number, category: number) {
  return Number(Math.max(0, value + category - aggregate).toFixed(1));
}

export function summaryCsv(rows: (string | number)[][], type: ReferralType, label: string) {
  const quote = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
  return '\ufeff' + [['Indikator', 'Nilai', 'Unit', 'Target', 'Jenis rujukan'],
    ...rows.map(row => [...row, label])].map(row => row.map(quote).join(',')).join('\n');
}