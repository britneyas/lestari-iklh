'use client';
import { useState } from 'react';
import { rows } from '../lib/data';
export default function SearchBox() {
  const [q, setQ] = useState('');
  const go = (e) => {
    e.preventDefault();
    const t = q.trim().toLowerCase();
    const r = rows.find((x) => x.nama.toLowerCase() === t) || rows.find((x) => x.nama.toLowerCase().includes(t));
    window.location.href = r ? '/peta?w=' + r.id : '/peta';
  };
  return (
    <form className="search" onSubmit={go}>
      <input list="wilayah" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari kabupaten/kota, misalnya Kota Bandung" aria-label="Cari wilayah" />
      <datalist id="wilayah">{rows.map((r) => <option key={r.id} value={r.nama} />)}</datalist>
      <button className="btn" type="submit">Cari</button>
    </form>
  );
}
