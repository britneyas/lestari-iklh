import Link from 'next/link';
import HeroMap from '../components/HeroMap';
import Counter from '../components/Counter';
import SearchBox from '../components/SearchBox';
import Trend from '../components/Trend';
import Metode from '../components/Metode';
import { rows, hitungKat, rataTahun, prioritas, VN, POS, MEAN, SD, MIN, MAX, fmt, kategori, LISA_NAMA } from '../lib/data';
import { VAR } from '../lib/variabel';

const BERITA = [
  ['Skor IKLH nasional naik ke metode penghitungan baru', 'Redaksi Lestari', '10 Des 2026', 'Penyesuaian metode membuat banyak daerah naik kategori, namun perbandingan antartahun perlu hati-hati.'],
  ['Gerakan tanam pohon serentak di daerah aliran sungai', 'Redaksi Lestari', '4 Des 2026', 'Relawan dan pemerintah daerah menanam bibit di bantaran sungai untuk memperbaiki kualitas air.'],
  ['Kualitas udara perkotaan: apa yang bisa dilakukan warga', 'Redaksi Lestari', '28 Nov 2026', 'Mengurangi pembakaran sampah dan memilih transportasi umum ikut menjaga indeks kualitas udara.'],
  ['Bank sampah desa tekan timbunan di tempat pembuangan', 'Redaksi Lestari', '19 Nov 2026', 'Pilah di sumber menjadi kunci pengurangan sampah yang berakhir di lahan terbuka.']
];
const FAKTOR = [
  [6, 'Wilayah dengan IPM lebih tinggi cenderung searah dengan peluang kategori IKLH yang lebih baik di sebagian besar model lokal.'],
  [1, 'Kepadatan penduduk berkoefisien negatif di hampir semua model lokal: wilayah padat cenderung berada pada sisi kurang menguntungkan.'],
  [5, 'Persentase penduduk miskin cenderung berlawanan arah dengan peluang kategori IKLH yang lebih baik.'],
  [9, 'Rasio ketergantungan berkoefisien positif di sebagian besar model lokal; arah ini perlu dibaca bersama konteks wilayah.'],
  [13, 'Porsi pertanian, kehutanan, dan perikanan searah dengan kategori lebih baik di sebagian besar model lokal.'],
  [4, 'PDRB per kapita yang lebih tinggi berkoefisien positif di sebagian besar kabupaten/kota.']
];


