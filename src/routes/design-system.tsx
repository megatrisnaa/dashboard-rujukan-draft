import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export const Route = createFileRoute('/design-system')({
  head: () => ({ meta: [
    { title: 'Design System | Dashboard Rujukan SATUSEHAT' },
    { name: 'description', content: 'Dokumentasi token warna, tipografi, dan komponen Dashboard Rujukan.' },
    { property: 'og:title', content: 'Design System | Dashboard Rujukan SATUSEHAT' },
    { property: 'og:description', content: 'Dokumentasi token warna, tipografi, dan komponen Dashboard Rujukan.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: DesignSystem,
});

const colors = ['background','foreground','card','primary','secondary','muted','muted-foreground','border','achievement-bg','tooltip','success','success-bg','warning','warning-bg','destructive','chart-1','chart-2','chart-3','chart-4','chart-5','indicator-experiment-success','indicator-experiment-success-bg','indicator-experiment-error','indicator-experiment-error-bg'];
const type: [string, string, string][] = [['Display L','display-l','800'],['Display S','display-s','700'],['Heading H1','h1','700'],['Heading H2','h2','700'],['Heading H3','h3','600'],['Heading H4','h4','600'],['Heading H5','h5','600'],['Heading H6','h6','600'],['Body L','body-l','400'],['Body','body','400'],['Body S','body-s','400'],['Caption','caption','400'],['Caption S','caption-s','400']];

function DesignSystem() {
  return <main className="ds-page">
    <div><Link to="/" className="footer-link">← Kembali ke dashboard</Link><h1>Design System</h1><p className="text-body-s text-muted-foreground">Token dan komponen yang dipakai Dashboard Rujukan. Nilai dibaca langsung dari variabel CSS proyek.</p></div>
    <section><h2>Warna</h2><div className="ds-grid">{colors.map(c => <div key={c} className="ds-swatch"><div style={{ background: `var(--${c})` }} /><span>--{c}</span></div>)}</div></section>
    <section><h2>Tipografi · Manrope</h2>{type.map(([n, k, w]) => <div key={k} className="ds-type"><code>{n} · --font-{k}</code><span style={{ fontSize: `var(--font-${k})`, lineHeight: `var(--lh-${k})`, fontWeight: Number(w), letterSpacing: k.startsWith('display') ? 'var(--ls-display)' : 0 }}>Rujukan RBKP</span></div>)}</section>
    <section><h2>Radius, border, elevasi</h2><div className="ds-row">{[['Kartu','var(--radius-card)'],['Tab detail','12px'],['Tooltip','8px'],['Pil','999px']].map(([n, r]) => <div key={n} style={{ borderRadius: r, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', background: 'var(--card)', padding: 16 }} className="text-caption">{n} · {r}</div>)}</div><p className="text-caption text-muted-foreground mt-2">Jarak: kelipatan 4px (4, 8, 12, 16, 20, 24, 32). Konten maksimal 1440px.</p></section>
    <section><h2>Komponen</h2><div className="ds-row"><Button>Unduh Data</Button><Button variant="outline">Reset</Button><Badge variant="secondary">Badge</Badge><span className="experiment-status good">Tercapai</span><span className="experiment-status bad">Belum Tercapai</span>
      <TooltipProvider><Tooltip><TooltipTrigger asChild><span className="scope-info" tabIndex={0}>Data: Tingkat Sistem ⓘ</span></TooltipTrigger><TooltipContent>Contoh tooltip dengan lebar maksimal 320px dan teks yang turun baris secara alami.</TooltipContent></Tooltip></TooltipProvider></div>
      <div className="mt-4" style={{ maxWidth: 600 }}><Tabs defaultValue="all"><TabsList className="detail-tabs">{['Semua Jenis Rujukan','Rawat Jalan','Rawat Inap','IGD'].map(t => <TabsTrigger key={t} value={t === 'Semua Jenis Rujukan' ? 'all' : t}>{t}</TabsTrigger>)}</TabsList></Tabs></div></section>
  </main>;
}
