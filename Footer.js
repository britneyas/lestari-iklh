import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <b style={{ color: '#F4EFE3', fontSize: '1.2rem' }}>Lestari</b>
            <p style={{ marginTop: 8 }}>Baca bumi, kabupaten demi kabupaten. Platform terbuka untuk memahami Indeks Kualitas Lingkungan Hidup (IKLH) 514 kabupaten/kota di Indonesia.</p>
            <p style={{ marginTop: 12 }}>Data bersumber dari publikasi IKLH resmi dan analisis spasial penelitian Britney Angeline Soeseno (Universitas Bina Nusantara). Hasil analisis menunjukkan keterkaitan, bukan sebab akibat.</p>
          </div>
          <div>
            <b style={{ color: '#F4EFE3' }}>Jelajahi</b>
            <p><Link href="/peta">Peta IKLH</Link></p>
            <p><Link href="/prioritas">Wilayah prioritas</Link></p>
            <p><Link href="/edukasi">Edukasi</Link></p>
            <p><Link href="/aksi">Aksi bersama</Link></p>
          </div>
          <div>
            <b style={{ color: '#F4EFE3' }}>Informasi</b>
            <p><Link href="/tentang">Metode dan batasan</Link></p>
            <p><Link href="/tentang#privasi">Kebijakan privasi</Link></p>
            <p>Donasi hanya diarahkan ke tautan lembaga penyalur. Situs ini tidak menampung dana.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
