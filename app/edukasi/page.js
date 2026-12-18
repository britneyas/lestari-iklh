'use client';
import { useState } from 'react';

const MITOS = [
  ['Skor IKLH tinggi berarti semua sungai di daerah itu bersih.', 'Mitos', 'IKLH adalah angka gabungan air, udara, dan lahan. Satu aspek yang baik bisa menutupi aspek lain yang buruk.'],
  ['Kota besar selalu punya IKLH paling rendah.', 'Mitos', 'Banyak kota besar memang rendah, tetapi ada kota dan kabupaten kecil yang juga berkategori Kurang.'],
  ['Kategori IKLH ditentukan dari tiga komponen: air, udara, dan lahan.', 'Fakta', 'Ketiganya diberi bobot berbeda dan digabung menjadi satu skor.'],
  ['Skor 2025 bisa dibandingkan langsung dengan 2021.', 'Mitos', 'Metode 2025 berbeda sehingga perbandingan harus dilakukan dengan hati-hati.'],
  ['Wilayah bertetangga cenderung punya skor IKLH yang mirip.', 'Fakta', 'Itu yang dideteksi analisis spasial: ada klaster wilayah bersekor tinggi dan rendah.'],
  ['Faktor ekonomi pasti menyebabkan IKLH turun.', 'Mitos', 'Analisis hanya menunjukkan keterkaitan statistik, bukan sebab akibat.']
];
const SOAL = [
  ['Berapa batas skor kategori Baik pada IKLH?', ['Di atas 60', 'Di atas 70', 'Di atas 85', 'Di atas 95'], 2],
  ['Komponen IKLH dengan bobot terbesar untuk kabupaten/kota adalah...', ['Kualitas air', 'Kualitas udara', 'Kualitas lahan', 'Kualitas laut'], 1],
  ['Klaster Low-Low berarti...', ['Skor rendah dikelilingi wilayah bersekor rendah', 'Skor tinggi dikelilingi skor rendah', 'Skor naik dua tahun berturut-turut', 'Wilayah tanpa data'], 0],
  ['Aturan terbaru yang menjadi dasar kategori IKLH adalah...', ['UU 32/2009 saja', 'Permen LH/BPLH 14/2025', 'Permen LHK 27/2021', 'Perpres 59/2017'], 1],
  ['Hasil model faktor berpengaruh sebaiknya dibaca sebagai...', ['Sebab akibat pasti', 'Keterkaitan statistik', 'Ramalan skor tahun depan', 'Peringkat korupsi'], 1]
];
const LINI = [
  ['2009', 'UU 32 Tahun 2009', 'Dasar perlindungan dan pengelolaan lingkungan hidup di Indonesia.'],
  ['2021', 'Permen LHK 27 Tahun 2021', 'Mengatur indeks kualitas lingkungan hidup yang dipakai untuk pemantauan 2021 sampai 2024.'],
  ['2025', 'Permen LH/BPLH 14 Tahun 2025', 'Menetapkan metode dan kategori terbaru: Kurang, Sedang, Baik.']
];
const ITEM = [['Mematikan lampu yang tidak dipakai', 'Udara'], ['Menanam pohon di lahan kosong', 'Lahan'], ['Membuang limbah ke sungai', 'Air'], ['Membakar sampah terbuka', 'Udara']];

export default function Edukasi() {
  const [flip, setFlip] = useState({});
  const [i, setI] = useState(0);
  const [pil, setPil] = useState(null);
  const [skor, setSkor] = useState(0);
  const [selesai, setSelesai] = useState(false);
  const soal = SOAL[i];
  const jawab = (k) => { if (pil !== null) return; setPil(k); if (k === soal[2]) setSkor(skor + 1); };
  const lanjut = () => { if (i + 1 >= SOAL.length) setSelesai(true); else { setI(i + 1); setPil(null); } };
  const ulang = () => { setI(0); setPil(null); setSkor(0); setSelesai(false); };
  return (
    <>
      <section className="sec" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <span className="kicker">Cek fakta</span>
          <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Mitos atau fakta?</h1>
          <p className="lead">Klik kartu untuk membalik dan melihat jawabannya.</p>
          <div className="grid3">
            {MITOS.map((m, k) => (
              <div key={k} className={'flip' + (flip[k] ? ' on' : '')} onClick={() => setFlip({ ...flip, [k]: !flip[k] })} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setFlip({ ...flip, [k]: !flip[k] }); }}>
                <div>
                  <div className="f"><small>Klaim</small><b style={{ fontFamily: 'var(--font-head)', fontSize: '1.15rem' }}>{m[0]}</b></div>
                  <div className="b"><small>{m[1]}</small>{m[2]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="wrap">
          <span className="kicker">Kuis</span>
          <h2>Seberapa paham kamu tentang IKLH?</h2>
          <div className="card" style={{ marginTop: 28, maxWidth: 680 }}>
            {selesai ? (
              <div><h3>Skor kamu {skor} dari {SOAL.length}</h3><p style={{ margin: '10px 0 18px', color: 'var(--soft)' }}>{skor >= 4 ? 'Hebat, kamu sudah paham IKLH.' : 'Coba baca bagian Apa itu IKLH lalu ulangi kuisnya.'}</p><button className="btn" onClick={ulang}>Ulangi</button></div>
            ) : (
              <div>
                <small>Pertanyaan {i + 1} dari {SOAL.length}</small>
                <h3 style={{ marginTop: 6 }}>{soal[0]}</h3>
                {soal[1].map((o, k) => <button key={k} className={'opt' + (pil !== null && k === soal[2] ? ' ok' : '') + (pil === k && k !== soal[2] ? ' no' : '')} onClick={() => jawab(k)}>{o}</button>)}
                {pil !== null && <p style={{ marginTop: 14 }}><button className="btn sm" onClick={lanjut}>{i + 1 >= SOAL.length ? 'Lihat skor' : 'Berikutnya'}</button></p>}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <span className="kicker">Permainan</span>
          <h2>Tindakan ini memengaruhi apa?</h2>
          <Game />
        </div>
      </section>
      <section className="sec dark">
        <div className="topo" />
        <div className="wrap">
          <span className="kicker">Riwayat aturan</span>
          <h2>Dari undang-undang sampai metode terbaru</h2>
          <div className="tl">
            {LINI.map((l) => <div key={l[0]}><small style={{ color: '#C7D98A' }}>{l[0]}</small><br /><b style={{ color: '#F4EFE3' }}>{l[1]}</b><p style={{ color: '#CFDCCB' }}>{l[2]}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}

function Game() {
  const [k, setK] = useState(0);
  const [hasil, setHasil] = useState(null);
  const [b, setB] = useState(0);
  const it = ITEM[k];
  const pilih = (x) => { if (hasil) return; setHasil(x === it[1] ? 'ok' : 'no'); if (x === it[1]) setB(b + 1); };
  const next = () => { setK((k + 1) % ITEM.length); setHasil(null); };
  return (
    <div className="card" style={{ marginTop: 26, maxWidth: 680 }}>
      <p>Skor permainan: <b>{b}</b></p>
      <h3 style={{ margin: '8px 0' }}>{it[0]}</h3>
      <div className="tg" style={{ flexWrap: 'wrap' }}>
        {['Air', 'Udara', 'Lahan'].map((x) => <button key={x} onClick={() => pilih(x)}>{x}</button>)}
      </div>
      {hasil && <p style={{ marginTop: 14 }}>{hasil === 'ok' ? 'Tepat!' : 'Belum tepat. Jawaban yang benar: ' + it[1] + '.'} <button className="btn sm" onClick={next}>Lanjut</button></p>}
    </div>
  );
}
