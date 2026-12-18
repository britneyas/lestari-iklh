'use client';
import { useState } from 'react';

const KEGIATAN = [
  ['Tanam Mangrove Pesisir Utara', 'Sabtu, 20 Des 2026', 'Kota Tangerang', 'Menanam 500 bibit mangrove bersama komunitas pesisir.'],
  ['Bersih Sungai Ciliwung', 'Minggu, 21 Des 2026', 'Kota Bogor', 'Memungut sampah di bantaran dan memilahnya untuk bank sampah.'],
  ['Pelatihan Pilah Sampah Rumah Tangga', 'Sabtu, 10 Jan 2027', 'Kota Surabaya', 'Praktik pilah dan kompos untuk ibu rumah tangga dan karang taruna.'],
  ['Reboisasi Lereng Merapi', 'Minggu, 18 Jan 2027', 'Kabupaten Sleman', 'Menanam pohon penahan tanah bersama pemuda desa.']
];
const DONASI = [['Dana Reboisasi Hutan Kalimantan', 'Lembaga Hijau Nusantara'], ['Air Bersih untuk Desa Pesisir', 'Yayasan Air Lestari'], ['Bank Sampah Komunitas', 'Gerakan Pilah Bersama']];
const JEJARING = [['Komunitas Sungai Bersih', 'Jawa Barat'], ['Pegiat Mangrove Nusantara', 'Banten'], ['Bank Sampah Mandiri', 'Jawa Timur'], ['Pemuda Hijau Papua', 'Papua']];

export default function Aksi() {
  const [kirim, setKirim] = useState(false);
  return (
    <>
      <section className="sec" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <span className="kicker">Kegiatan relawan</span>
          <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Ikut turun tangan</h1>
          <p className="note">Contoh kegiatan di bawah ini adalah simulasi tampilan untuk menunjukkan bagaimana fitur ini bekerja. Tanggal, lokasi, dan penyelenggara belum menggambarkan kegiatan nyata. Konten aksi tidak berasal dari data resmi IKLH.</p>
          <div className="grid2">
            {KEGIATAN.map((k) => (
              <div className="card" key={k[0]}>
                <span className="tag" style={{ marginRight: 8 }}>Contoh kegiatan</span><small style={{ color: 'var(--moss)', fontWeight: 700 }}>{k[1]} / {k[2]}</small>
                <h3 style={{ margin: '6px 0' }}>{k[0]}</h3>
                <p style={{ color: 'var(--soft)' }}>{k[3]}</p>
                <p style={{ marginTop: 14 }}><a className="btn sm" href="#daftar">Daftar</a></p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec alt" id="kontribusi">
        <div className="wrap">
          <span className="kicker">Kontribusi data lapangan</span>
          <h2>Laporkan kondisi di sekitarmu</h2>
          <p className="lead">Laporan warga bukan data resmi IKLH dan tidak mengubah skor IKLH. Formulir ini adalah simulasi: laporan belum disimpan atau diproses.</p>
          <div className="card" style={{ marginTop: 28, maxWidth: 640 }}>
            {kirim ? <div><h3>Terima kasih</h3><p style={{ color: 'var(--soft)' }}>Ini adalah simulasi. Laporanmu belum dikirim ke mana pun.</p></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setKirim(true); }} style={{ display: 'grid', gap: 12 }}>
                <input type="text" placeholder="Kabupaten/kota" required style={{ padding: 12, borderRadius: 14, border: '2px solid var(--line)', font: 'inherit' }} />
                <select defaultValue="air" style={{ borderRadius: 14 }}><option value="air">Kualitas air</option><option value="udara">Kualitas udara</option><option value="lahan">Kualitas lahan</option><option value="sampah">Sampah</option></select>
                <textarea rows="4" placeholder="Ceritakan kondisi yang kamu lihat" required style={{ padding: 12, borderRadius: 14, border: '2px solid var(--line)', font: 'inherit' }} />
                <button className="btn" type="submit">Kirim laporan</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <span className="kicker">Donasi (simulasi tampilan)</span>
          <h2>Salurkan lewat lembaga terpercaya</h2>
          <p className="note">Lestari tidak menampung dana. Nama lembaga di bawah adalah contoh fiktif untuk simulasi dan tombolnya belum terhubung ke lembaga nyata.</p>
          <div className="grid3">
            {DONASI.map((d) => <div className="card" key={d[0]}><span className="tag">Simulasi</span><h3>{d[0]}</h3><p style={{ color: 'var(--soft)', margin: '6px 0 14px' }}>{d[1]} (contoh)</p><span className="btn sm" style={{ opacity: .6 }}>Belum aktif</span></div>)}
          </div>
        </div>
      </section>
      <section className="sec dark" id="daftar">
        <div className="topo" />
        <div className="wrap">
          <span className="kicker">Jejaring</span>
          <h2>Contoh jejaring komunitas</h2>
          <p className="lead">Nama komunitas di bawah ini adalah contoh simulasi, bukan organisasi yang sudah bekerja sama dengan Lestari.</p>
          <div className="grid2">
            {JEJARING.map((j) => <div className="card" key={j[0]}><span className="tag">Contoh</span><h3>{j[0]}</h3><p style={{ opacity: .8 }}>{j[1]}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
