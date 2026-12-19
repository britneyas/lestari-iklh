import Link from 'next/link';

// Infografis cara pengukuran IKLH. Isi mengikuti Permen LH/BPLH No. 14 Tahun 2025 (ringkasan di proposal penelitian).
const LANGKAH = [
  ['1', 'Pengumpulan data', 'Data lapangan dan citra dikumpulkan untuk tiga kelompok indikator.'],
  ['2', 'Indeks komponen', 'Tiap kelompok diolah menjadi indeks 0 sampai 100: IKA, IKU, dan IKL.'],
  ['3', 'Penggabungan', 'Indeks komponen digabung dengan bobot yang ditetapkan peraturan menjadi satu skor IKLH.'],
  ['4', 'Kategori', 'Skor IKLH dikelompokkan menjadi Kurang, Sedang, atau Baik.'],
  ['5', 'Analisis spasial (penelitian)', 'Tahap ini bagian dari penelitian Lestari, bukan bagian pengukuran resmi: GTWOLR, Moran\'s I global, dan LISA.']
];
const DATA = [
  ['IKA', 'Kualitas Air', '#3C7FB0', ['pH', 'DO (oksigen terlarut)', 'BOD', 'COD', 'TSS', 'Nitrat', 'Total fosfat', 'Fecal coliform']],
  ['IKU', 'Kualitas Udara', '#7A5AA6', ['SO2', 'NO2', 'PM2,5']],
  ['IKL', 'Kualitas Lahan', '#5B7F3A', ['Tutupan lahan', 'Ruang terbuka hijau', 'Rehabilitasi hutan dan lahan', 'Koreksi ekosistem gambut (bila ada)']]
];

export default function Metode({ ringkas = false }) {
  return (
    <div>
      <ol className="steps" aria-label="Lima langkah pengukuran IKLH">
        {LANGKAH.map(([n, t, d]) => (
          <li key={n} className={n === '5' ? 'riset' : ''}>
            <span className="num">{n}</span>
            <b>{t}</b>
            <p>{d}</p>
          </li>
        ))}
      </ol>

      {!ringkas && (
        <div className="grid3" style={{ marginTop: 28 }}>
          {DATA.map(([k, n, w, ps]) => (
            <div className="card" key={k} style={{ borderTop: '6px solid ' + w }}>
              <span className="kicker" style={{ marginBottom: 4 }}>Langkah 1 dan 2</span>
              <h3>{k}: {n}</h3>
              <p style={{ color: 'var(--soft)', fontSize: '.9rem', margin: '6px 0 10px' }}>Parameter yang diukur:</p>
              <div className="pills">{ps.map((p) => <span key={p}>{p}</span>)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="formula card" style={{ marginTop: 24 }}>
        <span className="kicker" style={{ marginBottom: 4 }}>Langkah 3: rumus</span>
        <p className="eq">IKLH = 0,376 × IKA + 0,405 × IKU + 0,219 × IKL</p>
        <p style={{ color: 'var(--soft)', fontSize: '.92rem' }}>Berlaku untuk kabupaten/kota yang memiliki ketiga komponen.</p>
        <p className="eq" style={{ marginTop: 14 }}>IKLH = 0,649 × IKU + 0,351 × IKL</p>
        <p style={{ color: 'var(--soft)', fontSize: '.92rem' }}>Rumus khusus untuk kabupaten/kota tanpa badan air. Rumus tiga komponen tidak boleh dipakai pada wilayah ini.</p>
        <div className="bar" aria-label="Bobot komponen IKLH" style={{ marginTop: 16 }}>
          <div style={{ flex: 37.6, background: '#3C7FB0' }} className="seg">IKA 37,6%</div>
          <div style={{ flex: 40.5, background: '#7A5AA6' }} className="seg">IKU 40,5%</div>
          <div style={{ flex: 21.9, background: '#5B7F3A' }} className="seg">IKL 21,9%</div>
        </div>
      </div>

      <div className="scale" aria-label="Kategori IKLH" style={{ marginTop: 22 }}>
        <div style={{ flex: 60, background: 'var(--kurang)' }}>Kurang: 0 sampai 60</div>
        <div style={{ flex: 25, background: '#B88A12' }}>Sedang: di atas 60 sampai 85</div>
        <div style={{ flex: 15, background: 'var(--baik)' }}>Baik: di atas 85 sampai 100</div>
      </div>
      <p className="note">Sumber utama: Permen LH/BPLH Nomor 14 Tahun 2025. Skor 2021 sampai 2024 dihitung dengan Permen LHK Nomor 27 Tahun 2021, sehingga skor 2025 tidak sepenuhnya sebanding. Langkah 5 adalah metode penelitian, bukan prosedur pengukuran resmi.</p>
      {ringkas && <p style={{ marginTop: 18 }}><Link href="/metode" className="btn">Lihat penjelasan lengkap</Link></p>}
    </div>
  );
}
