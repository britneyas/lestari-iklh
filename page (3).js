'use client';
import { useState } from 'react';
import Link from 'next/link';
import { prioritas, PROVS, kategori, fmt } from '../../lib/data';

const SEMUA = prioritas();

export default function Prioritas() {
  const [prov, setProv] = useState(-1);
  const [f, setF] = useState('semua');
  const data = SEMUA.filter((r) => (prov < 0 || r.prov === prov) && (f === 'semua' || (f === 'kurang' && kategori(r.skor[4]) === 'Kurang') || (f === 'll' && r.lisa[4] === 2) || (f === 'turun' && r.skor[4] < r.skor[0])));
  return (
    <section className="sec" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <span className="kicker">Wilayah prioritas</span>
        <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Mulai dari mana?</h1>
        <p className="lead">Wilayah yang berkategori Kurang, berada dalam klaster Low-Low, atau skornya turun sejak 2021. Semakin banyak tanda, semakin atas urutannya.</p>
        <div className="grid3" style={{ marginTop: 26 }}>
          <div className="card"><h3>Tiga tanda yang dihitung</h3>
            <ul style={{ margin: '8px 0 0 20px', color: 'var(--soft)', fontSize: '.93rem' }}>
              <li><b>Kategori Kurang</b> pada 2025 (skor 60 ke bawah).</li>
              <li><b>Klaster Low-Low</b>: skor rendah dan dikelilingi wilayah bersekor rendah (hasil LISA 2025).</li>
              <li><b>Skor turun</b> pada 2025 dibanding 2021.</li>
            </ul></div>
          <div className="card"><h3>Cara membaca urutan</h3><p style={{ color: 'var(--soft)', fontSize: '.93rem', marginTop: 8 }}>Kolom Tanda menunjukkan berapa dari tiga tanda yang terpenuhi. Wilayah dengan tanda lebih banyak berada di atas. Jika jumlahnya sama, skor 2025 yang lebih rendah diurutkan lebih dulu.</p></div>
          <div className="card"><h3>Hal yang perlu diingat</h3><p style={{ color: 'var(--soft)', fontSize: '.93rem', marginTop: 8 }}>Ini bukan peringkat resmi pemerintah. Ketiga tanda diberi bobot sama hanya untuk kemudahan membaca, bukan bobot statistik. Penurunan skor 2025 dapat sebagian berasal dari perubahan metode penghitungan.</p></div>
        </div>
        <div className="tools">
          <label>Provinsi{' '}
            <select value={prov} onChange={(e) => setProv(parseInt(e.target.value, 10))}>
              <option value={-1}>Seluruh Indonesia</option>
              {PROVS.map((p, i) => <option key={p} value={i}>{p}</option>)}
            </select>
          </label>
          <div className="tg">
            {[['semua', 'Semua'], ['kurang', 'Kurang'], ['ll', 'Low-Low'], ['turun', 'Menurun']].map(([k, t]) => <button key={k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{t}</button>)}
          </div>
          <b>{data.length} wilayah</b>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="tb">
            <thead><tr><th>Kabupaten/kota</th><th>Provinsi</th><th>Skor 2021</th><th>Skor 2025</th><th>Kategori</th><th>Tanda</th></tr></thead>
            <tbody>
              {data.map((r) => (
                <tr key={r.id}>
                  <td><Link href={'/peta?w=' + r.id} style={{ fontWeight: 700 }}>{r.nama}</Link></td>
                  <td>{r.provNama}</td><td>{fmt(r.skor[0])}</td><td>{fmt(r.skor[4])}</td>
                  <td><span className={'chip ' + kategori(r.skor[4])}>{kategori(r.skor[4])}</span></td>
                  <td>{r.alasan.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">Daftar ini alat bantu penentuan prioritas berdasarkan hasil analisis, bukan penilaian resmi pemerintah.</p>
      </div>
    </section>
  );
}
