'use client';
import { useState, useRef, useEffect } from 'react';
import { rows, kategori, fmt, YEARS, VN, rataTahun, hitungKat } from '../lib/data';

const FAQ = [
  [['iklh', 'apa itu', 'indeks'], 'IKLH (Indeks Kualitas Lingkungan Hidup) adalah angka 0 sampai 100 yang merangkum kualitas air, udara, dan lahan. Untuk kabupaten/kota, bobotnya: Indeks Kualitas Air 37,6%, Indeks Kualitas Udara 40,5%, dan Indeks Kualitas Lahan 21,9%.'],
  [['kategori', 'kurang', 'sedang', 'baik'], 'Menurut Permen LH/BPLH 14/2025, kategori IKLH: Kurang (skor 60 atau kurang), Sedang (di atas 60 sampai 85), dan Baik (di atas 85).'],
  [['bobot', 'ika', 'iku', 'ikl'], 'Bobot IKLH kabupaten/kota: IKA (air) 0,376, IKU (udara) 0,405, IKL (lahan) 0,219.'],
  [['metode', '2025', 'bandingkan', 'sebanding'], 'Skor 2025 dihitung dengan metode baru, jadi tidak sepenuhnya sebanding dengan 2021 sampai 2024. Perhatikan catatan metode di grafik tren.'],
  [['lisa', 'klaster', 'spasial', 'low-low'], 'Klaster spasial (LISA) menandai wilayah yang skornya mirip dengan tetangganya. Low-Low berarti skor rendah dikelilingi wilayah bersekor rendah, jadi layak jadi prioritas.'],
  [['faktor', 'pengaruh', 'penyebab', 'gtwolr'], 'Faktor berpengaruh diperoleh dari model GTWOLR yang koefisiennya berbeda tiap wilayah. Hasilnya menunjukkan keterkaitan statistik, bukan sebab akibat.'],
  [['donasi', 'sumbang'], 'Lestari tidak menampung dana. Halaman Aksi hanya memuat tautan ke lembaga penyalur donasi.'],
  [['relawan', 'volunteer', 'kegiatan'], 'Lihat halaman Aksi untuk daftar kegiatan relawan terdekat dan cara bergabung.'],
  [['data', 'unduh', 'download'], 'Situs ini hanya menampilkan hasil analisis (kategori, klaster, tren, koefisien). Data mentah IKLH dan variabel penjelas tidak dibagikan.'],
  [['prioritas'], 'Halaman Prioritas mengurutkan wilayah berkategori Kurang, berklaster Low-Low, atau yang skornya turun sejak 2021.']
];

function jawab(t) {
  const s = t.toLowerCase();
  const w = rows.filter((r) => s.includes(r.nama.toLowerCase())).sort((a, b) => b.nama.length - a.nama.length)[0];
  if (w) {
    const a = w.skor[4], d = a - w.skor[0];
    let o = w.nama + ' (' + w.provNama + ') memiliki skor IKLH 2025 sebesar ' + fmt(a) + ', kategori ' + kategori(a) + '. Dibanding 2021 ' + (d >= 0 ? 'naik ' : 'turun ') + fmt(Math.abs(d)) + ' poin.';
    if (w.faktor[0]) o += ' Faktor yang paling berkaitan: ' + VN[w.faktor[0][0]] + '.';
    return o;
  }
  if (s.includes('rata') || s.includes('nasional')) return 'Rata-rata skor IKLH 514 kabupaten/kota pada ' + YEARS[4] + ' adalah ' + fmt(rataTahun(4), 2) + ' (2021: ' + fmt(rataTahun(0), 2) + ').';
  if (s.includes('berapa') && s.includes('kurang')) { const c = hitungKat(4); return 'Pada 2025 ada ' + c.Kurang + ' kabupaten/kota berkategori Kurang, ' + c.Sedang + ' Sedang, dan ' + c.Baik + ' Baik.'; }
  for (const [ks, a] of FAQ) if (ks.some((k) => s.includes(k))) return a;
  return 'Saya belum menemukan jawabannya. Coba tanyakan: apa itu IKLH, kategori IKLH, atau sebut nama kabupaten/kota, misalnya "Kota Bandung".';
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ b: true, t: 'Halo, saya Tanya Lestari. Tanyakan tentang IKLH, kategori, atau sebut nama kabupaten/kota.' }]);
  const [v, setV] = useState('');
  const end = useRef(null);
  useEffect(() => { if (end.current) end.current.scrollIntoView({ block: 'end' }); }, [msgs, open]);
  const kirim = (t) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { b: false, t }, { b: true, t: jawab(t) }]);
    setV('');
  };
  return (
    <>
      {open && (
        <div className="chat" role="dialog" aria-label="Tanya Lestari">
          <header>Tanya Lestari</header>
          <div className="msgs">
            {msgs.map((m, i) => <div key={i} className={'m ' + (m.b ? 'bot' : 'me')}>{m.t}</div>)}
            <div ref={end} />
          </div>
          <div className="qs">
            {['Apa itu IKLH?', 'Kategori IKLH', 'Berapa yang kurang?'].map((x) => <button key={x} onClick={() => kirim(x)}>{x}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); kirim(v); }}>
            <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Tulis pertanyaan" aria-label="Pertanyaan" />
            <button className="btn sm" type="submit">Kirim</button>
          </form>
        </div>
      )}
      <button className="chat-btn" onClick={() => setOpen(!open)} aria-label="Buka asisten Tanya Lestari">{open ? '×' : '🌿'}</button>
    </>
  );
}