export default function Home() {
  const ada = rows.length > 0;
  const c25 = hitungKat(4), c21 = hitungKat(0);
  const prio = prioritas().slice(0, 6);
  const turun = rows.filter((r) => r.skor[4] < r.skor[0]).length;
  const lisa25 = [0, 0, 0, 0, 0];
  rows.forEach((r) => { lisa25[r.lisa[4]]++; });
  return (
    <>
      {/* 01 Hero */}
      <section className="hero">
        <div className="topo" />
        <div className="wrap">
          <div className="grid">
            <div>
              <span className="kicker">Indeks Kualitas Lingkungan Hidup 2021 sampai 2025</span>
              <h1>Baca bumi, <em>kabupaten demi kabupaten.</em></h1>
              <p className="lead">Lestari membantu kamu memahami apa itu IKLH, bagaimana angkanya dihitung, dan apa yang dikatakan data 514 kabupaten/kota tentang kualitas air, udara, dan lahan.</p>
              <SearchBox />
              <div className="ctarow">
                <Link href="#apa-itu-iklh" className="btn">Pelajari IKLH</Link>
                <Link href="/metode" className="btn ghost">Cara Pengukuran</Link>
                <Link href="/peta" className="btn ghost">Jelajahi Data</Link>
              </div>
            </div>
            <div className="leaf" style={{ background: '#DDE6D2', padding: 14, border: '2px solid var(--forest)' }}>
              <HeroMap />
              <div className="legend" style={{ padding: '0 8px 6px' }}>
                <span><i style={{ background: '#B5472A' }} />Kurang</span><span><i style={{ background: '#E3B23C' }} />Sedang</span><span><i style={{ background: '#1F7A5A' }} />Baik</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Edukasi lingkungan */}
      <section className="sec" id="apa-itu-iklh">
        <div className="wrap">
          <span className="kicker">02 / Memahami angkanya</span>
          <h2>Kenali Kualitas Lingkungan Hidup Kita</h2>
          <p className="lead">IKLH adalah satu angka dari 0 sampai 100 yang merangkum kondisi air, udara, dan lahan di suatu daerah. Semakin tinggi, semakin baik. Angka ini disusun dari tiga komponen.</p>
          <div className="ikl3">
            <div className="card" style={{ borderTop: '6px solid #3C7FB0' }}>
              <span className="kicker">IKA / bobot 37,6%</span><h3>Indeks Kualitas Air</h3>
              <dl>
                <dt>Apa itu</dt><dd>Gambaran mutu air sungai, danau, dan sumber air permukaan terhadap baku mutu.</dd>
                <dt>Yang diukur</dt><dd>pH, DO, BOD, COD, TSS, nitrat, total fosfat, dan fecal coliform.</dd>
                <dt>Mengapa penting</dt><dd>Air bersih dibutuhkan untuk minum, pertanian, dan kesehatan masyarakat.</dd>
              </dl>
            </div>
            <div className="card" style={{ borderTop: '6px solid #7A5AA6' }}>
              <span className="kicker">IKU / bobot 40,5%</span><h3>Indeks Kualitas Udara</h3>
              <dl>
                <dt>Apa itu</dt><dd>Gambaran tingkat pencemar udara di wilayah tersebut.</dd>
                <dt>Yang diukur</dt><dd>SO2, NO2, dan PM2,5.</dd>
                <dt>Mengapa penting</dt><dd>Udara tercemar berkaitan dengan gangguan pernapasan dan kesehatan jangka panjang.</dd>
              </dl>
            </div>
            <div className="card" style={{ borderTop: '6px solid #5B7F3A' }}>
              <span className="kicker">IKL / bobot 21,9%</span><h3>Indeks Kualitas Lahan</h3>
              <dl>
                <dt>Apa itu</dt><dd>Gambaran kualitas tutupan lahan, termasuk hutan dan ruang hijau yang masih terjaga.</dd>
                <dt>Yang diukur</dt><dd>Tutupan lahan, ruang terbuka hijau, rehabilitasi hutan dan lahan, serta koreksi ekosistem gambut bila ada.</dd>
                <dt>Mengapa penting</dt><dd>Lahan yang terjaga menahan banjir, menyimpan air, dan menopang keanekaragaman hayati.</dd>
              </dl>
            </div>
          </div>
          <h3 style={{ marginTop: 40 }}>Bagaimana IKLH dihitung?</h3>
          <p style={{ color: 'var(--soft)', marginTop: 6, maxWidth: 720 }}>Tiga indeks komponen digabung dengan bobot yang ditetapkan peraturan. IKU memiliki bobot terbesar, disusul IKA, lalu IKL.</p>
          <div className="bar" aria-label="Bobot komponen IKLH" style={{ marginTop: 16 }}>
            <div style={{ flex: 37.6, background: '#3C7FB0' }} className="seg">IKA 37,6%</div>
            <div style={{ flex: 40.5, background: '#7A5AA6' }} className="seg">IKU 40,5%</div>
            <div style={{ flex: 21.9, background: '#5B7F3A' }} className="seg">IKL 21,9%</div>
          </div>
          <div className="scale" aria-label="Skala kategori IKLH">
            <div style={{ flex: 60, background: 'var(--kurang)' }}>Kurang (0 sampai 60)</div>
            <div style={{ flex: 25, background: '#B88A12' }}>Sedang (di atas 60 sampai 85)</div>
            <div style={{ flex: 15, background: 'var(--baik)' }}>Baik (di atas 85 sampai 100)</div>
          </div>
          <p className="note">Bobot dan batas kategori mengikuti Permen LH/BPLH Nomor 14 Tahun 2025. Kabupaten/kota tanpa badan air memakai rumus khusus, dijelaskan di halaman Cara Pengukuran.</p>
          <div className="ctarow">
            <Link href="#apa-itu-iklh" className="btn">Pelajari IKLH</Link>
            <Link href="/metode" className="btn ghost">Cara Pengukuran</Link>
            <Link href="/peta" className="btn ghost">Jelajahi Data</Link>
          </div>
        </div>
      </section>

      {/* 03 Cara pengukuran */}
      <section className="sec alt" id="cara-pengukuran">
        <div className="topo" />
        <div className="wrap">
          <span className="kicker">03 / Bagaimana diukur</span>
          <h2>Dari parameter lapangan menjadi satu angka</h2>
          <p className="lead">Lima langkah singkat. Langkah kelima adalah analisis penelitian ini, bukan bagian pengukuran resmi.</p>
          <Metode ringkas />
        </div>
      </section>

      {/* 04 Gambaran data */}
      <section className="sec" id="gambaran-data">
        <div className="wrap">
          <span className="kicker">04 / Gambaran data</span>
          <h2>Pelan-pelan membaik, tapi belum merata</h2>
          {ada ? (
            <>
              <div className="stats">
                <div className="stat"><Counter to={rows.length} /><span>kabupaten/kota dalam data</span></div>
                <div className="stat"><Counter to={rataTahun(4)} dec={2} /><span>rata-rata skor IKLH 2025 (2021: {fmt(rataTahun(0), 2)})</span></div>
                <div className="stat"><Counter to={c25.Kurang} /><span>wilayah berkategori Kurang pada 2025 (2021: {c21.Kurang})</span></div>
                <div className="stat"><Counter to={c25.Baik} /><span>wilayah berkategori Baik pada 2025 (2021: {c21.Baik})</span></div>
              </div>
              <p className="lead" style={{ marginTop: 28 }}>Jumlah wilayah berkategori Kurang turun dari {c21.Kurang} pada 2021 menjadi {c25.Kurang} pada 2025, sementara yang berkategori Baik naik dari {c21.Baik} menjadi {c25.Baik}. Namun {turun} wilayah skornya justru lebih rendah pada 2025 dibanding 2021.</p>
            </>
          ) : <p className="note">Data belum tersedia.</p>}
          <div className="card" style={{ marginTop: 30 }}><Trend />
            <div className="legend"><span><i style={{ background: '#1F7A5A' }} />Baik</span><span><i style={{ background: '#E3B23C' }} />Sedang</span><span><i style={{ background: '#B5472A' }} />Kurang</span></div>
          </div>
          <div className="note">Skor IKLH tahun 2025 menggunakan metode penghitungan terbaru. Oleh karena itu, perubahan skor tidak sepenuhnya mencerminkan perubahan kualitas lingkungan secara langsung.</div>
        </div>
      </section>

      {/* 05 Temuan penelitian */}
      <section className="sec alt" id="temuan">
        <div className="topo" />
        <div className="wrap">
          <span className="kicker">05 / Temuan penelitian</span>
          <h2>Apa yang berjalan bersama kualitas lingkungan?</h2>
          <p className="lead">Model GTWOLR menghitung hubungan yang berbeda untuk tiap wilayah dan tahun. Berikut enam dari {VAR.length} variabel yang disorot. Semua variabel dapat dilihat di halaman variabel penelitian.</p>
          <div className="grid3">
            {FAKTOR.map(([i, t]) => (
              <div className="insight" key={i}>
                <span className="kicker" style={{ marginBottom: 2 }}>{VAR.find((v) => v.i === i).kode}</span>
                <h3>{VN[i]}</h3>
                <p className="big">{fmt(POS[i])}%</p>
                <p style={{ fontSize: '.85rem', color: 'var(--soft)' }}>wilayah berkoefisien positif. Rata-rata koefisien lokal {fmt(MEAN[i], 2)}.</p>
                <div className="meter" aria-label={POS[i] + ' persen wilayah berkoefisien positif'}><i style={{ width: POS[i] + '%' }} /></div>
                <p style={{ fontSize: '.92rem', marginTop: 10 }}>{t}</p>
                <details>
                  <summary>Penjelasan teknis</summary>
                  <p style={{ marginTop: 6 }}>Koefisien lokal bervariasi antarwilayah: simpangan baku {fmt(SD[i], 2)}, rentang {fmt(MIN[i], 2)} sampai {fmt(MAX[i], 2)}. Koefisien diestimasi dari model regresi logistik ordinal bertimbang geografis dan temporal. Persentase di atas dihitung dari model lokal yang valid dan tidak sama dengan persentase wilayah yang signifikan secara statistik.</p>
                </details>
              </div>
            ))}
          </div>
          <div className="note">Ini keterkaitan statistik, bukan sebab akibat. Penelitian ini belum menguji signifikansi koefisien untuk setiap wilayah, sehingga hasilnya tidak boleh dibaca sebagai bukti pengaruh di suatu wilayah.</div>
          <div className="ctarow"><Link href="/variabel" className="btn">Lihat Semua Variabel Penelitian</Link><Link href="/tentang" className="btn ghost">Metode dan batasan</Link></div>
        </div>
      </section>

      {/* 06 Pola spasial */}
      <section className="sec dark" id="pola-spasial">
        <div className="topo" />
        <div className="wrap">
          <span className="kicker">06 / Pola spasial dan prioritas</span>
          <h2>Wilayah yang bertetangga cenderung mirip</h2>
          <p className="lead">Moran&apos;s I global skor IKLH gabungan 2021 sampai 2025 sebesar 0,508, yang menunjukkan pengelompokan spasial positif. Pada 2025, klaster LISA tercatat: {LISA_NAMA.map((n, k) => n + ' ' + lisa25[k]).join(', ')}.</p>
          <p className="lead" style={{ marginTop: 8 }}>Wilayah berikut diurutkan dari yang memenuhi paling banyak dari tiga tanda: kategori Kurang, klaster Low-Low, dan skor turun sejak 2021. Ini alat bantu pembacaan data, bukan peringkat resmi pemerintah.</p>
          <div className="grid3">
            {prio.map((r) => (
              <Link key={r.id} href={'/peta?w=' + r.id} className="card" style={{ textDecoration: 'none' }}>
                <span className={'chip ' + kategori(r.skor[4])}>{kategori(r.skor[4])}</span>
                <h3 style={{ marginTop: 8 }}>{r.nama}</h3>
                <p style={{ opacity: .8, fontSize: '.9rem' }}>{r.provNama}</p>
                <p style={{ marginTop: 8 }}>Skor 2025: <b>{fmt(r.skor[4])}</b></p>
                <p style={{ fontSize: '.85rem', opacity: .85 }}>{r.alasan.join(' / ')}</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 28 }}><Link href="/prioritas" className="btn" style={{ background: 'var(--paper)', color: 'var(--forest)' }}>Lihat daftar lengkap</Link> <Link href="/peta" className="btn ghost" style={{ marginLeft: 8, color: 'var(--paper)', borderColor: 'var(--paper)' }}>Buka peta</Link></p>
        </div>
      </section>

      {/* 07 Aksi */}
      <section className="sec">
        <div className="wrap">
          <div className="grid2" style={{ marginTop: 0 }}>
            <div>
              <span className="kicker">07 / Ambil bagian</span>
              <h2>Belajar, lalu bertindak</h2>
              <p className="lead">Mitos atau fakta, kuis singkat, dan sejarah aturan IKLH. Setelah itu, lihat contoh aksi yang bisa dimulai dari lingkungan terdekat.</p>
              <p style={{ marginTop: 22 }}><Link href="/edukasi" className="btn">Mulai belajar</Link> <Link href="/aksi" className="btn ghost" style={{ marginLeft: 8 }}>Lihat aksi</Link></p>
            </div>
            <div>
              <span className="kicker">Kabar lingkungan (contoh)</span>
              <div className="news">
                {BERITA.map(([j, s, d, x]) => (
                  <div key={j} style={{ padding: '16px 4px', borderBottom: '1px solid var(--line)' }}><b>{j}</b><br /><small style={{ color: 'var(--soft)' }}>{s} / {d}</small><p style={{ fontSize: '.92rem', color: 'var(--soft)' }}>{x}</p></div>
                ))}
              </div>
              <p className="note">Bagian kabar ini berisi contoh tampilan, bukan berita yang dikurasi.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
