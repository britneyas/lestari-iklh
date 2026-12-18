import { rows, kategori, KAT_WARNA } from '../lib/data';
export default function HeroMap() {
  return (
    <svg viewBox="0 0 1034 396" role="img" aria-label="Sebaran 514 kabupaten dan kota menurut kategori IKLH 2025" style={{ width: '100%', height: 'auto' }}>
      {rows.map((r) => <circle key={r.id} cx={(r.lon - 94.5) * 22} cy={(6.5 - r.lat) * 22} r="4.2" fill={KAT_WARNA[kategori(r.skor[4])]} opacity=".9" stroke="#F4EFE3" strokeWidth=".8" />)}
    </svg>
  );
}
