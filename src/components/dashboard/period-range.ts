export type PeriodMode = '1' | '3' | '6' | '12';
export type PeriodSelection = { mode: PeriodMode; year: number; index: number };

export const DEFAULT_PERIOD: PeriodSelection = { mode: '1', year: 2026, index: 9 };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];

/** Number of selectable slots per year: months, quarters, semesters, or a full year. */
export const slotCount = (mode: PeriodMode) => 12 / Number(mode);
export const slotLabels = (mode: PeriodMode) =>
  mode === '1' ? MONTHS : mode === '3' ? ['Triwulan 1', 'Triwulan 2', 'Triwulan 3', 'Triwulan 4'] : mode === '6' ? ['Semester 1', 'Semester 2'] : ['1 Tahun'];

/** Calendar range for a selection; end is the last day of the final month. */
export function periodRange({ mode, year, index }: PeriodSelection) {
  const len = Number(mode);
  const start = new Date(year, index * len, 1);
  const end = new Date(year, index * len + len, 0);
  return { start, end };
}

/** Preserve the containing calendar slot when switching duration. */
export function switchMode(sel: PeriodSelection, mode: PeriodMode): PeriodSelection {
  const startMonth = sel.index * Number(sel.mode);
  return { mode, year: sel.year, index: Math.floor(startMonth / Number(mode)) };
}

export const formatDate = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
export const formatRange = (sel: PeriodSelection) => {
  const { start, end } = periodRange(sel);
  return `${formatDate(start)} - ${formatDate(end)}`;
};
export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
