// Daftar 18 variabel penjelas yang dipakai di analisis (X1 sampai X18, urutan sama dengan keluaran model).
// Nama dan skala mengikuti Tabel 3.3 proposal; sumber: BPS (variabel penjelas) dan KLH/BPLH (IKLH).
export const KELOMPOK = [
  { id: 'A', nama: 'Karakteristik demografi', desc: 'Besar, kepadatan, dan pertumbuhan penduduk.' },
  { id: 'B', nama: 'Karakteristik ekonomi', desc: 'Pendapatan, pengangguran, dan struktur sektor ekonomi.' },
  { id: 'C', nama: 'Pembangunan sosial', desc: 'Kemiskinan, pendidikan, dan pembangunan manusia.' },
  { id: 'D', nama: 'Infrastruktur dan layanan dasar', desc: 'Akses sanitasi dan air minum layak.' }
];
// [indeks VN, kode, kelompok, definisi ringkas, satuan, peran]
export const VAR = [
  [0, 'X1', 'A', 'Jumlah penduduk kabupaten/kota', 'ribu jiwa'],
  [1, 'X2', 'A', 'Jumlah penduduk per satuan luas wilayah', 'jiwa/km²'],
  [2, 'X3', 'A', 'Laju pertambahan penduduk per tahun', '%'],
  [3, 'X4', 'B', 'Persentase angkatan kerja yang menganggur', '%'],
  [4, 'X5', 'B', 'Produk domestik regional bruto dibagi jumlah penduduk', 'ribu rupiah'],
  [5, 'X6', 'C', 'Persentase penduduk di bawah garis kemiskinan (P0)', '%'],
  [6, 'X7', 'C', 'Ukuran gabungan kesehatan, pendidikan, dan standar hidup', 'indeks'],
  [7, 'X8', 'D', 'Persentase rumah tangga dengan akses sanitasi layak', '%'],
  [8, 'X9', 'D', 'Persentase rumah tangga dengan akses air minum layak', '%'],
  [9, 'X10', 'C', 'Perbandingan penduduk usia tidak produktif dengan usia produktif', '%'],
  [10, 'X11', 'C', 'Rata-rata lama sekolah penduduk dewasa', 'tahun'],
  [11, 'X12', 'B', 'PDRB per satuan luas wilayah', 'miliar rupiah/km²'],
  [12, 'X13', 'B', 'Kontribusi industri pengolahan terhadap PDRB', '%'],
  [13, 'X14', 'B', 'Kontribusi pertanian, kehutanan, dan perikanan terhadap PDRB', '%'],
  [14, 'X15', 'B', 'Kontribusi pertambangan dan penggalian terhadap PDRB', '%'],
  [15, 'X16', 'B', 'Kontribusi pengadaan air, pengelolaan sampah, limbah, dan daur ulang terhadap PDRB', '%'],
  [16, 'X17', 'B', 'Kontribusi konstruksi terhadap PDRB', '%'],
  [17, 'X18', 'B', 'Kontribusi transportasi dan pergudangan terhadap PDRB', '%']
].map(([i, kode, kel, def, sat]) => ({ i, kode, kel, def, sat }));
// Variabel yang disorot di beranda (indeks VN): IPM, kepadatan, miskin, rasio ketergantungan, pertanian, PDRB per kapita
export const SOROT = [6, 1, 5, 9, 13, 4];
