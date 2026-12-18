'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { rows, YEARS, PROVS, VN, kategori, KAT_WARNA, LISA_WARNA, LISA_NAMA, LISA_ARTI, peringkat, fmt } from '../lib/data';

const W = 1034, H = 396;
const px = (lon) => (lon - 94.5) * 22;
const py = (lat) => (6.5 - lat) * 22;

export function Spark({ data, w = 220, h = 54 }) {
  const mn = Math.min(...data, 55), mx = Math.max(...data, 80);
  const pts = data.map((v, i) => [8 + (i * (w - 16)) / (data.length - 1), h - 8 - ((v - mn) / (mx - mn)) * (h - 16)]);
  const y60 = h - 8 - ((60 - mn) / (mx - mn)) * (h - 16);
  return (
    <svg viewBox={'0 0 ' + w + ' ' + h} width="100%" role="img" aria-label="Tren skor IKLH 2021 sampai 2025">
      <line x1="0" x2={w} y1={y60} y2={y60} stroke="#B5472A" strokeDasharray="3 3" strokeWidth="1" />
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#0F3D2E" strokeWidth="2.4" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.4" fill={KAT_WARNA[kategori(data[i])]} stroke="#fff" strokeWidth="1" />)}
    </svg>
  );
}

export function Profil({ r, tahun, onBack }) {
  if (!r) return <div className="card"><h3>Belum ada wilayah dipilih</h3><p style={{ marginTop: 8, color: 'var(--soft)' }}>Klik titik kabupaten/kota di peta atau cari namanya di kotak pencarian. Hasilnya akan tampil di sini.</p></div>;
  const s = r.skor[tahun];
  const k = kategori(s);
  const turun = r.skor[4] - r.skor[0];
  return (
    <div className="card hasil">
      <div className="hasilgrid">
        <div>
          <span className={'chip ' + k}>{k}</span>
          <h2 style={{ marginTop: 8, fontSize: 'clamp(1.5rem,3vw,2.1rem)' }}>{r.nama}</h2>
          <p style={{ color: 'var(--soft)' }}>Provinsi {r.provNama}</p>
          <p style={{ margin: '14px 0 2px', fontSize: '.85rem' }}>Skor IKLH {YEARS[tahun]}</p>
          <b style={{ fontFamily: 'var(--font-head)', fontSize: '3rem', color: 'var(--forest)', lineHeight: 1 }}>{fmt(s)}</b>
          <p style={{ fontSize: '.85rem', color: 'var(--soft)', marginTop: 6 }}>Peringkat {peringkat(r.id, tahun)} dari {rows.length} wilayah pada {YEARS[tahun]} (urut skor, bukan peringkat resmi).</p>
          {tahun === 4 && <p className="note" style={{ marginTop: 10 }}>Skor 2025 memakai metode penghitungan terbaru dan tidak sepenuhnya sebanding dengan 2021 sampai 2024.</p>}
        </div>
        <div>
          <p style={{ fontSize: '.85rem', fontWeight: 700 }}>Tren skor 2021 sampai 2025</p>
          <Spark data={r.skor} />
          <p style={{ fontSize: '.85rem', color: 'var(--soft)' }}>Perubahan 2021 ke 2025: <b>{turun >= 0 ? '+' : ''}{fmt(turun)}</b> poin.</p>
          <p style={{ fontSize: '.85rem', fontWeight: 700, marginTop: 14 }}>Komponen IKA, IKU, IKL</p>
          <p style={{ fontSize: '.85rem', color: 'var(--soft)' }}>Skor komponen per wilayah belum tersedia di data situs ini, jadi tidak ditampilkan.</p>
        </div>
        <div>
          <p style={{ fontSize: '.85rem', fontWeight: 700 }}>Klaster spasial {YEARS[tahun]}: {LISA_NAMA[r.lisa[tahun]]}</p>
          <p style={{ fontSize: '.88rem', color: 'var(--soft)', marginBottom: 12 }}>{LISA_ARTI[r.lisa[tahun]]}</p>
          <p style={{ fontSize: '.85rem', fontWeight: 700 }}>Faktor yang paling berkaitan (2025)</p>
          {r.faktor.length === 0 ? (
            <p style={{ fontSize: '.88rem', color: 'var(--soft)' }}>Model lokal untuk wilayah ini belum memberi koefisien yang stabil.</p>
          ) : (
            <ul style={{ listStyle: 'none', fontSize: '.88rem' }}>
              {r.faktor.map(([v, c]) => (
                <li key={v} style={{ marginTop: 6 }}>
                  <b>{c > 0 ? '▲' : '▼'} {VN[v]}</b>
                  <div style={{ color: 'var(--soft)' }}>{c > 0 ? 'Searah dengan peluang kategori IKLH lebih baik' : 'Berlawanan dengan peluang kategori IKLH lebih baik'} (koefisien lokal {fmt(c, 2)})</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="note">Hubungan di atas adalah keterkaitan statistik, bukan sebab akibat, dan belum disertai uji signifikansi per wilayah.</div>
      {onBack && <p style={{ marginTop: 14 }}><button className="btn sm" onClick={onBack}>Kembali ke peta</button></p>}
    </div>
  );
}

export default function MapView() {
  const [tahun, setTahun] = useState(4);
  const [layer, setLayer] = useState('kategori');
  const [prov, setProv] = useState(-1);
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState('');
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    try {
      const w = new URLSearchParams(window.location.search).get('w');
      if (w !== null && rows[parseInt(w, 10)]) { setSel(parseInt(w, 10)); setTimeout(() => { const el = document.getElementById('hasil'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 400); }
    } catch (e) {}
  }, []);

  const vb = useMemo(() => {
    let x0 = 0, y0 = 0, w = W, h = H;
    if (prov >= 0) {
      const rs = rows.filter((r) => r.prov === prov);
      const xs = rs.map((r) => px(r.lon)), ys = rs.map((r) => py(r.lat));
      const minx = Math.min(...xs) - 30, maxx = Math.max(...xs) + 30, miny = Math.min(...ys) - 30, maxy = Math.max(...ys) + 30;
      const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
      w = Math.max(maxx - minx, (maxy - miny) * (W / H), 120); h = w * (H / W);
      x0 = cx - w / 2; y0 = cy - h / 2;
    }
    const w2 = w / zoom, h2 = h / zoom;
    return [x0 + (w - w2) / 2, y0 + (h - h2) / 2, w2, h2];
  }, [prov, zoom]);

  const r0 = 3.4 * Math.sqrt(vb[2] / W) * 1.15;
  const hasil = q.length > 1 ? rows.filter((r) => r.nama.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];
  const warna = (r) => (layer === 'kategori' ? KAT_WARNA[kategori(r.skor[tahun])] : LISA_WARNA[r.lisa[tahun]]);

  const hasilRef = useRef(null);
  const mapRef = useRef(null);
  const pilih = (id) => {
    setSel(id);
    setTimeout(() => { if (hasilRef.current) hasilRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  };
  const kembali = () => { if (mapRef.current) mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const cnt = useMemo(() => {
    const rs = rows.filter((r) => prov < 0 || r.prov === prov);
    const c = { Kurang: 0, Sedang: 0, Baik: 0 };
    rs.forEach((r) => { c[kategori(r.skor[tahun])]++; });
    return { n: rs.length, ...c };
  }, [prov, tahun]);

  return (
    <div>
      <div className="tools" ref={mapRef} style={{ scrollMarginTop: 80 }}>
        <div className="tg" role="group" aria-label="Lapisan peta">
          <button className={layer === 'kategori' ? 'on' : ''} onClick={() => setLayer('kategori')}>Kategori IKLH</button>
          <button className={layer === 'lisa' ? 'on' : ''} onClick={() => setLayer('lisa')}>Klaster spasial</button>
        </div>
        <label>Provinsi{' '}
          <select value={prov} onChange={(e) => { setProv(parseInt(e.target.value, 10)); setZoom(1); }}>
            <option value={-1}>Seluruh Indonesia</option>
            {PROVS.map((p, i) => <option key={p} value={i}>{p}</option>)}
          </select>
        </label>
        <label>Tahun <b>{YEARS[tahun]}</b>{' '}
          <input type="range" min="0" max="4" value={tahun} onChange={(e) => setTahun(parseInt(e.target.value, 10))} aria-label="Tahun" />
        </label>
        <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 200 }}>
          <input type="text" placeholder="Cari kabupaten/kota" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari kabupaten atau kota"
            style={{ width: '100%', padding: '10px 16px', borderRadius: 99, border: '2px solid var(--forest)', font: 'inherit' }} />
          {hasil.length > 0 && (
            <div className="card" style={{ padding: 10, position: 'absolute', left: 0, right: 0, top: 48, zIndex: 20 }}>
              {hasil.map((r) => <button key={r.id} className="opt" style={{ marginTop: 4, padding: 8 }} onClick={() => { setQ(''); pilih(r.id); }}>{r.nama} <small style={{ color: 'var(--soft)' }}>({r.provNama})</small></button>)}
            </div>
          )}
        </div>
      </div>

      <div className="mapbox mapfull">
        <svg viewBox={vb.join(' ')} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Peta titik kabupaten dan kota menurut IKLH">
          <rect x="-400" y="-400" width="2400" height="1600" fill="#DDE6D2" />
          {[-10, -5, 0, 5].map((la) => <line key={la} x1="-400" x2="1800" y1={py(la)} y2={py(la)} stroke="#B9C9AA" strokeWidth=".6" />)}
          {[100, 110, 120, 130, 140].map((lo) => <line key={lo} y1="-400" y2="900" x1={px(lo)} x2={px(lo)} stroke="#B9C9AA" strokeWidth=".6" />)}
          {rows.map((r) => {
            const dim = prov >= 0 && r.prov !== prov;
            return (
              <circle key={r.id} cx={px(r.lon)} cy={py(r.lat)} r={sel === r.id ? r0 * 1.9 : r0} fill={warna(r)} opacity={dim ? 0.2 : sel === r.id ? 1 : 0.82}
                stroke={sel === r.id ? '#14201A' : '#fff'} strokeWidth={sel === r.id ? r0 * 0.5 : r0 * 0.15} style={{ cursor: 'pointer' }}
                tabIndex={dim ? -1 : 0} role="button" aria-label={r.nama + ', skor ' + fmt(r.skor[tahun])}
                onKeyDown={(e) => { if (e.key === 'Enter') pilih(r.id); }}
                onClick={() => pilih(r.id)}><title>{r.nama + ': ' + fmt(r.skor[tahun])}</title></circle>
            );
          })}
        </svg>
        <div style={{ position: 'absolute', right: 12, top: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button className="btn sm" aria-label="Perbesar" onClick={() => setZoom(Math.min(zoom * 1.6, 12))}>+</button>
          <button className="btn sm" aria-label="Perkecil" onClick={() => setZoom(Math.max(zoom / 1.6, 1))}>-</button>
          <button className="btn sm ghost" aria-label="Atur ulang zoom" style={{ background: '#fff' }} onClick={() => setZoom(1)}>1x</button>
        </div>
      </div>

      <div className="legend" style={{ justifyContent: 'space-between' }}>
        <div className="legend" style={{ marginTop: 0 }}>
          {layer === 'kategori'
            ? ['Kurang', 'Sedang', 'Baik'].map((k) => <span key={k}><i style={{ background: KAT_WARNA[k] }} />{k}</span>)
            : LISA_NAMA.map((n, i) => <span key={n}><i style={{ background: LISA_WARNA[i] }} />{n}</span>)}
        </div>
        <span style={{ color: 'var(--soft)' }}>{cnt.n} wilayah ditampilkan ({YEARS[tahun]}): Kurang {cnt.Kurang}, Sedang {cnt.Sedang}, Baik {cnt.Baik}</span>
      </div>
      <p className="note">Setiap titik adalah satu kabupaten/kota pada koordinat pusatnya, bukan batas wilayah. Titik yang rapat di Jawa dapat saling menutup: pilih provinsi atau perbesar untuk memisahkannya. Skor 2025 memakai metode baru sehingga tidak sepenuhnya sebanding dengan 2021 sampai 2024.</p>

      <div ref={hasilRef} id="hasil" style={{ scrollMarginTop: 80, marginTop: 30 }}>
        <span className="kicker">Hasil wilayah terpilih</span>
        <Profil r={sel === null ? null : rows[sel]} tahun={tahun} onBack={sel === null ? null : kembali} />
      </div>
    </div>
  );
}
