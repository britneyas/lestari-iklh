import Link from 'next/link';

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 3 C32 6 37 18 33 30 C29 37 17 38 8 33 C2 24 6 8 20 3Z" fill="#0F3D2E" />
      <path d="M12 31 C16 22 22 15 29 10" stroke="#C7D98A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M18 24 C21 24 24 23 26 21 M21 19 C23 19 25 18 27 16" stroke="#C7D98A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="brand"><Logo />Lestari</Link>
        <nav aria-label="Menu utama">
          <ul>
            <li><Link href="/peta">Peta</Link></li>
            <li><Link href="/prioritas">Prioritas</Link></li>
            <li><Link href="/metode">Metode</Link></li>
            <li><Link href="/variabel">Variabel</Link></li>
            <li><Link href="/edukasi">Edukasi</Link></li>
            <li><Link href="/aksi">Aksi</Link></li>
            <li><Link href="/tentang">Tentang</Link></li>
            <li><Link href="/peta" className="cta">Jelajahi Peta</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
