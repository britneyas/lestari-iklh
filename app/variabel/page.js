import VarList from '../../components/VarList';
export const metadata = { title: 'Variabel penelitian | Lestari' };
export default function Variabel() {
  return (
    <section className="sec" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <span className="kicker">Dokumentasi data</span>
        <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Variabel yang digunakan dalam penelitian</h1>
        <p className="lead">Penelitian ini memakai 18 variabel penjelas (X1 sampai X18) pada 514 kabupaten/kota selama 2021 sampai 2025. Variabel yang dijelaskan adalah kategori IKLH (Kurang, Sedang, Baik). Sumber data penjelas adalah Badan Pusat Statistik (BPS) dan skor IKLH bersumber dari KLH/BPLH.</p>
        <VarList />
      </div>
    </section>
  );
}
