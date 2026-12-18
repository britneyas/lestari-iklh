import { RAW } from './rows';
import { PROVS, VN, POS, MEAN, SD, MIN, MAX } from './meta';
export { PROVS, VN, POS, MEAN, SD, MIN, MAX };
export const YEARS = [2021, 2022, 2023, 2024, 2025];
export const LISA_NAMA = ['Tidak signifikan', 'High-High', 'Low-Low', 'High-Low', 'Low-High'];
export const rows = RAW.split('\n').map((ln, id) => {
  const [n, p, la, lo, s, l, f] = ln.split('|');
  const skor = [0, 1, 2, 3, 4].map((i) => parseInt(s.slice(i * 3, i * 3 + 3), 10) / 10);
  let faktor = f.split(';').map((x) => { const [a, b] = x.split(','); return [parseInt(a, 10), parseInt(b, 10) / 100]; });
  if (faktor.every((x) => x[1] === 0)) faktor = [];
  const nama = n.replace(/^Kab\. Adm\. /, 'Kabupaten Administrasi ').replace(/^Kab\. /, 'Kabupaten ');
  return { id, nama, prov: parseInt(p, 10), provNama: PROVS[parseInt(p, 10)], lat: parseFloat(la), lon: parseFloat(lo), skor, lisa: l.split('').map(Number), faktor };
});
export function kategori(x) { return x <= 60 ? 'Kurang' : x <= 85 ? 'Sedang' : 'Baik'; }
export const KAT_WARNA = { Kurang: '#B5472A', Sedang: '#E3B23C', Baik: '#1F7A5A' };
export const LISA_WARNA = ['#D9D3C0', '#1F7A5A', '#B5472A', '#7A5AA6', '#3C7FB0'];
export function rataTahun(i) { return rows.reduce((a, r) => a + r.skor[i], 0) / rows.length; }
export function hitungKat(i) {
  const c = { Kurang: 0, Sedang: 0, Baik: 0 };
  rows.forEach((r) => { c[kategori(r.skor[i])]++; });
  return c;
}
export function menurun(r) { return r.skor[4] < r.skor[0]; }
export function prioritas() {
  return rows.map((r) => {
    const k = kategori(r.skor[4]);
    const alasan = [];
    if (k === 'Kurang') alasan.push('Kategori Kurang');
    if (r.lisa[4] === 2) alasan.push('Klaster Low-Low');
    if (menurun(r)) alasan.push('Skor turun sejak 2021');
    return { ...r, alasan, poin: alasan.length };
  }).filter((r) => r.poin > 0).sort((a, b) => b.poin - a.poin || a.skor[4] - b.skor[4]);
}
export function fmt(x, d = 1) { return Number(x).toFixed(d).replace('.', ','); }
export function peringkat(id, i) {
  const s = rows[id].skor[i];
  return rows.filter((r) => r.skor[i] > s).length + 1;
}
export const LISA_ARTI = [
  'Tidak ada pola pengelompokan yang signifikan secara statistik di sekitar wilayah ini.',
  'High-High: skor tinggi dan dikelilingi wilayah bersekor tinggi.',
  'Low-Low: skor rendah dan dikelilingi wilayah bersekor rendah.',
  'High-Low: skor tinggi tetapi dikelilingi wilayah bersekor rendah (pencilan spasial).',
  'Low-High: skor rendah tetapi dikelilingi wilayah bersekor tinggi (pencilan spasial).'
];
