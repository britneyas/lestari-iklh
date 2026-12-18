'use client';
import { useState } from 'react';
import { KELOMPOK, VAR, SOROT } from '../lib/variabel';
import { VN, POS, MEAN, fmt } from '../lib/data';

// Daftar lengkap 18 variabel penjelas. Tidak ada klaim signifikansi: kolom statistik hanya ringkasan koefisien lokal GTWOLR.
export default function VarList() {
  const [buka, setBuka] = useState(false);
  const [kel, setKel] = useState('semua');
  const tampil = VAR.filter((v) => kel === 'semua' || v.kel === kel);
  return (
    <div>
      <div className="tools">
        <div className="tg" role="group" aria-label="Kelompok variabel">
          <button className={kel === 'semua' ? 'on' : ''} onClick={() => setKel('semua')}>Semua (18)</button>
          {KELOMPOK.map((k) => <button key={k.id} className={kel === k.id ? 'on' : ''} onClick={() => setKel(k.id)}>{k.id}. {k.nama}</button>)}
        </div>
        <button className="btn sm ghost" onClick={() => setBuka(!buka)}>{buka ? 'Ringkas tampilan' : 'Tampilkan detail semua'}</button>
      </div>
      {KELOMPOK.filter((k) => kel === 'semua' || k.id === kel).map((k) => (
        <div key={k.id} style={{ marginBottom: 26 }}>
          <h3>{k.id}. {k.nama}</h3>
          <p style={{ color: 'var(--soft)', fontSize: '.92rem', marginBottom: 10 }}>{k.desc}</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="tb">
              <thead><tr><th>Kode</th><th>Variabel</th><th>Satuan</th><th>Status</th>{buka && <><th>Definisi singkat</th><th>Sumber dan periode</th><th>% wilayah koef. positif</th><th>Rata-rata koef.</th></>}</tr></thead>
              <tbody>
                {tampil.filter((v) => v.kel === k.id).map((v) => (
                  <tr key={v.kode}>
                    <td><b>{v.kode}</b></td>
                    <td>{VN[v.i]}</td>
                    <td>{v.sat}</td>
                    <td>{SOROT.includes(v.i) ? <span className="tag on">Disorot di beranda</span> : <span className="tag">Kandidat model</span>}</td>
                    {buka && <><td>{v.def}</td><td>BPS, 2021 sampai 2025</td><td>{fmt(POS[v.i])}%</td><td>{fmt(MEAN[v.i], 2)}</td></>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="note">Semua variabel di atas adalah kandidat penjelas yang dimasukkan ke model GTWOLR. Status &quot;Disorot di beranda&quot; hanya berarti ditampilkan sebagai contoh, bukan berarti paling signifikan. Kolom koefisien merangkum koefisien lokal model dan belum disertai uji signifikansi per wilayah. Hubungan yang ditunjukkan adalah keterkaitan statistik, bukan sebab akibat.</p>
    </div>
  );
}
