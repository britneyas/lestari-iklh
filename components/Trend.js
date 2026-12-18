import { YEARS, hitungKat, rataTahun, KAT_WARNA, fmt } from '../lib/data';
export default function Trend() {
  const W = 760, H = 300, bw = 82, gap = 62;
  const mx = 514;
  return (
    <svg viewBox={'0 0 ' + W + ' ' + (H + 70)} role="img" aria-label="Jumlah kabupaten/kota menurut kategori IKLH tiap tahun" style={{ width: '100%', height: 'auto' }}>
      {YEARS.map((y, i) => {
        const c = hitungKat(i);
        const x = 20 + i * (bw + gap);
        let yy = H;
        const seg = ['Baik', 'Sedang', 'Kurang'].map((k) => {
          const hh = (c[k] / mx) * H; yy -= hh;
          return <g key={k}><rect x={x} y={yy} width={bw} height={hh} fill={KAT_WARNA[k]} rx="3" />{c[k] > 25 && <text x={x + bw / 2} y={yy + hh / 2 + 5} textAnchor="middle" fontSize="15" fill="#fff" fontWeight="700">{c[k]}</text>}</g>;
        });
        return (
          <g key={y}>
            {seg}
            <text x={x + bw / 2} y={H + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill="#14201A">{y}</text>
            <text x={x + bw / 2} y={H + 46} textAnchor="middle" fontSize="13" fill="#4B5B52">rata-rata {fmt(rataTahun(i), 2)}</text>
          </g>
        );
      })}
      <line x1={20 + 4 * (bw + gap) - gap / 2} x2={20 + 4 * (bw + gap) - gap / 2} y1="0" y2={H} stroke="#14201A" strokeDasharray="5 5" />
      <text x={20 + 4 * (bw + gap) - gap / 2 - 8} y="14" textAnchor="end" fontSize="12" fill="#14201A">2021 sampai 2024: metode lama</text>
      <text x={20 + 4 * (bw + gap) - gap / 2 + 8} y="14" textAnchor="start" fontSize="12" fill="#14201A" fontWeight="700">2025: metode baru</text>
    </svg>
  );
}
