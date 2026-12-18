import Link from 'next/link';
import { VN } from '../../lib/data';
export const metadata = { title: 'Tentang dan metode | Lestari' };
export default function Tentang() {
  return (
    <section className="sec" style={{ paddingTop: 40 }}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        <span className="kicker">Tentang Lestari</span>
        <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Metode dan batasan</h1>
        <p className="lead">Lestari menyajikan hasil analisis spasial Indeks Kualitas Lingkungan Hidup 514 kabupaten/kota pada 2021 sampai 2025.</p>
        <h3 style={{ marginTop: 36 }}>Bagaimana analisisnya</h3>
        <p style={{ marginTop: 8 }}>Kategori IKLH (Kurang, Sedang, Baik) dimodelkan dengan regresi logistik ordinal bertimbang geografis dan temporal (GTWOLR), sehingga hubungan dengan faktor sosial ekonomi dapat berbeda di tiap wilayah dan tahun. Klaster spasial dideteksi dengan Local Moran&apos;s I (LISA).</p>
        <h3 style={{ marginTop: 28 }}>Batasan yang perlu diketahui</h3>
        <ul style={{ margin: '8px 0 0 22px' }}>
          <li>Hasil menunjukkan keterkaitan statistik, bukan sebab akibat.</li>
          <li>Skor 2025 memakai metode baru, sehingga tidak sepenuhnya sebanding dengan 2021 sampai 2024.</li>
          <li>Beberapa wilayah memakai model cadangan karena data lokalnya terbatas, dan koefisien lokal belum disertai uji signifikansi per wilayah.</li>
          <li>Data mentah IKLH dan variabel penjelas tidak dibagikan di situs ini.</li>
        </ul>
        <h3 style={{ marginTop: 28 }}>Faktor yang dianalisis</h3>
        <p style={{ marginTop: 8 }}>{VN.length} variabel penjelas (X1 sampai X18): {VN.join(', ')}. Rincian satuan dan status tiap variabel ada di <Link href="/variabel" style={{ color: 'var(--forest)', fontWeight: 700 }}>halaman variabel penelitian</Link>. Cara IKLH dihitung dijelaskan di <Link href="/metode" style={{ color: 'var(--forest)', fontWeight: 700 }}>halaman metode</Link>.</p>
        <h3 id="privasi" style={{ marginTop: 28 }}>Kebijakan privasi</h3>
        <p style={{ marginTop: 8 }}>Situs ini mencatat jumlah klik dan kunjungan secara anonim untuk memahami fitur yang berguna. Tidak ada identitas pribadi yang disimpan. Laporan lapangan yang dikirim warga ditinjau lebih dulu dan ditampilkan terpisah dari data resmi.</p>
      </div>
    </section>
  );
}
