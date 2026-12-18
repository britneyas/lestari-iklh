import Metode from '../../components/Metode';
import Link from 'next/link';
export const metadata = { title: 'Cara pengukuran IKLH | Lestari' };
export default function MetodePage() {
  return (
    <section className="sec" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <span className="kicker">Cara pengukuran</span>
        <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Bagaimana IKLH dihitung?</h1>
        <p className="lead">Dari parameter di lapangan sampai satu angka 0 sampai 100, lalu dibaca secara spasial dalam penelitian ini.</p>
        <div style={{ marginTop: 32 }}><Metode /></div>
        <p style={{ marginTop: 26 }}><Link href="/peta" className="btn">Jelajahi data</Link> <Link href="/variabel" className="btn ghost" style={{ marginLeft: 8 }}>Variabel penelitian</Link></p>
      </div>
    </section>
  );
}
