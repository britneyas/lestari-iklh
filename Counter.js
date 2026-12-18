'use client';
import { useEffect, useRef, useState } from 'react';
// Nilai akhir selalu dirender lebih dulu (server dan klien), sehingga tidak pernah menampilkan 0 saat data ada.
// Animasi hanya naik dari 90% ke nilai akhir setelah terlihat di layar.
export default function Counter({ to, dec = 0, suffix = '' }) {
  const valid = typeof to === 'number' && Number.isFinite(to);
  const [v, setV] = useState(valid ? to : null);
  const ref = useRef(null);
  useEffect(() => {
    if (!valid) return undefined;
    setV(to);
    if (typeof IntersectionObserver === 'undefined' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return undefined;
    let raf, t0;
    const step = (t) => {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / 900, 1);
      setV(to * (0.9 + 0.1 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
      else setV(to);
    };
    const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { raf = requestAnimationFrame(step); o.disconnect(); } });
    if (ref.current) o.observe(ref.current);
    return () => { o.disconnect(); cancelAnimationFrame(raf); setV(to); };
  }, [to, valid]);
  if (!valid || v === null) return <b ref={ref} title="Data belum tersedia">Data belum tersedia</b>;
  return <b ref={ref}>{v.toFixed(dec).replace('.', ',')}{suffix}</b>;
}
