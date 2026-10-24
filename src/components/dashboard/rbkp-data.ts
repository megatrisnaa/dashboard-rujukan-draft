import { months } from './data';

export type ReferralType = 'all' | 'rawat-jalan' | 'rawat-inap' | 'igd';
export type ReferralCategory = Exclude<ReferralType, 'all'>;
export type CategoryStats = { value: number; target: number; previous: number; series: number[] };
export const referralCategories: { value: ReferralCategory; label: string }[] = [
 { value: 'rawat-jalan', label: 'Rawat Jalan' },
 { value: 'rawat-inap', label: 'Rawat Inap' },
 { value: 'igd', label: 'IGD' },
];

export type Stage = 'Input' | 'Proses' | 'Output' | 'Struktur' | 'Kualitas' | 'Kapasitas' | 'Sistem';
export type Indicator = {
 id: string; stage: Stage; label: string; category: string; value: number; target: number;
 unit: '%' | 'menit' | 'hari' | 'kali'; direction: 'min' | 'max'; system: boolean;
 previous: number; definition: string; denominator: string; source: string; volume: string;
 action: string; series: number[];
 breakdown?: boolean; byType?: Record<ReferralCategory, CategoryStats>;
 /** Upper bound for range targets (e.g. BOR 80–85%). */
 targetMax?: number; distribution?: {label:string;value:number}[]; readiness?: string;
};
export const indicators: Indicator[] = [
 {id:'bridging',stage:'Input',label:'Interoperabilitas & bridging',category:'Kesiapan integrasi',value:96.8,target:100,unit:'%',direction:'min',system:false,previous:94.2,definition:'FPKTP dengan SIM Fasyankes yang berhasil mengirimkan data rujukan ke sistem production; bukan hanya terhubung.',denominator:'1.000 FPKTP peserta uji coba dengan SIM Fasyankes.',source:'Log pengiriman SIM Fasyankes → production',volume:'968 berhasil · 32 belum berhasil',action:'Tindak lanjuti 32 FPKTP yang belum berhasil mengirim data production.',series:[72,76,79,82,85,88,90,92,94,95,96,96.8]},
 {id:'tracking',stage:'Input',label:'End-to-end tracking rujukan',category:'Kelengkapan penelusuran',value:94.6,target:100,unit:'%',direction:'min',system:false,previous:92.1,definition:'Perjalanan rujukan yang dapat ditelusuri dari pembuatan rujukan di FPKTP hingga episode selesai atau rujuk balik tercatat. Titik akhir masih perlu validasi.',denominator:'100.000 episode rujukan eligible dalam ilustrasi; kriteria akhir perlu dikonfirmasi.',source:'Log transaksi dan episode pelayanan rujukan',volume:'94.600 terlacak · 5.400 tidak lengkap',action:'Periksa kelengkapan status akhir dan pencocokan identitas episode.',series:[78,80,82,83,85,87,89,90,91,92.1,93.7,94.6],breakdown:true,byType:{'rawat-jalan':{value:96.1,target:95,previous:94.8,series:[82,84,86,87,89,90,91,92.5,94,95,94.8,96.1]},'rawat-inap':{value:93.8,target:92,previous:91.5,series:[78,80,82,84,85,87,88,89,90,91,91.5,93.8]},'igd':{value:92.3,target:90,previous:90.9,series:[74,76,78,80,82,84,85,86,88,89,90.9,92.3]}}},
 {id:'uptime',stage:'Proses',label:'Uptime sistem rujukan',category:'Keandalan IT',value:99.4,target:99,unit:'%',direction:'min',system:true,previous:99.1,definition:'Persentase waktu server Kemenkes beroperasi tanpa gangguan pada periode pemantauan sistem nasional.',denominator:'44.640 menit pemantauan pada bulan ilustrasi.',source:'Monitoring infrastruktur Kemenkes',volume:'267,8 menit downtime · 12 insiden',action:'Pantau insiden berulang dan kontinuitas layanan nasional.',series:[98.7,99.1,99.2,98.9,99.3,99.2,99.4,99.1,99.3,99.2,99.1,99.4]},
 {id:'mttr',stage:'Proses',label:'Mean Time to Recover',category:'Pemulihan IT',value:22.3,target:30,unit:'menit',direction:'max',system:true,previous:28.6,definition:'Rata-rata waktu dari gangguan terdeteksi hingga layanan pulih. Titik mulai dan pengecualian insiden perlu disepakati.',denominator:'12 insiden yang sudah dipulihkan; insiden terbuka tidak dihitung sebagai nol.',source:'Log insiden dan pemulihan aplikasi',volume:'12 insiden pulih · 267,8 menit pemulihan',action:'Investigasi insiden pemulihan di atas 30 menit.',series:[38,36,34,32,30,29,27,26,25,24,28.6,22.3]},
 {id:'complaints',stage:'Proses',label:'Komplain selesai sesuai SLA',category:'Responsivitas IT',value:91.2,target:95,unit:'%',direction:'min',system:true,previous:89.4,definition:'Komplain sistem rujukan yang diselesaikan sesuai batas SLA tiket. Kebijakan waktu SLA per prioritas perlu divalidasi.',denominator:'500 komplain selesai yang telah dievaluasi SLA; 24 tiket terbuka dilaporkan terpisah.',source:'Sistem tiket dukungan IT',volume:'456 sesuai SLA · 44 terlambat · 24 terbuka',action:'Prioritaskan 24 tiket terbuka dan telaah 44 penyelesaian terlambat.',series:[80,82,84,83,85,86,87,88,89,90,89.4,91.2]},
 {id:'service',stage:'Proses',label:'Ketepatan kelompok layanan',category:'Ketepatan rujukan',value:87.6,target:85,unit:'%',direction:'min',system:false,previous:86.1,definition:'Kesesuaian kelompok layanan fasilitas penerima dengan kebutuhan medis pasien pada kasus yang sudah mengakses pelayanan.',denominator:'10.000 kasus yang sudah mengakses layanan penerima dan selesai dievaluasi; bukan seluruh rujukan dibuat.',source:'Evaluasi pelayanan dan kelompok layanan rujukan',volume:'8.760 tepat dari 10.000 kasus dievaluasi',action:'Telaah kasus tidak tepat berdasarkan kebutuhan medis dan kelompok layanan.',series:[80,81,82,83,84,84.5,85,85.2,85.8,86,86.1,87.6],breakdown:true,byType:{'rawat-jalan':{value:90.2,target:88,previous:89.1,series:[84,85,86,86.5,87,88,88.5,89,89.5,89,89.1,90.2]},'rawat-inap':{value:85.4,target:83,previous:83.9,series:[78,79,80,81,81.5,82,82.5,83,83.5,83.5,83.9,85.4]},'igd':{value:79.6,target:82,previous:77.8,series:[72,73,74,75,75.5,76,76.5,77,77.5,77.5,77.8,79.6]}}},
 {id:'classification',stage:'Proses',label:'Ketepatan klasifikasi kemampuan',category:'Ketepatan rujukan',value:82.4,target:85,unit:'%',direction:'min',system:false,previous:80.8,definition:'Kesesuaian klasifikasi kemampuan pelayanan fasilitas penerima dengan kebutuhan medis pasien yang sudah mengakses layanan.',denominator:'10.000 kasus yang sudah mengakses layanan penerima dan selesai dievaluasi; kasus belum dilayani tidak dianggap tidak tepat.',source:'Evaluasi kebutuhan medis dan kemampuan fasilitas',volume:'8.240 tepat · 1.760 tidak tepat',action:'Evaluasi pemilihan fasilitas penerima dan pemetaan kemampuan pelayanan.',series:[72,73,74,75,76,77,78,79,80,80.5,80.8,82.4],breakdown:true,byType:{'rawat-jalan':{value:86.7,target:86,previous:85.4,series:[80,81,82,83,83.5,84,84.5,85,85,85.2,85.4,86.7]},'rawat-inap':{value:81.3,target:84,previous:79.9,series:[72,73,74,75,76,77,77.5,78,78.5,79,79.9,81.3]},'igd':{value:76.9,target:80,previous:75.2,series:[68,69,70,71,72,73,73.5,74,74.5,75,75.2,76.9]}}},
 {id:'duration',stage:'Output',label:'Durasi perjalanan pelayanan',category:'Efektivitas pelayanan',value:24.4,target:25,unit:'hari',direction:'max',system:false,previous:24.2,definition:'Rata-rata hari kalender sejak pasien pertama diterima di FPKTL hingga episode rujukan selesai.',denominator:'92.000 episode selesai dan eligible; 7.792 episode belum selesai dipisahkan.',source:'Tanggal penerimaan FPKTL dan penyelesaian episode',volume:'92.000 episode selesai · median 21 hari',action:'Telaah distribusi dan kasus >35 hari, bukan hanya rata-rata.',series:[27.2,26.4,26.8,25.9,25.1,25.5,24.8,24.9,24.1,24.5,24.2,24.4],breakdown:true,byType:{'rawat-jalan':{value:21.8,target:24,previous:22.4,series:[24.8,24.2,24.5,23.6,22.9,23.2,22.6,22.7,22,22.3,22.4,21.8]},'rawat-inap':{value:26.3,target:23,previous:26.6,series:[29.8,29,29.4,28.5,27.7,28.1,27.4,27.5,26.8,27.1,26.6,26.3]},'igd':{value:18.9,target:22,previous:19.6,series:[22.4,21.8,22.1,21.2,20.5,20.9,20.2,20.3,19.6,19.9,19.6,18.9]}}},
 {id:'transfers',stage:'Output',label:'Perpindahan fasilitas kesehatan',category:'Efisiensi perjalanan',value:1.6,target:2,unit:'kali',direction:'max',system:false,previous:1.6,definition:'Rata-rata perpindahan fasilitas hingga pasien memperoleh pelayanan sesuai kebutuhan medis. Pencakupan rujuk balik perlu dikonfirmasi.',denominator:'92.000 episode selesai dengan riwayat perjalanan lengkap; definisi perpindahan masih provisional.',source:'Riwayat fasilitas dalam episode pelayanan',volume:'87,0% maksimal 2 perpindahan',action:'Telaah kebutuhan klinis pada episode dengan lebih dari 2 perpindahan.',series:[1.9,1.8,1.9,1.7,1.8,1.7,1.6,1.7,1.6,1.5,1.6,1.6],breakdown:true,byType:{'rawat-jalan':{value:1.4,target:1.9,previous:1.5,series:[1.7,1.6,1.7,1.6,1.5,1.6,1.5,1.5,1.4,1.5,1.5,1.4]},'rawat-inap':{value:1.9,target:1.8,previous:1.9,series:[2.2,2.1,2.2,2.1,2,2.1,2,2,1.9,2,1.9,1.9]},'igd':{value:1.1,target:1.5,previous:1.2,series:[1.4,1.3,1.4,1.3,1.2,1.3,1.2,1.2,1.1,1.2,1.2,1.1]}}},
];
export const meetsTarget = (i: Pick<Indicator,'value'|'target'|'direction'> & {targetMax?: number}) => i.targetMax !== undefined ? i.value >= i.target && i.value <= i.targetMax : i.direction === 'min' ? i.value >= i.target : i.value <= i.target;
export const numberLabel = (value: number) => value.toLocaleString('id-ID', {maximumFractionDigits:1});
export const targetLabel = (i: Pick<Indicator,'direction'|'unit'|'target'> & {targetMax?: number}) => i.targetMax !== undefined ? `${numberLabel(i.target)}–${numberLabel(i.targetMax)}${i.unit === '%' ? '%' : ` ${i.unit}`}` : `${i.direction === 'max' ? '≤ ' : '≥ '}${numberLabel(i.target)}${i.unit === '%' ? '%' : ` ${i.unit}`}`;
const filterDelta = (i: Pick<Indicator,'direction'|'system'>, period: string, scoped: boolean) => {
 const offset = period === '2025' ? (i.direction === 'min' ? -1 : 0.3) : 0;
 const local = scoped && !i.system ? (i.direction === 'min' ? -1.2 : 0.2) : 0;
 return offset + local;
};
export function getIndicators(period: string, scoped: boolean, referralType: ReferralType = 'all'): Indicator[] {
 return indicators.map(i => {
  const delta = filterDelta(i, period, scoped);
  const base = {...i, value:Number((i.value+delta).toFixed(1)), series:i.series.map(v=>Number((v+delta).toFixed(1)))};
  if(referralType !== 'all' && i.byType){
   const cat = i.byType[referralType];
   return {...base, value:Number((cat.value+delta).toFixed(1)), target:cat.target, previous:Number((cat.previous+delta).toFixed(1)), series:cat.series.map(v=>Number((v+delta).toFixed(1)))};
  }
  return base;
 });
}
export const referralTypeLabel = (type: ReferralType) => type === 'all' ? 'Semua Jenis Rujukan' : referralCategories.find(c => c.value === type)?.label ?? 'Semua Jenis Rujukan';
export function breakdownByType(i: Indicator, period: string, scoped: boolean) {
 const byType = i.byType;
 if(!byType) return null;
 const delta = filterDelta(i, period, scoped);
 return referralCategories.map(c => {
  const cat = byType[c.value];
  return {type:c.value, label:c.label, value:Number((cat.value+delta).toFixed(1)), target:cat.target};
 });
}
export const categoryTargetLabel = (i: Pick<Indicator,'direction'|'unit'>, target: number) => `${i.direction === 'max' ? '≤ ' : '≥ '}${numberLabel(target)}${i.unit === '%' ? '%' : ` ${i.unit}`}`;
export const trendData = (i: Indicator) => i.series.map((value,index)=>({month:months[index],value}));
export const indicatorBreakdown = (i: Indicator) => {
 if(i.distribution) return i.distribution;
 if(i.id==='uptime'||i.id==='mttr') return [{label:'API rujukan · 12 Des',value:18},{label:'Bridging · 08 Des',value:42},{label:'Tracking · 03 Des',value:25}];
 if(i.id==='complaints') return [{label:'Sesuai SLA',value:456},{label:'Terlambat',value:44},{label:'Terbuka',value:24}];
 if(i.id==='duration') return [{label:'≤7 hari',value:13800},{label:'8–14 hari',value:20240},{label:'15–25 hari',value:34040},{label:'26–35 hari',value:15640},{label:'>35 hari',value:8280}];
 if(i.id==='transfers') return [{label:'0 kali',value:4600},{label:'1 kali',value:46000},{label:'2 kali',value:29440},{label:'3 kali',value:9200},{label:'>3 kali',value:2760}];
 if(i.id==='bridging') return [{label:'Production berhasil',value:968},{label:'Belum berhasil',value:32}];
 if(i.id==='tracking') return [{label:'Terlacak lengkap',value:94600},{label:'Tidak lengkap',value:5400}];
 return [{label:'Tepat',value:i.id==='service'?8760:8240},{label:'Tidak tepat',value:i.id==='service'?1240:1760}];
};
export type DetailPoint = { month: string; value: number; target: number | null };
export const statusLabel = (value: number, target: number | null, direction: Indicator['direction']) =>
 target === null ? 'Target belum ditetapkan' : meetsTarget({ value, target, direction }) ? 'Tercapai' : 'Belum tercapai';
/** Detail view for one indicator and referral type; system indicators ignore the type. Returns null when data is unavailable. */
export function detailSeries(id: string, type: ReferralType, period: string, scoped: boolean, targets: Partial<Record<ReferralType, number | null>> = {}) {
 const base = indicators.find(x => x.id === id);
 if (!base) return null;
 const effective = base.byType ? type : 'all';
 const v = getIndicators(period, scoped, effective).find(x => x.id === id);
 if (!v || v.series.length === 0) return null;
 const target = effective in targets ? targets[effective] ?? null : v.target;
 return { value: v.value, target, status: statusLabel(v.value, target, v.direction), points: v.series.map((value, idx) => ({ month: months[idx] ?? `${idx + 1}`, value, target })) as DetailPoint[] };
}
