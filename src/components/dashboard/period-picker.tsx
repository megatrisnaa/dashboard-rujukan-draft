import { useState } from 'react';
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { type PeriodMode, type PeriodSelection, formatDate, formatRange, periodRange, slotLabels, switchMode } from './period-range';

export function PeriodPicker({ value, onApply }: { value: PeriodSelection; onApply: (v: PeriodSelection) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const { start, end } = periodRange(draft);
  const toggle = (o: boolean) => { if (o) setDraft(value); setOpen(o); };
  return (
    <div className="filter-field">
      <Popover open={open} onOpenChange={toggle}>
        <PopoverTrigger asChild>
          <Button variant="outline" className={`filter-trigger period-trigger${open ? ' is-open' : ''}`} aria-label="Periode pelaporan">
            <CalendarDays className="text-muted-foreground" /><span>{formatRange(value)}</span><ChevronDown className="period-chevron" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="period-panel pointer-events-auto">
          <div className="period-body">
            <div className="period-modes" role="radiogroup" aria-label="Lama periode">
              {(['1', '3', '6'] as PeriodMode[]).map(m => (
                <button key={m} type="button" role="radio" aria-checked={draft.mode === m} className={draft.mode === m ? 'active' : ''} onClick={() => setDraft(switchMode(draft, m))}>
                  {m} bulan{draft.mode === m && <Check size={16} />}
                </button>
              ))}
            </div>
            <div className="period-main">
              <div className="period-dates">
                <div><span>Tanggal Mulai</span><div className="period-date"><CalendarDays size={16} />{formatDate(start)}</div></div>
                <div><span>Tanggal Selesai</span><div className="period-date"><CalendarDays size={16} />{formatDate(end)}</div></div>
              </div>
              <div className="period-grid-box">
                <div className="period-year"><strong>{draft.year}</strong><span>
                  <button type="button" aria-label="Tahun sebelumnya" onClick={() => setDraft({ ...draft, year: draft.year - 1 })}><ChevronLeft size={18} /></button>
                  <button type="button" aria-label="Tahun berikutnya" onClick={() => setDraft({ ...draft, year: draft.year + 1 })}><ChevronRight size={18} /></button>
                </span></div>
                <div className={`period-slots slots-${draft.mode}`}>
                  {slotLabels(draft.mode).map((l, i) => (
                    <button key={l} type="button" aria-pressed={draft.index === i} className={draft.index === i ? 'active' : ''} onClick={() => setDraft({ ...draft, index: i })}>{l}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="period-actions">
            <Button variant="outline" onClick={() => setOpen(false)}>Batalkan</Button>
            <Button onClick={() => { onApply(draft); setOpen(false); }}>Terapkan</Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
