import { ArrowUpRight, Check, CircleAlert, Globe2, Info, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

/** scope = category label for breakdown indicators, null for system-level indicators. */
export function ScopeBadge({ scope }: { scope?: string | null | undefined }) {
  if (scope === undefined) return null;
  const tip = scope === null ? 'Indikator ini mengukur performa sistem secara keseluruhan dan tidak dibagi berdasarkan jenis rujukan.' : 'Nilai indikator mengikuti kategori jenis rujukan yang dipilih.';
  return <TooltipProvider delayDuration={200}><Tooltip><TooltipTrigger asChild><span className="scope-info" role="note" tabIndex={0} onClick={e => e.stopPropagation()}>Data: {scope ?? 'Tingkat Sistem'}<Info size={13} /></span></TooltipTrigger><TooltipContent>{tip}</TooltipContent></Tooltip></TooltipProvider>;
}
import { type Indicator, meetsTarget, numberLabel, targetLabel } from './rbkp-data';
import { useCountUp } from './use-count-up';

export type CardVariant = 'experiment' | 'compact' | 'classic';
/** Change to 'classic' to restore the previous indicator card layout by default. */
/** Label cakupan "Data: …" di kartu disembunyikan; set true untuk menampilkan lagi. */
const SHOW_SCOPE_INFO = false;
export const DEFAULT_CARD_VARIANT: CardVariant = 'experiment';

export function Sparkline({ indicator, good, experiment = false }: { indicator: Indicator; good: boolean; experiment?: boolean }) {
  const color = experiment
    ? good ? 'var(--indicator-experiment-success-line)' : 'var(--indicator-experiment-error-line)'
    : good ? 'var(--success)' : 'var(--chart-4)';
  const id = `${experiment ? 'experiment-spark' : 'spark'}-${indicator.id}`;
  return <div className="sparkline" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><AreaChart data={indicator.series.map(v => ({ v }))} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.45} /><stop offset="100%" stopColor={color} stopOpacity={0} /></linearGradient></defs><Area isAnimationActive={false} dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} /></AreaChart></ResponsiveContainer></div>;
}

export function IndicatorCardExperiment({ indicator: i, onOpen, scope }: { indicator: Indicator; onOpen: () => void; scope?: string | null | undefined }) {
  const good = meetsTarget(i);
  const { ref, display } = useCountUp<HTMLSpanElement>(i.value);
  return <Button variant="ghost" className="indicator-experiment" onClick={onOpen} aria-label={`Detail ${i.label}`}>
    <span className="experiment-top"><span className="experiment-title">{i.label}</span><ArrowUpRight size={15} className="experiment-arrow" /></span>
    <span className="experiment-value-row"><span className="experiment-value" ref={ref}><span aria-hidden="true">{numberLabel(display)}</span><span className="sr-only">{numberLabel(i.value)}</span><small>{i.unit}</small></span><Sparkline indicator={i} good={good} experiment /></span>
    <span className="experiment-target">Target {targetLabel(i)}</span>
    <span className="card-foot"><span className={`experiment-status ${good ? 'good' : 'bad'}`}>{good ? <Check size={12} /> : <CircleAlert size={12} />}{good ? 'Tercapai' : 'Belum Tercapai'}</span>{SHOW_SCOPE_INFO && <ScopeBadge scope={scope} />}</span>
  </Button>;
}

export function IndicatorCardCompact({ indicator: i, onOpen, scope }: { indicator: Indicator; onOpen: () => void; scope?: string | null | undefined }) {
  const good = meetsTarget(i);
  const { ref, display } = useCountUp<HTMLSpanElement>(i.value);
  return <Button variant="ghost" className="compact-card" onClick={onOpen} aria-label={`Detail ${i.label}`}>
    <div className="compact-top"><span><TrendingUp size={13} />{i.category}</span><ArrowUpRight size={14} /></div>
    <h3>{i.label}</h3>
    <div className="compact-value-row"><span className="compact-value" ref={ref}><span aria-hidden="true">{numberLabel(display)}</span><span className="sr-only">{numberLabel(i.value)}</span><small>{i.unit}</small></span><Sparkline indicator={i} good={good} /></div>
    <span className="compact-target">Target {targetLabel(i)}</span>
    <span className="card-foot"><span className={`compact-status ${good ? 'good' : 'warn'}`}>{good ? <Check size={12} /> : <CircleAlert size={12} />}{good ? 'Tercapai' : 'Belum Tercapai'}</span>{SHOW_SCOPE_INFO && <ScopeBadge scope={scope} />}</span>
  </Button>;
}

export function IndicatorCardClassic({ indicator: i, scoped, icon: Icon, onOpen, scope }: { indicator: Indicator; scoped: boolean; icon: typeof Globe2; onOpen: () => void; scope?: string | null | undefined }) {
  const good = meetsTarget(i); const improvement = i.direction === 'min' ? i.value - i.previous : i.previous - i.value;
  return <Button variant="ghost" className="indicator-card" onClick={onOpen} aria-label={`Detail ${i.label}`}><div className="indicator-top"><span><Icon size={13} />{i.category}</span><ArrowUpRight size={14} /></div><h3>{i.label}</h3><div className="indicator-value">{numberLabel(i.value)}<small>{i.unit}</small></div><div className="indicator-target"><span>Target {targetLabel(i)}</span><span className={good ? 'status-good' : 'status-warn'}>{good ? <Check size={10} /> : <CircleAlert size={10} />} {good ? 'Tercapai' : 'Belum tercapai'}</span></div><div className={`indicator-progress ${good ? '' : 'needs-attention'}`}><span style={{ width: `${Math.min(100, i.direction === 'min' ? i.value / i.target * 100 : i.target / i.value * 100)}%` }} /></div><p>{scope!==undefined?<ScopeBadge scope={scope}/>:i.system ? 'Sistem nasional' : scoped ? 'Segmen terpilih · ilustrasi' : i.volume}</p><div className="indicator-change"><span className={improvement >= 0 ? 'text-primary' : 'text-muted-foreground'}>{improvement === 0 ? 'Stabil' : `${improvement > 0 ? '↑' : '↓'} ${numberLabel(Math.abs(i.value - i.previous))} ${i.unit === '%' ? 'pp' : i.unit}`}</span><span>vs periode sebelumnya</span></div></Button>;
}
