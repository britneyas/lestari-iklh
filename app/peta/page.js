import MapView from '../../components/MapView';
export const metadata = { title: 'Peta IKLH | Lestari' };
export default function Peta() {
  return (
    <section className="sec" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <span className="kicker">Peta interaktif</span>
        <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)' }}>Peta IKLH kabupaten/kota</h1>
        <p className="lead">Geser tahun, ganti lapisan antara kategori IKLH dan klaster spasial, lalu klik titik. Hasil wilayah terpilih muncul tepat di bawah peta.</p>
        <MapView />
      </div>
    </section>
  );
}
