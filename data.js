// Data Materi Praktikum Fisika — Semester Ganjil 2026/2027 (Politeknik Negeri Bandung)
// Sumber: ANK 1AB + Modul A s.d. F

const MODULES = [
  {
    id: 'pengantar',
    code: 'ANK',
    title: 'Pengantar & Analisis Data',
    shortTitle: 'Analisis Data',
    color: '#6366f1',
    icon: '📊',
    desc: 'Pengukuran, ketidakpastian, angka penting, grafik KLT & NSS, MKT (manual, kalkulator, Excel LINEST), sumber kesalahan, dan kesimpulan.'
  },
  {
    id: 'gjb',
    code: 'A',
    title: 'Gerak Jatuh Bebas',
    shortTitle: 'Gerak Jatuh Bebas',
    color: '#0ea5e9',
    icon: '⬇️',
    desc: 'Menentukan percepatan gravitasi bumi (g) dari hubungan h vs t² dan v² vs h menggunakan pembatas cahaya (Light Barrier).'
  },
  {
    id: 'joule',
    code: 'B',
    title: 'Hukum Joule',
    shortTitle: 'Hukum Joule',
    color: '#f97316',
    icon: '🔥',
    desc: 'Konversi energi listrik menjadi kalor (W = VIt, Q = mcΔT), kalorimeter Dewar, koreksi pendinginan Newton, dan joulemeter.'
  },
  {
    id: 'resistor',
    code: 'C',
    title: 'Rangkaian Resistor',
    shortTitle: 'Rangkaian Resistor',
    color: '#10b981',
    icon: '⚡',
    desc: 'Hukum Ohm, Hukum Kirchhoff I & II, rangkaian seri, paralel, dan kombinasi serta pemasangan & polaritas alat ukur.'
  },
  {
    id: 'gay-lussac',
    code: 'D',
    title: 'Hukum Gay-Lussac',
    shortTitle: 'Hukum Gay-Lussac',
    color: '#ef4444',
    icon: '🌡️',
    desc: 'Hubungan tekanan dan suhu pada volume tetap (P/T = C), sensor tekanan Vernier, jumlah mol udara, dan ekstrapolasi suhu nol mutlak.'
  },
  {
    id: 'faktor-daya',
    code: 'E',
    title: 'Faktor Daya AC',
    shortTitle: 'Faktor Daya AC',
    color: '#8b5cf6',
    icon: '〰️',
    desc: 'Daya aktual & semu (P = Veff·Ieff·cos φ), impedansi RLC, sudut fase, kondisi resonansi, variasi R, dan dampak ekonomis.'
  },
  {
    id: 'boyle',
    code: 'F',
    title: 'Hukum Boyle',
    shortTitle: 'Hukum Boyle',
    color: '#14b8a6',
    icon: '🧪',
    desc: 'Gas ideal isotermal (PV = nRT = C) dalam pipa U raksa, pembuktian h = M(1/L)−N, tekanan udara luar (Bar), dan jumlah mol gas.'
  }
];

const FLASHCARDS = [
  // ==================== PENGANTAR & ANALISIS DATA (13 kartu) ====================
  {
    id: 'ank-1',
    module: 'pengantar',
    tag: 'Pengukuran',
    front: 'Bagaimana cara menuliskan pelaporan hasil pengukuran tunggal dan menentukan ketidakpastian mutlaknya?',
    back: `Ditulis dalam bentuk <strong>x = x₀ ± Δx</strong>, dengan:<br>
    • <strong>x₀</strong> = nilai pendekatan (hasil pembacaan alat ukur)<br>
    • <strong>Δx</strong> = ketidakpastian mutlak = <strong>½ × skala terkecil alat ukur</strong><br>
    • Ketidakpastian relatif = <strong>(Δx / x) × 100%</strong><br>
    Makin kecil Δx makin <em>tepat</em> (presisi), makin kecil ketidakpastian relatif makin <em>teliti</em> (akurat), dan makin banyak angka penting yang boleh disertakan.`
  },
  {
    id: 'ank-2',
    module: 'pengantar',
    tag: 'Konsep Dasar',
    front: 'Apa perbedaan antara Ketelitian (Akurasi), Ketepatan (Presisi), dan Kesalahan (Ketidakpastian)?',
    back: `• <strong>Ketelitian (Akurasi)</strong>: seberapa dekat hasil pembacaan alat ukur dengan nilai sebenarnya.<br>
    • <strong>Ketepatan (Presisi)</strong>: kemampuan alat ukur menghasilkan pembacaan yang konsisten/serupa saat diulang.<br>
    • <strong>Kesalahan (Ketidakpastian)</strong>: penyimpangan nilai hasil ukur dari nilai yang sebenarnya.`
  },
  {
    id: 'ank-3',
    module: 'pengantar',
    tag: 'Angka Penting',
    front: 'Sebutkan 5 aturan menentukan Angka Penting (AP), termasuk aturan garis bawah!',
    back: `1. Semua angka bukan nol adalah AP (<code>123,4</code> → 4 AP).<br>
    2. Nol di antara angka bukan nol adalah AP (<code>3,08</code> → 3 AP; <code>50,09</code> → 4 AP).<br>
    3. Nol di belakang koma desimal setelah angka bukan nol adalah AP (<code>4,30</code> → 3 AP; <code>0,2200</code> → 4 AP).<br>
    4. Nol di sebelah kiri angka bukan nol <strong>bukan</strong> AP (<code>0,21</code> → 2 AP; <code>0,008</code> → 1 AP).<br>
    5. <strong>Tanda garis bawah</strong> menunjukkan angka penting terakhir (misal <code>73<u>5</u>2</code> → 3 AP; <code>8<u>0</u>,56</code> → 2 AP).`
  },
  {
    id: 'ank-4',
    module: 'pengantar',
    tag: 'Angka Penting',
    front: 'Bagaimana aturan operasi hitung Angka Penting untuk perkalian/pembagian vs penjumlahan/pengurangan?',
    back: `• <strong>Perkalian & Pembagian</strong>: hasil memiliki jumlah AP sama dengan bilangan yang punya <strong>AP paling sedikit</strong>.<br>
    Contoh: <code>50,1 (3 AP) × 3,0 (2 AP) = 150,3 → 1,5 × 10²</code> (2 AP).<br>
    • <strong>Penjumlahan & Pengurangan</strong>: hasil hanya boleh memiliki <strong>satu angka taksiran</strong> (mengikuti angka desimal paling sedikit).<br>
    Contoh: <code>21,5 + 2,13 = 23,63 → 23,6</code> (3 AP).`
  },
  {
    id: 'ank-5',
    module: 'pengantar',
    tag: 'Grafik & KLT',
    front: 'Apa saja 7 kelengkapan wajib grafik pada kertas milimeter blok dan apa itu Garis Lurus Terbaik (KLT)?',
    back: `<strong>7 Kelengkapan Grafik:</strong><br>
    1. Judul grafik &nbsp; 2. Label sumbu beserta satuan &nbsp; 3. Dibuat dengan NSS (Nilai Satuan Skala)<br>
    4. Titik sentroid (x̄, ȳ) &nbsp; 5. Persamaan garis &nbsp; 6. Titik potong sumbu X & Y &nbsp; 7. Gradien (tan α)<br><br>
    <strong>Garis Lurus Terbaik (KLT)</strong>: garis lurus yang ditarik melalui titik sentroid sehingga jumlah simpangan titik di atas dan di bawah garis kira-kira seimbang.`
  },
  {
    id: 'ank-6',
    module: 'pengantar',
    tag: 'MKT Manual',
    front: 'Tuliskan rumus Metode Kuadrat Terkecil (MKT) manual untuk mencari gradien (b) dan intersep (a) pada Y = a + bX!',
    back: `<strong>Gradien (b):</strong><br>
    <code>b = [ n·Σ(xy) − (Σx)(Σy) ] / [ n·Σ(x²) − (Σx)² ]</code><br><br>
    <strong>Intersep (a):</strong><br>
    <code>a = [ (Σx²)(Σy) − (Σx)(Σxy) ] / [ n·Σ(x²) − (Σx)² ]</code><br>
    atau lebih ringkas: <code>a = ȳ − b·x̄</code><br>
    dengan <em>n</em> = jumlah pasangan data (x, y).`
  },
  {
    id: 'ank-7',
    module: 'pengantar',
    tag: 'NSS',
    front: 'Bagaimana cara menghitung NSS (Nilai Satuan Skala) pada kertas milimeter berukuran 200 mm × 300 mm?',
    back: `Sisakan margin 10 mm di tiap pinggir sehingga area efektif = <strong>180 mm × 280 mm</strong>.<br>
    <code>NSS = (Nilai data maksimum dibulatkan ke atas) / (Panjang efektif sumbu dalam mm)</code><br>
    Contoh (Slide ANK): data t maks 13 s → bulatkan ke 15 s → <code>NSS-t = 15 s / 180 mm = 0,0833 s/mm</code>.<br>
    Data v maks 38 m/s → bulatkan ke 40 m/s → <code>NSS-v = 40 / 280 = 0,143 (m/s)/mm</code>.`
  },
  {
    id: 'ank-8',
    module: 'pengantar',
    tag: 'Laporan',
    front: 'Bagaimana aturan penulisan Sumber Kesalahan dan Kesimpulan yang baik dalam laporan praktikum?',
    back: `• <strong>Sumber Kesalahan</strong>: pilih 1–3 faktor paling dominan yang berkaitan langsung dengan besaran ukur, jelaskan <em>penyebab & pengaruhnya</em> secara objektif/teknis (jangan menyalahkan praktikan), kaitkan dengan kondisi eksperimen nyata vs ideal.<br>
    • <strong>Kesimpulan</strong>: jawab tujuan praktikum, cantumkan hasil kuantitatif + satuan, bandingkan dengan teori/nilai acuan, sebutkan singkat 1–2 penyebab selisih, tulis padat (1 paragraf / 3–5 kalimat) tanpa mengulang teori.`
  },
  {
    id: 'ank-9',
    module: 'pengantar',
    tag: 'MKT Kalkulator',
    front: 'Bagaimana langkah menghitung regresi linear (A dan B) pada kalkulator ilmiah (CASIO fx-350MS / Mode STAT A+BX)?',
    back: `<strong>CASIO fx-350MS:</strong><br>
    1. Reset: <code>SHIFT → MODE → 2 → = → AC</code>.<br>
    2. Masuk mode: <code>MODE (2×) → REG (3) → Lin (1)</code>.<br>
    3. Input tiap pasangan data: ketik <code>X</code>, tekan koma <code>,</code>, ketik <code>Y</code>, tekan <code>M+</code>.<br>
    4. Lihat hasil: <code>SHIFT → 2 → panah kanan (2×)</code> → pilih <code>A (1)</code> atau <code>B (2)</code> → <code>=</code>.<br><br>
    <strong>CASIO ES/EX (Mode STAT):</strong><br>
    <code>MODE → STAT → A+BX (2)</code> → isi tabel X & Y → <code>AC</code> → <code>SHIFT → 1 → REG (5)</code> → pilih <code>A (1)</code> / <code>B (2)</code> → <code>=</code>.`
  },
  {
    id: 'ank-10',
    module: 'pengantar',
    tag: 'MKT Excel',
    front: 'Bagaimana cara membaca output fungsi LINEST pada Microsoft Excel untuk regresi linear?',
    back: `Fungsi <code>LINEST</code> di Ms. Excel menghasilkan tabel output berukuran <strong>2 × 5 sel</strong>.<br>
    Pada baris pertama output:<br>
    • <strong>Kolom 1 (mis. sel E2)</strong> = nilai <strong>kemiringan / gradien (b)</strong>.<br>
    • <strong>Kolom 2 (mis. sel F2)</strong> = nilai <strong>intersep (a)</strong>.<br>
    <em>Catatan:</em> Urutan output LINEST adalah gradien dulu baru intersep (kebalikan dari urutan A lalu B di kalkulator).`
  },
  {
    id: 'ank-11',
    module: 'pengantar',
    tag: 'Linearisasi Grafik',
    front: 'Bagaimana pemetaan sumbu Y, X, gradien (b), dan intersep (a) untuk rumus fisika GLBB, GJB, dan Gas Ideal Isotermal?',
    back: `Dipetakan ke bentuk umum <code>Y = a + bX</code>:<br>
    1. <code>v = v₀ + a·t</code> → <strong>Y = v</strong>, <strong>X = t</strong>, <strong>b = a</strong> (percepatan), <strong>a = v₀</strong>.<br>
    2. <code>h = ½ g t²</code> → <strong>Y = h</strong>, <strong>X = t²</strong>, <strong>b = ½ g</strong>, <strong>a = 0</strong>.<br>
    3. <code>PV = nRT</code> (isotermal) → <strong>Y = P</strong>, <strong>X = 1/V</strong>, <strong>b = nRT</strong>, <strong>a = 0</strong>.`
  },
  {
    id: 'ank-12',
    module: 'pengantar',
    tag: 'Alat Ukur',
    front: 'Apa yang dimaksud pengukuran, alat ukur (AU), dan peran transduser di dalam alat ukur?',
    back: `• <strong>Pengukuran</strong>: kegiatan membandingkan nilai besaran yang diukur dengan alat ukur yang ditetapkan sebagai satuan.<br>
    • <strong>Alat Ukur (AU)</strong>: peralatan untuk mengetahui nilai besaran fisika yang tidak bisa langsung ditanggapi panca indra.<br>
    • <strong>Transduser</strong>: komponen pengubah di dalam AU yang mentransformasikan besaran fisika terukur menjadi besaran mekanis/tampilan yang mudah dibaca panca indra.`
  },
  {
    id: 'ank-13',
    module: 'pengantar',
    tag: 'Tata Tertib & Penilaian',
    front: 'Sebutkan bobot penilaian laporan praktikum Fisika Polban dan aturan penting pelaksanaan praktikum!',
    back: `<strong>Bobot Laporan (Total 100):</strong><br>
    • Tugas & Tes Pendahuluan: <strong>20</strong> &nbsp;|&nbsp; Data Ruang & Percobaan: <strong>20</strong><br>
    • Pertanyaan & Analisis: <strong>25</strong> &nbsp;|&nbsp; Simpulan: <strong>15</strong><br>
    • Sumber Kesalahan: <strong>10</strong> &nbsp;|&nbsp; Daftar Pustaka: <strong>10</strong><br><br>
    <strong>Aturan Wajib:</strong> Tugas Pendahuluan dikerjakan perorangan sebelum praktikum (tanpa TP = dilarang praktik & tidak ada susulan); toleransi telat maks <strong>10 menit</strong>; jurnal wajib diisi dengan <strong>pulpen</strong>.`
  },

  // ==================== MODUL A: GERAK JATUH BEBAS (9 kartu) ====================
  {
    id: 'gjb-1',
    module: 'gjb',
    tag: 'Teori Dasar',
    front: 'Apa tujuan percobaan Gerak Jatuh Bebas dan dua rumus utama yang digunakan?',
    back: `<strong>Tujuan:</strong> Menentukan nilai percepatan gravitasi bumi (<em>g</em>) melalui percobaan Gerak Jatuh Bebas.<br><br>
    <strong>Rumus (tanpa kecepatan awal, v₀ = 0):</strong><br>
    1. Ketinggian terhadap waktu: <code>h = ½ · g · t²</code><br>
    2. Kecepatan terhadap ketinggian: <code>v = √(2gh)</code> atau <code>v² = 2gh</code>`
  },
  {
    id: 'gjb-2',
    module: 'gjb',
    tag: 'Linearisasi Grafik',
    front: 'Bagaimana menentukan nilai g dari grafik h terhadap t²?',
    back: `Persamaan <code>h = ½ g t²</code> dipetakan ke persamaan garis linear <code>Y = A + B·X</code>:<br>
    • Sumbu Y (ordinat) = <strong>h</strong> (m)<br>
    • Sumbu X (absis) = <strong>t²</strong> (s²)<br>
    • Gradien garis <strong>B = ½ g</strong><br>
    Maka: <strong>g = 2 × B</strong> (m/s²).`
  },
  {
    id: 'gjb-3',
    module: 'gjb',
    tag: 'Linearisasi Grafik',
    front: 'Bagaimana menentukan nilai g dari grafik v² terhadap h?',
    back: `Dari <code>v = √(2gh)</code> → kuadratkan kedua ruas: <code>v² = 2g · h</code>.<br>
    Dipetakan ke <code>Y = A + B·X</code>:<br>
    • Sumbu Y (ordinat) = <strong>v²</strong> (m²/s²)<br>
    • Sumbu X (absis) = <strong>h</strong> (m)<br>
    • Gradien garis <strong>B = 2g</strong><br>
    Maka: <strong>g = B / 2</strong> (m/s²).`
  },
  {
    id: 'gjb-4',
    module: 'gjb',
    tag: 'Eksperimen',
    front: 'Bagaimana cara mengukur kelajuan bola (v) saat melewati Pembatas Cahaya (Light Barrier / LB)?',
    back: `Ukur diameter bola <strong>d</strong> menggunakan jangka sorong, lalu catat waktu penggelapan sensor cahaya oleh bola <strong>Δt</strong> pada pencacah digital.<br>
    Kelajuan bola dihitung dengan:<br>
    <code>v = d / Δt</code><br>
    Setiap ketinggian (7 titik: 0,10 m s.d. 0,40 m) diulang 3 kali lalu diambil rata-ratanya untuk bola besar dan bola kecil.`
  },
  {
    id: 'gjb-5',
    module: 'gjb',
    tag: 'Analisis',
    front: 'Apakah massa atau ukuran bola logam secara teoritis memengaruhi nilai percepatan gravitasi g? Mengapa hasil praktikum bisa sedikit berbeda?',
    back: `Secara teoritis di ruang hampa, <strong>massa/ukuran bola tidak memengaruhi g</strong> (semua benda jatuh dengan percepatan sama).<br>
    Di praktikum, perbedaan kecil bisa terjadi karena: <strong>hambatan udara</strong> (luas penampang berbeda), <strong>ketidaktepatan pengukuran h dan d</strong>, <strong>kemiringan jatuhnya bola</strong> melewati sensor cahaya (tidak tepat di diameter tengah), serta keterlambatan lepas magnet penahan.`
  },
  {
    id: 'gjb-6',
    module: 'gjb',
    tag: 'Kinematika',
    front: 'Jika benda dilempar vertikal ke atas dengan laju awal v₀ dari ketinggian h di atas lantai, berapa waktu t dan laju v saat mencapai lantai?',
    back: `• <strong>Waktu mencapai lantai:</strong><br>
    <code>t = [ v₀ + √(v₀² + 2gh) ] / g</code><br>
    • <strong>Laju saat mencapai lantai:</strong><br>
    <code>v = √(v₀² + 2gh)</code><br>
    Jika <code>v₀ = 0</code>, keduanya menyederhana menjadi <code>t = √(2h/g)</code> dan <code>v = √(2gh)</code>.`
  },
  {
    id: 'gjb-7',
    module: 'gjb',
    tag: 'Tugas Pendahuluan',
    front: 'Pada TP Modul A No. 3c & 3d, bagaimana cara menentukan M, N dari h = M(1/L) − N dan ρ dari R = ρ(l/A) secara grafis?',
    back: `• <strong>Rumus <code>h = M(1/L) − N</code>:</strong><br>
    Ordinat <code>Y = h</code>, Absis <code>X = 1/L</code> → gradien garis = <strong>M</strong>, dan titik potong sumbu Y = <strong>−N</strong> (sehingga <code>N = −intersep</code>).<br><br>
    • <strong>Rumus <code>R = ρ(l/A)</code>:</strong><br>
    Ordinat <code>Y = R</code>, Absis <code>X = l</code> (panjang kawat) → gradien garis <code>B = ρ/A</code>, sehingga hambatan jenis <strong><code>ρ = B × A</code></strong>.`
  },
  {
    id: 'gjb-8',
    module: 'gjb',
    tag: 'Prosedur Alat',
    front: 'Apa perbedaan antara waktu t (t₁) dan waktu Δt (t₂) yang diukur pencacah digital pada percobaan GJB?',
    back: `• <strong>t (waktu jatuh)</strong>: selang waktu sejak bola dilepaskan dari penahan (saklar <em>built-in</em> pencacah digital) hingga menyentuh/melewati pembatas cahaya (LB) pada jarak <code>h</code>. Dipakai untuk grafik <code>h vs t²</code>.<br>
    • <strong>Δt (waktu penggelapan)</strong>: selang waktu singkat saat diameter bola <code>d</code> menghalangi berkas cahaya di sensor LB. Dipakai untuk menghitung laju sesaat <code>v = d / Δt</code> pada grafik <code>v² vs h</code>.`
  },
  {
    id: 'gjb-9',
    module: 'gjb',
    tag: 'Olah Data',
    front: 'Mengapa pada laporan Modul A nilai g dari MKT (g₄, g₇) biasanya lebih akurat dibanding metode grafik manual (g₃, g₆)?',
    back: `Karena <strong>Metode Kuadrat Terkecil (MKT)</strong> menghitung gradien secara matematis eksak dengan meminimalkan jumlah kuadrat simpangan seluruh titik data.<br>
    Sedangkan <strong>metode grafik manual (KLT)</strong> bergantung pada ketepatan visual saat memplot titik, menarik garis lurus terbaik, dan membaca koordinat di kertas milimeter blok.`
  },

  // ==================== MODUL B: HUKUM JOULE (9 kartu) ====================
  {
    id: 'joule-1',
    module: 'joule',
    tag: 'Teori Dasar',
    front: 'Apa bunyi Hukum Joule dan tuliskan persamaan energi listrik (W) serta kalor (Q) beserta satuan SI-nya!',
    back: `<strong>Hukum Joule:</strong> Energi listrik yang terjadi pada kawat berarus listrik dapat diubah menjadi kalor (hukum kekekalan energi).<br><br>
    1. <code>W = V · I · t</code> (atau <code>I²·R·t</code>)<br>
    &nbsp;&nbsp;&nbsp;W (Joule), V (Volt), I (Ampere), t (sekon).<br>
    2. <code>Q = m · c · [T(t) − T(0)] = m · c · ΔT</code><br>
    &nbsp;&nbsp;&nbsp;Q (Joule), m (kg), c (J/kg·K atau J/kg·°C), T (K atau °C).`
  },
  {
    id: 'joule-2',
    module: 'joule',
    tag: 'Koreksi Newton',
    front: 'Mengapa pada percobaan Hukum Joule diperlukan Koreksi Pendinginan Newton?',
    back: `Selama kawat memanaskan air di dalam kalorimeter, sebagian kalor <strong>terlepas ke lingkungan (ruangan)</strong> karena suhu kalorimeter lebih tinggi dari suhu ruang (T<sub>r</sub>).<br>
    Akibatnya suhu puncak terukur (T₁) lebih rendah dari suhu idealnya. Koreksi Newton menghitung tambahan suhu hilang <strong>ΔT₁</strong> sehingga diperoleh <code>T<sub>max</sub> = T₁ + ΔT₁</code>.`
  },
  {
    id: 'joule-3',
    module: 'joule',
    tag: 'Koreksi Newton',
    front: 'Tuliskan langkah dan rumus lengkap Koreksi Newton untuk mencari ΔT sebenarnya!',
    back: `1. Hitung suhu ruang rata-rata <strong>T<sub>r</sub></strong> dan suhu rata-rata pendinginan <strong>T<sub>c</sub> = (T₁ + T₂)/2</strong>.<br>
    2. Cari konstanta pendinginan <strong>k</strong> dari fase pendinginan (Δt₂):<br>
    <code>(T₁ − T₂) / Δt₂ = k · (T<sub>c</sub> − T<sub>r</sub>)</code><br>
    3. Cari koreksi suhu <strong>ΔT₁</strong> selama pemanasan (Δt₁):<br>
    <code>ΔT₁ / Δt₁ = k · [ (T₀ + T₁)/2 − T<sub>r</sub> ]</code><br>
    4. Hitung <code>T<sub>max</sub> = T₁ + ΔT₁</code> dan <code>ΔT = T<sub>max</sub> − T₀</code>.`
  },
  {
    id: 'joule-4',
    module: 'joule',
    tag: 'Konstanta Bahan',
    front: 'Sebutkan nilai kalor jenis (c) dalam satuan SI (J/kg·K) untuk Air, Aluminium, Gelas/Kaca, dan Baja!',
    back: `• <strong>Air</strong>: ≈ 4.186 J/(kg·K) (atau 4.200 J/kg·K)<br>
    • <strong>Aluminium</strong>: ≈ 900 J/(kg·K)<br>
    • <strong>Gelas / Kaca</strong>: ≈ 840 J/(kg·K)<br>
    • <strong>Baja</strong>: ≈ 460 – 500 J/(kg·K)`
  },
  {
    id: 'joule-5',
    module: 'joule',
    tag: 'Eksperimen',
    front: 'Bagaimana prosedur pengambilan data suhu pada Hukum Joule dan apa arti kemiringan grafik Q terhadap W?',
    back: `• Air dipanaskan selama <strong>2 menit (120 s)</strong> sambil diaduk pelan, suhu dicatat tiap 15 detik.<br>
    • Setelah 120 s power supply dimatikan (OFF), namun pencatatan suhu tetap dilanjutkan hingga <strong>4 menit kemudian (total 360 s)</strong> untuk mendapatkan kurva pendinginan.<br>
    • Pada percobaan Joulemeter, grafik <strong>Q terhadap W</strong> memiliki kemiringan <code>Q / W</code>. Idealnya <code>Q / W = 1</code> (100% energi listrik jadi kalor).`
  },
  {
    id: 'joule-6',
    module: 'joule',
    tag: 'Alat & Prosedur',
    front: 'Mengapa pada percobaan Hukum Joule digunakan kalorimeter penyekat Dewar dan air harus diaduk pelan?',
    back: `• <strong>Penyekat Dewar</strong>: memiliki dinding ganda vakum untuk <strong>meminimalkan kehilangan kalor</strong> secara konduksi dan konveksi ke udara luar.<br>
    • <strong>Diaduk pelan</strong>: agar distribusi suhu air di dalam kalorimeter <strong>merata (homogen)</strong> sehingga pembacaan sensor termometer akurat, namun tidak terlalu cepat agar energi mekanik pengadukan tidak menambah kalor.`
  },
  {
    id: 'joule-7',
    module: 'joule',
    tag: 'Olah Data',
    front: 'Bagaimana cara menentukan massa air (m_air) dan mengapa rasio Q/W hasil percobaan sering sedikit lebih kecil dari 1?',
    back: `• Timbang kalorimeter kosong (<code>m₁</code>), lalu isi air hingga merendam kawat pemanas dan timbang lagi (<code>m₂</code>). Maka <strong><code>m<sub>air</sub> = m₂ − m₁</code></strong>.<br>
    • Rasio <strong><code>Q / W < 1</code></strong> terjadi karena sebagian energi listrik tidak hanya memanaskan air, melainkan juga <strong>diserap oleh dinding kalorimeter, kawat pemanas, pengaduk, dan sensor termometer</strong> (kapasitas kalor kalorimeter diabaikan di rumus), serta rugi kalor ke lingkungan.`
  },
  {
    id: 'joule-8',
    module: 'joule',
    tag: 'Koreksi Newton',
    front: 'Apa asumsi yang digunakan dalam rumus Koreksi Newton di Modul B dan bagaimana membaca T₀, T₁, T₂ dari grafik T vs t?',
    back: `• <strong>Asumsi:</strong> laju pendinginan bersifat <strong>linier</strong> (berlaku baik jika selisih suhu kalorimeter terhadap ruang tidak terlalu besar).<br>
    • <strong>T₀</strong> = suhu awal air saat <code>t = 0 s</code> (pemanas mulai ON).<br>
    • <strong>T₁</strong> = suhu puncak terukur tepat saat pemanas dimatikan (<code>t = Δt₁ = 120 s</code>).<br>
    • <strong>T₂</strong> = suhu akhir pada ujung fase pendinginan (<code>t = 360 s</code>, sehingga <code>Δt₂ = 240 s</code>).`
  },
  {
    id: 'joule-9',
    module: 'joule',
    tag: 'Joulemeter',
    front: 'Apa perbedaan utama antara Percobaan 1–2 (Voltmeter + Amperemeter) dengan Percobaan 3 (Joulemeter) pada Modul B?',
    back: `• <strong>Percobaan 1 & 2 (V & A):</strong> energi listrik dihitung manual dari <code>W = V·I·t</code> selama 2 menit + 4 menit pendinginan (total 360 s) untuk Koreksi Newton, menghasilkan satu rasio <code>Q/W</code> per massa air.<br>
    • <strong>Percobaan 3 (Joulemeter):</strong> Voltmeter & Amperemeter diganti <strong>Joulemeter</strong> yang langsung menampilkan energi listrik <code>W (J)</code> tiap 15 detik selama 2 menit (0–120 s), lalu dibuat grafik <strong>Q terhadap W</strong> untuk mencari kemiringannya.`
  },

  // ==================== MODUL C: RANGKAIAN RESISTOR (9 kartu) ====================
  {
    id: 'res-1',
    module: 'resistor',
    tag: 'Hukum Dasar',
    front: 'Tuliskan bunyi dan persamaan Hukum Ohm serta Hukum Kirchhoff I dan II!',
    back: `• <strong>Hukum Ohm:</strong> <code>R = V / I</code> (pada suhu konstan, tegangan sebanding dengan arus).<br>
    • <strong>Hukum Kirchhoff I (Arus / KCL):</strong> <code>Σ I<sub>masuk</sub> = Σ I<sub>keluar</sub></code> (jumlah arus masuk titik cabang sama dengan yang keluar).<br>
    • <strong>Hukum Kirchhoff II (Tegangan / KVL):</strong> <code>Σ ε + Σ (I · R) = 0</code> (jumlah aljabar ggl dan penurunan tegangan dalam loop tertutup sama dengan nol).`
  },
  {
    id: 'res-2',
    module: 'resistor',
    tag: 'Rangkaian Seri',
    front: 'Apa sifat-sifat rangkaian resistor SERI dan rumus hambatan penggantinya?',
    back: `1. Kuat arus di setiap resistor <strong>sama besar</strong>: <code>I₁ = I₂ = I<sub>total</sub></code><br>
    2. Tegangan sumber adalah <strong>jumlah tegangan</strong> tiap resistor: <code>ε = V₁ + V₂</code><br>
    3. Hambatan pengganti: <code>R<sub>seri</sub> = R₁ + R₂ + ...</code> (berfungsi sebagai pembagi tegangan).`
  },
  {
    id: 'res-3',
    module: 'resistor',
    tag: 'Rangkaian Paralel',
    front: 'Apa sifat-sifat rangkaian resistor PARALEL dan rumus hambatan penggantinya?',
    back: `1. Tegangan di setiap cabang <strong>sama besar</strong>: <code>ε = V₁ = V₂</code><br>
    2. Arus sumber adalah <strong>jumlah arus</strong> tiap cabang: <code>I<sub>total</sub> = I₁ + I₂</code><br>
    3. Hambatan pengganti: <code>1/R<sub>p</sub> = 1/R₁ + 1/R₂</code> → untuk 2 resistor: <code>R<sub>p</sub> = (R₁·R₂)/(R₁+R₂)</code> (pembagi arus, nilai R<sub>p</sub> selalu lebih kecil dari resistor terkecil).`
  },
  {
    id: 'res-4',
    module: 'resistor',
    tag: 'Alat Ukur',
    front: 'Bagaimana cara memasang Amperemeter dan Voltmeter pada rangkaian DC serta perhatikan polaritasnya?',
    back: `• <strong>Amperemeter (A)</strong> dipasang <strong>SERI</strong> dengan komponen yang diukur arusnya (memiliki hambatan dalam sangat kecil).<br>
    • <strong>Voltmeter (V)</strong> dipasang <strong>PARALEL</strong> mengapit ujung-ujung komponen yang diukur tegangannya (memiliki hambatan dalam sangat besar).<br>
    • <strong>Polaritas:</strong> kutub positif (+) alat ukur dihubungkan ke sisi yang lebih dekat dengan kutub positif (+) sumber tegangan DC.`
  },
  {
    id: 'res-5',
    module: 'resistor',
    tag: 'Analisis Konsep',
    front: 'Jika temperatur penghantar berubah, apakah Hukum Ohm masih berlaku? Jelaskan!',
    back: `<strong>Tidak sepenuhnya (non-ohmik)</strong> jika temperatur berubah signifikan. Hukum Ohm (<code>V/I = R = konstan</code>) hanya berlaku jika <strong>suhu penghantar konstan</strong>.<br>
    Pada logam, kenaikan suhu menyebabkan getaran atom meningkat sehingga <strong>hambatan listrik R bertambah</strong> (<code>R = R₀[1 + αΔT]</code>) dan grafik V terhadap I tidak lagi lurus sempurna.`
  },
  {
    id: 'res-6',
    module: 'resistor',
    tag: 'Rangkaian Kombinasi',
    front: 'Pada Gambar 3 modul (R₁ seri dengan R₂ ∥ R₃), bagaimana hubungan arus dan tegangannya?',
    back: `• <strong>Arus:</strong> <code>I<sub>sumber</sub> = I₁ = I₂ + I₃</code><br>
    • <strong>Tegangan:</strong> <code>V₂ = V₃</code> dan <code>V<sub>sumber</sub> = V₁ + V₂ = V₁ + V₃</code><br>
    • <strong>Hambatan total:</strong> <code>R<sub>total</sub> = R₁ + (R₂·R₃)/(R₂ + R₃)</code>.`
  },
  {
    id: 'res-7',
    module: 'resistor',
    tag: 'Prosedur Alat',
    front: 'Berapa jumlah Amperemeter dan Voltmeter yang dipasang pada masing-masing percobaan Seri, Paralel, dan Kombinasi di Modul C?',
    back: `1. <strong>Rangkaian Seri (Gambar 1):</strong> <strong>1 Amperemeter</strong> (arus sama di semua titik) dan <strong>3 Voltmeter</strong> (ukur V<sub>sumber</sub>, V₁, V₂).<br>
    2. <strong>Rangkaian Paralel (Gambar 2):</strong> <strong>3 Amperemeter</strong> (ukur I<sub>sumber</sub>, I₁, I₂) dan <strong>3 Voltmeter</strong> (ukur V<sub>sumber</sub>, V₁, V₂).<br>
    3. <strong>Rangkaian Kombinasi (Gambar 3):</strong> <strong>3 Amperemeter</strong> (ukur I₁, I₂, I₃) dan <strong>4 Voltmeter</strong> (ukur V<sub>sumber</sub>, V₁, V₂, V₃).`
  },
  {
    id: 'res-8',
    module: 'resistor',
    tag: 'Tugas Pendahuluan',
    front: 'Bagaimana penerapan Hukum Kirchhoff I (KCL) & II (KVL) pada rangkaian Seri, Paralel, dan Kombinasi (TP Modul C No. 4)?',
    back: `• <strong>Seri:</strong> KCL → tidak ada percabangan sehingga <code>I = I₁ = I₂</code>; KVL → 1 loop: <code>−ε + I·R₁ + I·R₂ = 0</code> (<code>ε = V₁ + V₂</code>).<br>
    • <strong>Paralel:</strong> KCL → di titik cabang <code>I<sub>sumber</sub> = I₁ + I₂</code>; KVL → 2 loop: <code>ε = V₁</code> dan <code>ε = V₂</code>.<br>
    • <strong>Kombinasi:</strong> KCL → <code>I₁ = I₂ + I₃</code>; KVL → loop 1: <code>ε = V₁ + V₂</code>, loop 2: <code>V₂ − V₃ = 0</code> (<code>V₂ = V₃</code>).`
  },
  {
    id: 'res-9',
    module: 'resistor',
    tag: 'Olah Data',
    front: 'Pada percobaan Modul C, mengapa nilai R dari grafik/MKT (Vsumber/I) bisa sedikit berbeda dengan R perhitungan teori maupun Ohmmeter?',
    back: `1. <strong>Hambatan internal rangkaian:</strong> kabel penghubung, kontak konektor, dan hambatan dalam amperemeter ikut menambah hambatan efektif terukur (sehingga <code>V<sub>sumber</sub> > V₁ + V₂</code> dan <code>R<sub>coba</sub> > R<sub>teori</sub></code>).<br>
    2. <strong>Pemanasan resistor</strong> saat dialiri arus menaikkan nilai R.<br>
    3. <strong>Toleransi resistor</strong> (nilai asli tidak persis sama dengan nominal) & <strong>resolusi/ketidakpastian alat ukur</strong>.`
  },

  // ==================== MODUL D: HUKUM GAY-LUSSAC (8 kartu) ====================
  {
    id: 'gl-1',
    module: 'gay-lussac',
    tag: 'Teori Dasar',
    front: 'Apa bunyi Hukum Gay-Lussac dan turunkan nilai konstanta C beserta satuannya dari persamaan gas ideal!',
    back: `Pada <strong>volume (V) dan jumlah mol (n) konstan</strong>, tekanan gas sebanding dengan suhu mutlaknya:<br>
    <code>P / T = C</code> atau <code>P = C · T</code><br><br>
    Dari gas ideal <code>PV = nRT</code> → <code>P / T = nR / V</code>.<br>
    Maka konstanta <strong>C = nR / V</strong> dengan satuan SI: <strong>Pa/K</strong> (atau N/(m²·K)).`
  },
  {
    id: 'gl-2',
    module: 'gay-lussac',
    tag: 'Konsep Fisika',
    front: 'Mengapa suhu dalam Hukum Gay-Lussac harus dinyatakan dalam skala Kelvin, bukan Celcius?',
    back: `Karena tekanan gas sebanding dengan energi kinetik rata-rata molekul, yang bernilai <strong>nol pada suhu nol mutlak (0 K = −273,15 °C)</strong>.<br>
    Pada skala Celcius, 0 °C bukan keadaan tanpa gerak molekul (tekanan tidak nol), bahkan bisa bernilai negatif sehingga perbandingan <code>P/T</code> tidak akan konstan (grafik tidak melewati titik asal 0,0).`
  },
  {
    id: 'gl-3',
    module: 'gay-lussac',
    tag: 'Gas Ideal',
    front: 'Sebutkan asumsi utama gas ideal dan mengapa udara pada praktikum (30–50 °C, ~1 atm) dapat dianggap gas ideal!',
    back: `<strong>Asumsi gas ideal:</strong><br>
    1. Volume partikel gas diabaikan dibanding volume wadah.<br>
    2. Tidak ada gaya tarik-menarik antar partikel.<br>
    3. Tumbukan antar partikel & dinding bersifat lenting sempurna.<br>
    4. Gerak partikel acak mengikuti hukum Newton.<br><br>
    Udara pada 30–50 °C & tekanan ~1 atm berada pada <strong>tekanan rendah dan suhu jauh di atas titik cairnya</strong>, sehingga jarak antar molekul renggang dan berperilaku sangat mendekati gas ideal.`
  },
  {
    id: 'gl-4',
    module: 'gay-lussac',
    tag: 'Grafik & Ekstrapolasi',
    front: 'Pada grafik P (Pa) terhadap T (°C), apa arti fisis gradien grafik dan titik potong terhadap sumbu T?',
    back: `Persamaan garis: <code>P = A + B · T(°C)</code><br>
    • <strong>Gradien (B)</strong> = <code>nR / V</code> (laju kenaikan tekanan per 1 °C). Dari sini diperoleh jumlah mol percobaan: <code>n<sub>coba</sub> = (B · V₀) / R</code>.<br>
    • <strong>Titik potong sumbu T (saat P = 0)</strong> = <strong>Suhu Nol Mutlak (T<sub>M</sub> = −A / B)</strong>, secara teori bernilai <strong>−273,15 °C</strong> (suhu terendah teoretis saat tekanan gas ideal menjadi nol).`
  },
  {
    id: 'gl-5',
    module: 'gay-lussac',
    tag: 'Eksperimen',
    front: 'Mengapa pada percobaan Hukum Gay-Lussac laju kenaikan suhu air pemanas harus lambat (> 90 detik per 1 °C)?',
    back: `Agar terjadi <strong>kesetimbangan termal</strong> antara air dalam gelas kimia, dinding labu kaca, udara di dalam labu, dan sensor termometer.<br>
    Jika pemanasan terlalu cepat, suhu terbaca termometer akan tertinggal/berbeda dari suhu sebenarnya udara di dalam labu sehingga data P vs T menyimpang.`
  },
  {
    id: 'gl-6',
    module: 'gay-lussac',
    tag: 'Prosedur Alat',
    front: 'Bagaimana cara mengukur volume udara terjebak (V₀) dan sistem pembacaan tekanan pada percobaan Modul D?',
    back: `• <strong>Mengukur V₀:</strong> isi labu kaca dengan air hingga penuh (sesuai batas sumbat), lalu tuang dan ukur volume air tersebut memakai <strong>tabung ukur</strong> (ml → ubah ke m³ dengan <code>× 10⁻⁶</code>).<br>
    • <strong>Pengukuran tekanan:</strong> memakai <strong>sensor tekanan digital Vernier</strong> yang terhubung via Bluetooth ke aplikasi <strong>Vernier Graphical Analysis</strong> di smartphone/laptop; data dicatat tiap kenaikan 1 °C dari 30 °C s.d. 50 °C (21 data).`
  },
  {
    id: 'gl-7',
    module: 'gay-lussac',
    tag: 'Analisis Data',
    front: 'Bagaimana cara memeriksa dari Tabel 1 Modul D apakah udara pada rentang 30–50 °C masih dapat dianggap sebagai gas ideal?',
    back: `Hitung kolom <strong><code>C = P (Pa) / T (K)</code></strong> untuk setiap baris suhu dari 30 °C sampai 50 °C.<br>
    • Jika nilai <code>C</code> relatif <strong>konstan</strong> (fluktuasi sangat kecil) dan plot <code>P vs T</code> membentuk garis lurus, maka udara pada rentang tersebut berperilaku sebagai <strong>gas ideal</strong>.<br>
    • Jika pada suhu tertentu nilai <code>C</code> mulai menyimpang (misal karena kebocoran sumbat atau uap air), pilih hanya rentang data yang linear untuk grafik & regresi.`
  },
  {
    id: 'gl-8',
    module: 'gay-lussac',
    tag: 'Olah Data & KSR',
    front: 'Apa perbedaan n_hitung dan n_coba pada Modul D, serta bagaimana menghitung KSR keduanya?',
    back: `• <strong><code>n<sub>hitung</sub></code></strong>: dihitung langsung dari data awal (sebelum dipanaskan) menggunakan gas ideal: <code>n<sub>hitung</sub> = (P₀ · V₀) / (R · T₀)</code>.<br>
    • <strong><code>n<sub>coba</sub></code></strong>: dihitung dari gradien regresi linear <code>B</code> (Pa/°C): <code>n<sub>coba</sub> = (B · V₀) / R</code>.<br>
    • <strong>Kesalahan Relatif (KSR):</strong><br>
    <code>KSR<sub>n</sub> = |(n<sub>coba</sub> − n<sub>hitung</sub>) / n<sub>hitung</sub>| × 100%</code><br>
    <code>KSR<sub>TM</sub> = |(T<sub>Mcoba</sub> − (−273,15)) / (−273,15)| × 100%</code>.`
  },

  // ==================== MODUL E: FAKTOR DAYA AC (9 kartu) ====================
  {
    id: 'fd-1',
    module: 'faktor-daya',
    tag: 'Teori Dasar',
    front: 'Apa pengertian Faktor Daya (Power Factor) pada rangkaian arus bolak-balik (AC) dan rumusnya?',
    back: `<strong>Faktor Daya (cos φ)</strong> adalah perbandingan antara <strong>daya aktual/nyata (P)</strong> yang benar-benar diserap rangkaian (terukur di Wattmeter) dengan <strong>daya semu (S = V<sub>eff</sub>·I<sub>eff</sub>)</strong>.<br><br>
    <code>P = V<sub>eff</sub> · I<sub>eff</sub> · cos φ</code><br>
    <code>cos φ = P / (V<sub>eff</sub> · I<sub>eff</sub>) = R / Z</code><br>
    Pada grafik P terhadap (V<sub>eff</sub>·I<sub>eff</sub>), <strong>cos φ adalah gradien garisnya</strong>.`
  },
  {
    id: 'fd-2',
    module: 'faktor-daya',
    tag: 'Impedansi RLC',
    front: 'Tuliskan rumus Reaktansi Induktif (XL), Reaktansi Kapasitif (XC), Impedansi (Z), dan sudut fase (φ) pada rangkaian RLC seri!',
    back: `• <strong>Reaktansi Induktif:</strong> <code>X<sub>L</sub> = 2π · f · L</code> (Ω)<br>
    • <strong>Reaktansi Kapasitif:</strong> <code>X<sub>C</sub> = 1 / (2π · f · C)</code> (Ω)<br>
    • <strong>Impedansi total:</strong> <code>Z = √[ R² + (X<sub>L</sub> − X<sub>C</sub>)² ]</code> (Ω)<br>
    • <strong>Sudut fase:</strong> <code>tan φ = (X<sub>L</sub> − X<sub>C</sub>) / R</code> dan <code>cos φ = R / Z</code>.`
  },
  {
    id: 'fd-3',
    module: 'faktor-daya',
    tag: 'Resonansi',
    front: 'Berapakah nilai faktor daya terbesar dan disebut kondisi apakah saat fenomena ini terjadi?',
    back: `Nilai faktor daya terbesar adalah <strong>1 (atau 100%)</strong>, yaitu saat sudut fase <code>φ = 0°</code>.<br>
    Kondisi ini disebut <strong>Resonansi Seri</strong>, terjadi ketika <code>X<sub>L</sub> = X<sub>C</sub></code> sehingga impedansi minimum (<code>Z = R</code>), arus dan tegangan sefase, dan rangkaian bersifat murni resistif.`
  },
  {
    id: 'fd-4',
    module: 'faktor-daya',
    tag: 'Aplikasi Industri',
    front: 'Mengapa faktor daya di bawah 100% (misal pada motor listrik atau lampu TL) memiliki arti ekonomis yang penting?',
    back: `Untuk menghasilkan daya nyata <code>P</code> yang sama, faktor daya (<code>cos φ</code>) yang rendah memaksa arus <code>I = P / (V·cos φ)</code> menjadi <strong>lebih besar</strong>.<br>
    Dampaknya:<br>
    1. Rugi daya panas di kabel transmisi (<code>I²R</code>) meningkat.<br>
    2. Kapasitas trafo & kabel harus lebih besar (biaya investasi naik).<br>
    3. Konsumen industri dikenakan <strong>denda daya reaktif (kVARh)</strong> oleh PLN jika cos φ < 0,85. Solusinya: pasang <em>kapasitor bank</em>.`
  },
  {
    id: 'fd-5',
    module: 'faktor-daya',
    tag: 'Analisis Data',
    front: 'Mengapa daya P terbaca Wattmeter selalu lebih kecil daripada hasil kali V_eff (Voltmeter) × I_eff (Amperemeter)?',
    back: `Karena pada rangkaian AC yang mengandung induktor (kumparan) atau kapasitor terdapat <strong>beda fase φ ≠ 0°</strong> antara tegangan dan arus.<br>
    Voltmeter × Amperemeter hanya mengukur <strong>daya semu (S)</strong>, sedangkan Wattmeter mengukur <strong>daya aktual (P = S · cos φ)</strong>. Karena <code>0 ≤ cos φ < 1</code> untuk rangkaian reaktif, maka selalu berlaku <code>P < V<sub>eff</sub> · I<sub>eff</sub></code>.`
  },
  {
    id: 'fd-6',
    module: 'faktor-daya',
    tag: 'Alat & Prosedur',
    front: 'Apa saja spesifikasi komponen dan 3 tahap percobaan yang dilakukan pada Modul E (Faktor Daya AC)?',
    back: `<strong>Komponen:</strong> Kumparan 1000 lilitan (<code>L = 36 mH</code>, hambatan dalam <code>r = 9,8 Ω</code>), resistor (<code>10, 20, 40, 80 Ω</code>), kapasitor (<code>1000 µF</code>), pasok daya AC 50 Hz.<br><br>
    <strong>3 Percobaan:</strong><br>
    1. <strong>Kumparan saja</strong> (V<sub>eff</sub> = 2–18 V) → cari cos φ koil.<br>
    2. <strong>Kumparan seri R & C</strong> (min. 10 data, V<sub>eff</sub> = 2–18 V) → cari cos φ RLC.<br>
    3. <strong>Variasi R (10, 20, 40, 80 Ω)</strong> pada V<sub>eff</sub> = 18 V dengan L & C tetap → cari R yang menghasilkan <code>P/(V·I)</code> maksimum.`
  },
  {
    id: 'fd-7',
    module: 'faktor-daya',
    tag: 'Variasi R',
    front: 'Pada Percobaan 3 Modul E (L dan C tetap, R divariasikan 10, 20, 40, 80 Ω), bagaimana pengaruh kenaikan R terhadap faktor daya cos φ?',
    back: `Dari rumus <code>cos φ = R<sub>tot</sub> / √[ R<sub>tot</sub>² + (X<sub>L</sub> − X<sub>C</sub>)² ]</code> dengan <code>R<sub>tot</sub> = R + r</code>:<br>
    Semakin <strong>besar nilai R</strong>, bagian resistif semakin mendominasi reaktansi bersih <code>(X<sub>L</sub> − X<sub>C</sub>)</code> sehingga sudut fase <code>φ</code> mengecil dan <strong><code>cos φ</code> makin mendekati 1</strong>.<br>
    Maka dari pilihan 10–80 Ω, nilai <strong>R = 80 Ω</strong> menghasilkan faktor daya terbesar (≈ 0,996).`
  },
  {
    id: 'fd-8',
    module: 'faktor-daya',
    tag: 'Nilai Efektif (RMS)',
    front: 'Apa hubungan antara tegangan/arus efektif (Veff, Ieff) yang terbaca alat ukur AC dengan nilai maksimumnya (Vm, Im)?',
    back: `Voltmeter AC dan Amperemeter AC mengukur nilai <strong>RMS (Root Mean Square / efektif)</strong>, bukan nilai puncak:<br>
    • <code>V<sub>eff</sub> = V<sub>rms</sub> = V<sub>m</sub> / √2 ≈ 0,707 · V<sub>m</sub></code><br>
    • <code>I<sub>eff</sub> = I<sub>rms</sub> = I<sub>m</sub> / √2 ≈ 0,707 · I<sub>m</sub></code><br>
    Inilah sebabnya <code>½ V<sub>m</sub> I<sub>m</sub> cos φ</code> dapat ditulis langsung sebagai <code>V<sub>eff</sub> · I<sub>eff</sub> · cos φ</code>.`
  },
  {
    id: 'fd-9',
    module: 'faktor-daya',
    tag: 'Diagram Fasor',
    front: 'Pada diagram impedansi RLC seri, kapan rangkaian bersifat induktif (lagging), kapasitif (leading), atau resistif murni?',
    back: `• <strong>Induktif (X<sub>L</sub> > X<sub>C</sub>):</strong> <code>φ > 0</code>, arus <strong>tertinggal (lagging)</strong> dari tegangan. (Pada Modul E dengan L = 36 mH & C = 1000 µF di 50 Hz, <code>X<sub>L</sub> = 11,30 Ω > X<sub>C</sub> = 3,18 Ω</code> → rangkaian bersifat induktif).<br>
    • <strong>Kapasitif (X<sub>C</sub> > X<sub>L</sub>):</strong> <code>φ < 0</code>, arus <strong>mendahului (leading)</strong> tegangan.<br>
    • <strong>Resistif / Resonansi (X<sub>L</sub> = X<sub>C</sub>):</strong> <code>φ = 0°</code>, arus & tegangan sefase, <code>cos φ = 1</code>.`
  },

  // ==================== MODUL F: HUKUM BOYLE (8 kartu) ====================
  {
    id: 'boyle-1',
    module: 'boyle',
    tag: 'Teori Dasar',
    front: 'Apa bunyi Hukum Boyle dan bagaimana bentuk kurva P terhadap V pada suhu tetap?',
    back: `Pada <strong>suhu (T) dan jumlah mol (n) konstan</strong>, tekanan gas ideal berbanding terbalik dengan volumenya:<br>
    <code>P · V = n · R · T = C (konstan)</code><br><br>
    Grafik <strong>P terhadap V</strong> berbentuk <strong>hiperbola</strong> yang disebut <strong>kurva isotermal</strong> (semakin besar V, P semakin kecil).`
  },
  {
    id: 'boyle-2',
    module: 'boyle',
    tag: 'Linearisasi Pipa U',
    front: 'Tuliskan persamaan linear percobaan Hukum Boyle pada pipa U beserta arti konstanta M dan N!',
    back: `Dari <code>(Bar + ρgh)·(A·L) = C</code> diperoleh persamaan linear:<br>
    <code>h = M · (1/L) − N</code><br><br>
    • <strong>M = C / (ρ · g · A)</strong> → gradien garis (B)<br>
    • <strong>N = Bar / (ρ · g)</strong> → negatif intersep (−A)<br>
    Dengan ρ = massa jenis air raksa (13.600 kg/m³), g = 9,8 m/s², A = luas penampang pipa, Bar = tekanan udara luar.`
  },
  {
    id: 'boyle-3',
    module: 'boyle',
    tag: 'Eksperimen',
    front: 'Bagaimana cara mendapatkan data h positif dan h negatif pada percobaan pipa U berisi air raksa?',
    back: `• Mula-mula keran terbuka, tinggi raksa kiri & kanan disamakan, lalu keran ditutup (panjang kolom udara = L₀).<br>
    • <strong>h positif (+):</strong> pipa kanan <strong>ditarik ke atas</strong> sehingga permukaan raksa kanan lebih tinggi dari kiri (udara terkompresi, P<sub>gas</sub> = Bar + ρgh). Ulangi 5 kali.<br>
    • <strong>h negatif (−):</strong> pipa kanan <strong>diturunkan ke bawah</strong> sehingga permukaan raksa kanan lebih rendah dari kiri (udara mengembang, P<sub>gas</sub> = Bar − ρg|h|). Ulangi 5 kali.`
  },
  {
    id: 'boyle-4',
    module: 'boyle',
    tag: 'Konversi & Satuan',
    front: 'Jika h dan L diukur dalam cm, apa satuan M dan N pada persamaan h = M(1/L) − N? Sebutkan juga konversi satuan tekanan!',
    back: `• Satuan <strong>M</strong> = <strong>cm²</strong> (karena M × 1/cm = cm).<br>
    • Satuan <strong>N</strong> = <strong>cm</strong> (sama dengan satuan h).<br><br>
    <strong>Konversi Tekanan:</strong><br>
    <code>1 atm = 1,013 bar = 76 cmHg = 101.300 Pa (N/m²)</code><br>
    <code>1 mbar = 100 Pa</code>`
  },
  {
    id: 'boyle-5',
    module: 'boyle',
    tag: 'Olah Data',
    front: 'Bagaimana langkah menghitung tekanan udara luar (Bar) dan jumlah mol udara (n) dari hasil MKT Hukum Boyle?',
    back: `Dari regresi linear <code>y = A + B·x</code> (dengan y = h dan x = 1/L):<br>
    1. <code>M = B</code> dan <code>N = −A</code> (konversi ke satuan meter: M dalam m², N dalam m).<br>
    2. <strong>Tekanan udara luar:</strong> <code>Bar<sub>coba</sub> = ρ · g · N</code> (dalam Pa; bagi 100 untuk mbar).<br>
    3. <strong>Konstanta C:</strong> <code>C = ρ · g · A<sub>pipa</sub> · M</code>.<br>
    4. <strong>Jumlah mol:</strong> <code>n = C / (R · T)</code> (dengan R = 8,314 J/mol·K, T dalam Kelvin).`
  },
  {
    id: 'boyle-6',
    module: 'boyle',
    tag: 'Tugas Pendahuluan',
    front: 'Jelaskan arti dan satuan SI setiap simbol pada persamaan gas ideal P · V = n · R · T = C (TP Modul F No. 1)!',
    back: `• <strong>P</strong> = tekanan gas [<strong>Pa</strong> atau N/m²]<br>
    • <strong>V</strong> = volume gas [<strong>m³</strong>]<br>
    • <strong>n</strong> = jumlah mol gas [<strong>mol</strong>]<br>
    • <strong>R</strong> = konstanta gas umum = 8,314 [<strong>J/(mol·K)</strong>]<br>
    • <strong>T</strong> = suhu mutlak gas [<strong>K</strong>]<br>
    • <strong>C</strong> = konstanta Boyle (= nRT) [<strong>J</strong> atau Pa·m³]`
  },
  {
    id: 'boyle-7',
    module: 'boyle',
    tag: 'Pembuktian Rumus',
    front: 'Bagaimana alur pembuktian dari P·V = C menjadi h = M(1/L) − N pada pipa U berisi air raksa?',
    back: `1. Tekanan gas di pipa kiri: <code>P = Bar + ρgh</code>.<br>
    2. Volume kolom udara silinder: <code>V = A · L</code>.<br>
    3. Substitusi ke <code>P·V = C</code> → <code>(Bar + ρgh)(A·L) = C</code>.<br>
    4. Bagi kedua ruas dengan <code>ρgAL</code>:<br>
    <code>Bar/(ρg) + h = [C / (ρgA)] · (1/L)</code><br>
    5. Pindahkan suku pertama: <strong><code>h = [C/(ρgA)]·(1/L) − [Bar/(ρg)]</code></strong> → <code>h = M(1/L) − N</code> ✓.`
  },
  {
    id: 'boyle-8',
    module: 'boyle',
    tag: 'Keselamatan & Analisis',
    front: 'Apa peringatan keselamatan kerja utama pada Modul F dan bagaimana mengevaluasi hasil Bar_coba terhadap data ruang?',
    back: `• <strong>Keselamatan Kerja:</strong> <strong>Air raksa (Hg) adalah cairan beracun dan sangat berat</strong> (ρ = 13.600 kg/m³). Gerakkan pipa perlahan agar raksa tidak tumpah dan pastikan keran kaca tertutup rapat.<br>
    • <strong>Evaluasi Hasil:</strong> bandingkan rasio <code>Bar<sub>coba</sub> / Bar<sub>ukur langsung</sub></code> (idealnya mendekati <strong>1</strong>). Selisih dapat disebabkan paralaks pembacaan mistar pada meniskus cembung raksa, kebocoran keran, atau perubahan suhu ruang saat praktikum.`
  }
];

const EXAMPLES = [
  // ==================== PENGANTAR & ANALISIS DATA (4 soal) ====================
  {
    id: 'ex-ank-1',
    module: 'pengantar',
    difficulty: 'Dasar',
    source: 'Slide ANK 1AB (Latihan Angka Penting, Hal. 37)',
    title: 'Operasi Hitung Angka Penting',
    question: `1. Seorang siswa mengukur persegi panjang dengan panjang 2,5 m dan lebar 1,55 m. Tentukan luasnya sesuai aturan angka penting!<br>
    2. Tentukan hasil penjumlahan 5,32 cm + 1,1 cm sesuai aturan angka penting!`,
    hint: 'Perkalian mengikuti jumlah AP paling sedikit; penjumlahan mengikuti jumlah angka di belakang koma paling sedikit.',
    solution: `<strong>1. Perkalian (Luas):</strong><br>
    • <code>2,5 m</code> → <strong>2 AP</strong><br>
    • <code>1,55 m</code> → <strong>3 AP</strong><br>
    • Hitungan kalkulator: <code>2,5 × 1,55 = 3,875 m²</code><br>
    • Karena AP paling sedikit adalah 2 AP, bulatkan menjadi <strong>3,9 m²</strong>.<br><br>
    <strong>2. Penjumlahan:</strong><br>
    • <code>5,32 cm</code> (2 angka di belakang koma, angka taksiran: 2)<br>
    • <code>1,1 cm</code> (1 angka di belakang koma, angka taksiran: 1)<br>
    • Hasil: <code>5,32 + 1,1 = 6,42 cm</code> → hanya boleh 1 angka taksiran → <strong>6,4 cm</strong>.`
  },
  {
    id: 'ex-ank-2',
    module: 'pengantar',
    difficulty: 'Menengah',
    source: 'Slide ANK 1AB (Latihan MKT Manual, Hal. 43–44)',
    title: 'Menentukan Persamaan Garis Regresi dengan MKT Manual',
    question: `Dari praktikum fisika diperoleh 8 pasangan data (x, y) dengan hasil penjumlahan tabel:<br>
    <code>n = 8</code>, <code>Σx = 56</code>, <code>Σy = 296</code>, <code>Σx² = 428</code>, <code>Σxy = 2257</code>.<br>
    Tentukan persamaan garis regresi linear <code>Y = a + bX</code>!`,
    hint: 'Gunakan rumus b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²], lalu a = ȳ − b·x̄.',
    solution: `<strong>Langkah 1 — Hitung gradien (b):</strong><br>
    <code>b = [ 8(2257) − (56)(296) ] / [ 8(428) − (56)² ]</code><br>
    <code>b = [ 18056 − 16576 ] / [ 3424 − 3136 ]</code><br>
    <code>b = 1480 / 288 = 5,139</code><br><br>
    <strong>Langkah 2 — Hitung intersep (a):</strong><br>
    • <code>x̄ = 56 / 8 = 7</code><br>
    • <code>ȳ = 296 / 8 = 37</code><br>
    • <code>a = ȳ − b·x̄ = 37 − (5,139)(7) = 37 − 35,973 = 1,027</code><br><br>
    <strong>Kesimpulan:</strong> Persamaan garis regresinya adalah <strong>Y = 1,027 + 5,139 X</strong>.`
  },
  {
    id: 'ex-ank-3',
    module: 'pengantar',
    difficulty: 'Dasar',
    source: 'Slide ANK 1AB (Pelaporan Pengukuran Tunggal, Hal. 26 & 31–32)',
    title: 'Pelaporan Ketidakpastian Mutlak & Relatif (Mistar vs Jangka Sorong)',
    question: `Diameter sebuah benda sebesar <code>12,4 mm</code> diukur secara tunggal menggunakan dua alat berbeda:<br>
    a) Mistar dengan skala terkecil <code>1 mm</code><br>
    b) Jangka sorong dengan skala terkecil <code>0,05 mm</code><br>
    Tuliskan pelaporan hasil pengukuran <code>(x₀ ± Δx)</code> dan ketidakpastian relatif masing-masing, lalu tentukan alat mana yang lebih tepat dan lebih teliti!`,
    hint: 'Ketidakpastian mutlak Δx = ½ × skala terkecil. Samakan jumlah angka di belakang koma antara x₀ dan Δx.',
    solution: `<strong>a) Mistar (skala terkecil = 1 mm):</strong><br>
    • <code>Δx = ½ × 1 mm = 0,5 mm</code><br>
    • Pelaporan: <strong><code>(12,4 ± 0,5) mm</code></strong><br>
    • Ketidakpastian relatif: <code>(0,5 / 12,4) × 100% = <strong>4,03%</strong></code><br><br>
    <strong>b) Jangka Sorong (skala terkecil = 0,05 mm):</strong><br>
    • <code>Δx = ½ × 0,05 mm = 0,025 mm</code><br>
    • Pelaporan (samakan 3 angka desimal): <strong><code>(12,400 ± 0,025) mm</code></strong><br>
    • Ketidakpastian relatif: <code>(0,025 / 12,4) × 100% = <strong>0,20%</strong></code><br><br>
    <strong>Kesimpulan:</strong> Jangka sorong memiliki Δx jauh lebih kecil (lebih <strong>tepat/presisi</strong>) dan ketidakpastian relatif jauh lebih kecil (lebih <strong>teliti</strong>).`
  },
  {
    id: 'ex-ank-4',
    module: 'pengantar',
    difficulty: 'Menengah',
    source: 'Slide ANK 1AB (Contoh NSS Kertas Milimeter, Hal. 58–60)',
    title: 'Menghitung NSS dan Posisi Plot Titik pada Kertas Milimeter Blok',
    question: `Data percobaan kecepatan terhadap waktu pada kertas milimeter berukuran <code>200 mm × 300 mm</code>:<br>
    t (s): 3 | 6 | 9 | 11 | 13<br>
    v (m/s): 18 | 24 | 29 | 33 | 38<br>
    Dengan menyisakan margin <code>10 mm</code> di tiap pinggir (sumbu X = t pada sisi pendek, sumbu Y = v pada sisi panjang), tentukan:<br>
    a) NSS untuk sumbu t dan sumbu v<br>
    b) Posisi plot (dalam mm) untuk titik data ke-3 (<code>t = 9 s, v = 29 m/s</code>)!`,
    hint: 'Ukuran efektif kertas = (200 − 20) mm × (300 − 20) mm = 180 mm × 280 mm. Posisi plot (mm) = nilai data / NSS.',
    solution: `<strong>a) Menghitung NSS:</strong><br>
    • Area efektif kertas: lebar <strong>180 mm</strong> (sumbu t), tinggi <strong>280 mm</strong> (sumbu v).<br>
    • Nilai maksimum dibulatkan ke atas agar rapi: <code>t<sub>maks</sub> = 13 s → 15 s</code>, <code>v<sub>maks</sub> = 38 m/s → 40 m/s</code>.<br>
    • <code>NSS-t = 15 s / 180 mm = <strong>0,0833 s/mm</strong></code> (1 mm mewakili 0,0833 s).<br>
    • <code>NSS-v = 40 m/s / 280 mm = <strong>0,1429 (m/s)/mm</strong></code> (1 mm mewakili 0,143 m/s).<br><br>
    <strong>b) Posisi Plot Titik (t = 9 s, v = 29 m/s):</strong><br>
    • Koordinat X: <code>9 / 0,08333 = <strong>108,0 mm</strong></code> (10,8 cm dari titik asal).<br>
    • Koordinat Y: <code>29 / 0,14286 = <strong>203,0 mm</strong></code> (20,3 cm dari titik asal).`
  },

  // ==================== MODUL A: GERAK JATUH BEBAS (4 soal) ====================
  {
    id: 'ex-gjb-1',
    module: 'gjb',
    difficulty: 'Menengah',
    source: 'Tugas Pendahuluan Modul A No. 1',
    title: 'Regresi Linear (MKT) Data (x, y)',
    question: `Diketahui pasangan data (x, y) dengan hubungan <code>Y = A + Bx</code>:<br>
    x: 1,0 | 2,0 | 3,0 | 4,0 | 5,0 | 6,0 | 7,0 | 8,0<br>
    y: 0,8 | 1,6 | 1,8 | 2,0 | 3,0 | 3,8 | 4,0 | 4,7<br>
    Tentukan nilai A dan B menggunakan Metode Kuadrat Terkecil!`,
    hint: 'Hitung dulu Σx, Σy, Σx², dan Σxy untuk n = 8.',
    solution: `<strong>Langkah 1 — Buat tabel penjumlahan (n = 8):</strong><br>
    • <code>Σx = 1+2+3+4+5+6+7+8 = 36</code><br>
    • <code>Σy = 0,8+1,6+1,8+2,0+3,0+3,8+4,0+4,7 = 21,7</code><br>
    • <code>Σx² = 1+4+9+16+25+36+49+64 = 204</code><br>
    • <code>Σxy = 0,8+3,2+5,4+8,0+15,0+22,8+28,0+37,6 = 120,8</code><br><br>
    <strong>Langkah 2 — Hitung B dan A:</strong><br>
    <code>B = [ 8(120,8) − 36(21,7) ] / [ 8(204) − 36² ]</code><br>
    <code>B = (966,4 − 781,2) / (1632 − 1296) = 185,2 / 336 = 0,551 ≈ 0,55</code><br><br>
    <code>A = (Σy − B·Σx) / n = (21,7 − 0,5512 × 36) / 8 = 1,857 / 8 = 0,232 ≈ 0,23</code><br><br>
    <strong>Hasil:</strong> <strong>A = 0,23</strong> dan <strong>B = 0,55</strong> (<code>Y = 0,23 + 0,55x</code>).`
  },
  {
    id: 'ex-gjb-2',
    module: 'gjb',
    difficulty: 'Menengah',
    source: 'Tugas Pendahuluan Modul A No. 2',
    title: 'Gerak Vertikal ke Atas dari Ketinggian h',
    question: `Sebuah benda dilempar vertikal ke atas dengan laju awal <code>v₀</code> dari ketinggian <code>h</code> di atas lantai. Jika percepatan gravitasi <code>g</code> konstan, tentukan (dalam v₀, h, g):<br>
    a) Waktu untuk mencapai lantai sejak dilempar<br>
    b) Laju benda saat mencapai lantai<br>
    c) Hasil (a) dan (b) jika <code>v₀ = 0</code>`,
    hint: 'Gunakan persamaan posisi y(t) = v₀t − ½gt² dengan posisi lantai y = −h.',
    solution: `<strong>a) Waktu mencapai lantai (t):</strong><br>
    Ambil arah ke atas positif dan titik lempar y = 0. Lantai berada di <code>y = −h</code>:<br>
    <code>−h = v₀t − ½gt²</code> → <code>½gt² − v₀t − h = 0</code><br>
    Dengan rumus ABC (ambil tanda + karena t > 0):<br>
    <code>t = [ v₀ + √(v₀² − 4(½g)(−h)) ] / (2·½g)</code><br>
    <strong><code>t = [ v₀ + √(v₀² + 2gh) ] / g</code></strong><br><br>
    <strong>b) Laju saat mencapai lantai (v):</strong><br>
    Dari <code>v² = v₀² − 2g(Δy)</code> dengan <code>Δy = −h</code>:<br>
    <code>v² = v₀² + 2gh</code> → <strong><code>v = √(v₀² + 2gh)</code></strong><br><br>
    <strong>c) Jika v₀ = 0 (Gerak Jatuh Bebas):</strong><br>
    • <code>t = √(2gh) / g = √(2h/g)</code> (ekuivalen dengan <code>h = ½gt²</code>)<br>
    • <code>v = √(2gh)</code> (sama persis dengan rumus praktikum!).`
  },
  {
    id: 'ex-gjb-3',
    module: 'gjb',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul A No. 3 (a–d)',
    title: 'Linearisasi Grafik untuk Menentukan Besaran Fisis',
    question: `Tentukan absis (X), ordinat (Y), dan cara menghitung besaran yang dicari secara grafis dari 4 rumus berikut:<br>
    a) Data <code>(t, h)</code> dengan <code>h = ½ g t²</code> → cari <code>g</code><br>
    b) Data <code>(v, h)</code> dengan <code>v = √(2gh)</code> → cari <code>g</code><br>
    c) Data <code>(h, L)</code> dengan <code>h = M(1/L) − N</code> → cari <code>M</code> dan <code>N</code><br>
    d) Data <code>(R, l)</code> dengan <code>R = ρ(l/A)</code> → cari <code>ρ</code>`,
    hint: 'Ubah tiap rumus agar cocok dengan persamaan garis lurus Y = a + bX, lalu identifikasi gradien b dan intersep a.',
    solution: `<strong>a) <code>h = ½ g t²</code>:</strong><br>
    • Ordinat <code>Y = h</code>, Absis <code>X = t²</code>.<br>
    • Gradien <code>b = ½ g</code> → <strong><code>g = 2b</code></strong>.<br><br>
    <strong>b) <code>v = √(2gh)</code> → kuadratkan: <code>v² = 2g·h</code>:</strong><br>
    • Ordinat <code>Y = v²</code>, Absis <code>X = h</code>.<br>
    • Gradien <code>b = 2g</code> → <strong><code>g = b / 2</code></strong>.<br><br>
    <strong>c) <code>h = M(1/L) − N</code>:</strong><br>
    • Ordinat <code>Y = h</code>, Absis <code>X = 1/L</code>.<br>
    • Gradien <code>b = M</code> → <strong><code>M = b</code></strong>; intersep <code>a = −N</code> → <strong><code>N = −a</code></strong>.<br><br>
    <strong>d) <code>R = (ρ/A)·l</code>:</strong><br>
    • Ordinat <code>Y = R</code>, Absis <code>X = l</code>.<br>
    • Gradien <code>b = ρ/A</code> → <strong><code>ρ = b · A</code></strong>.`
  },
  {
    id: 'ex-gjb-4',
    module: 'gjb',
    difficulty: 'Menantang',
    source: 'Pengolahan Data & Pertanyaan Modul A (F.3–F.9)',
    title: 'Menghitung g dari Gradien Grafik vs MKT serta Evaluasi KSR',
    question: `Pada percobaan GJB bola besar (<code>d = 20,0 mm</code>):<br>
    a) Pada <code>h = 0,20 m</code>, waktu penggelapan sensor <code>Δt = 0,0101 s</code>. Hitung <code>v</code> dan <code>v²</code>!<br>
    b) Hasil pengolahan data menghasilkan: <code>g₃ = 9,72 m/s²</code> (grafik h vs t²), <code>g₄ = 9,76 m/s²</code> (MKT h vs t²), <code>g₆ = 9,68 m/s²</code> (grafik v² vs h), dan <code>g₇ = 9,75 m/s²</code> (MKT v² vs h). Hitung KSR masing-masing terhadap <code>g = 9,80 m/s²</code> dan berikan komentar!`,
    hint: 'v = d/Δt (ubah d ke meter); KSR = |(g_coba − g_teori)/g_teori| × 100%.',
    solution: `<strong>a) Kelajuan bola:</strong><br>
    • <code>d = 20,0 mm = 0,0200 m</code><br>
    • <code>v = d / Δt = 0,0200 / 0,0101 = <strong>1,98 m/s</strong></code><br>
    • <code>v² = (1,98)² = <strong>3,92 m²/s²</strong></code><br><br>
    <strong>b) Kesalahan Relatif (KSR terhadap g = 9,80 m/s²):</strong><br>
    • <code>g₃ = 9,72 m/s²</code> → <code>KSR = |9,72 − 9,80|/9,80 × 100% = <strong>0,82%</strong></code><br>
    • <code>g₄ = 9,76 m/s²</code> → <code>KSR = |9,76 − 9,80|/9,80 × 100% = <strong>0,41%</strong></code><br>
    • <code>g₆ = 9,68 m/s²</code> → <code>KSR = |9,68 − 9,80|/9,80 × 100% = <strong>1,22%</strong></code><br>
    • <code>g₇ = 9,75 m/s²</code> → <code>KSR = |9,75 − 9,80|/9,80 × 100% = <strong>0,51%</strong></code><br><br>
    <strong>Komentar:</strong> Metode MKT (<code>g₄, g₇</code>) memberikan KSR lebih kecil daripada metode grafik manual (<code>g₃, g₆</code>) karena bebas dari kesalahan visual penarikan garis. Nilai g sedikit di bawah 9,80 m/s² akibat hambatan udara dan posisi jatuh bola terhadap pusat sensor LB.`
  },

  // ==================== MODUL B: HUKUM JOULE (4 soal) ====================
  {
    id: 'ex-joule-1',
    module: 'joule',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul B No. 3',
    title: 'Menghitung Energi Listrik pada Resistor',
    question: `Sebuah resistor memiliki hambatan <code>10 Ω</code> dan dialiri arus <code>2 A</code> selama <code>5 menit</code>. Hitung energi listrik yang dihasilkan selama proses tersebut!`,
    hint: 'Konversi waktu ke sekon, lalu gunakan W = I² · R · t (turunan dari W = V·I·t dengan V = I·R).',
    solution: `<strong>Diketahui:</strong><br>
    • <code>R = 10 Ω</code><br>
    • <code>I = 2 A</code><br>
    • <code>t = 5 menit = 5 × 60 s = 300 s</code><br><br>
    <strong>Penyelesaian:</strong><br>
    <code>W = V · I · t = (I · R) · I · t = I² · R · t</code><br>
    <code>W = (2)² × 10 × 300 = 4 × 3.000 = <strong>12.000 Joule (12 kJ)</strong></code>.`
  },
  {
    id: 'ex-joule-2',
    module: 'joule',
    difficulty: 'Menantang',
    source: 'Tugas Pendahuluan Modul B No. 4',
    title: 'Menghitung ΔT Menggunakan Koreksi Newton',
    question: `Data suhu kalorimeter terhadap waktu:<br>
    t (s): 0 | 15 | 30 | 45 | 60 | 75 | 90 | 105<br>
    T (°C): 25 | 26 | 29 | 32 | 31,5 | 31 | 30,5 | 30<br>
    Jika suhu ruang selama praktikum berubah dari <code>25 °C</code> menjadi <code>26 °C</code>, hitung <code>ΔT</code> setelah koreksi Newton!`,
    hint: 'Identifikasi fase pemanasan (t = 0–45 s) dan pendinginan (t = 45–105 s), cari k dulu dari fase pendinginan, lalu hitung ΔT₁.',
    solution: `<strong>Langkah 1 — Identifikasi besaran:</strong><br>
    • Suhu ruang rata-rata: <code>T<sub>r</sub> = (25 + 26)/2 = 25,5 °C</code><br>
    • Pemanasan: <code>T₀ = 25 °C</code> → <code>T₁ = 32 °C</code>, <code>Δt₁ = 45 − 0 = 45 s</code><br>
    • Pendinginan: <code>T₁ = 32 °C</code> → <code>T₂ = 30 °C</code>, <code>Δt₂ = 105 − 45 = 60 s</code><br>
    • Suhu rata-rata pendinginan: <code>T<sub>c</sub> = (32 + 30)/2 = 31 °C</code><br><br>
    <strong>Langkah 2 — Cari konstanta pendinginan (k):</strong><br>
    <code>(T₁ − T₂) / Δt₂ = k · (T<sub>c</sub> − T<sub>r</sub>)</code><br>
    <code>(32 − 30) / 60 = k · (31 − 25,5)</code><br>
    <code>2 / 60 = 5,5 k</code> → <code>k = 1 / 165 ≈ 0,00606 s⁻¹</code><br><br>
    <strong>Langkah 3 — Hitung koreksi suhu (ΔT₁):</strong><br>
    <code>ΔT₁ / Δt₁ = k · [ (T₀ + T₁)/2 − T<sub>r</sub> ]</code><br>
    <code>ΔT₁ = (1/165) × 45 × [ (25 + 32)/2 − 25,5 ]</code><br>
    <code>ΔT₁ = (45/165) × (28,5 − 25,5) = (45/165) × 3 = 135/165 = <strong>0,82 °C</strong></code><br><br>
    <strong>Langkah 4 — Hitung T<sub>max</sub> dan ΔT:</strong><br>
    • <code>T<sub>max</sub> = T₁ + ΔT₁ = 32 + 0,82 = 32,82 °C</code><br>
    • <code>ΔT = T<sub>max</sub> − T₀ = 32,82 − 25 = <strong>7,82 °C</strong></code>.`
  },
  {
    id: 'ex-joule-3',
    module: 'joule',
    difficulty: 'Menengah',
    source: 'Pengolahan Data Modul B (Pertanyaan F.2)',
    title: 'Menghitung Kalor Q, Energi Listrik W, dan Rasio Q/W',
    question: `Pada Percobaan 1 Hukum Joule diperoleh data: massa kalorimeter kosong <code>m₁ = 100 g</code>, massa kalorimeter + air <code>m₂ = 250 g</code>, tegangan <code>V = 12 V</code>, arus <code>I = 2,5 A</code>, waktu pemanasan <code>t = 2 menit</code>, dan kenaikan suhu setelah Koreksi Newton <code>ΔT = 5,42 °C</code> (<code>c<sub>air</sub> = 4.186 J/kg·K</code>). Hitung <code>W</code>, <code>Q</code>, dan rasio <code>Q/W</code>, lalu jelaskan hasilnya!`,
    hint: 'Hitung dulu m_air = m₂ − m₁ dalam kg dan t dalam sekon.',
    solution: `<strong>1. Massa air & waktu:</strong><br>
    • <code>m<sub>air</sub> = 250 − 100 = 150 g = 0,150 kg</code><br>
    • <code>t = 2 × 60 = 120 s</code><br><br>
    <strong>2. Energi listrik (W):</strong><br>
    <code>W = V · I · t = 12 × 2,5 × 120 = <strong>3.600 J</strong></code><br><br>
    <strong>3. Kalor yang diserap air (Q):</strong><br>
    <code>Q = m<sub>air</sub> · c<sub>air</sub> · ΔT = 0,150 × 4.186 × 5,42 = <strong>3.403,2 J</strong></code><br><br>
    <strong>4. Rasio Q/W & Komentar:</strong><br>
    <code>Q / W = 3.403,2 / 3.600 = <strong>0,945</strong></code> (94,5%).<br>
    Nilai mendekati 1 (sesuai hukum kekekalan energi); selisih ~5,5% terjadi karena sebagian kalor ikut diserap oleh dinding kalorimeter, kawat pemanas, pengaduk, dan sensor termometer.`
  },
  {
    id: 'ex-joule-4',
    module: 'joule',
    difficulty: 'Menengah',
    source: 'Pengolahan Data Modul B (Percobaan 3 Joulemeter, Pertanyaan F.3)',
    title: 'Menentukan Kemiringan Grafik Q terhadap W pada Joulemeter',
    question: `Pada percobaan Joulemeter dengan massa air <code>m<sub>air</sub> = 120 g</code> (<code>c<sub>air</sub> = 4.186 J/kg·K</code>), dicatat 4 data kenaikan suhu <code>ΔT</code> dan energi <code>W</code>:<br>
    • <code>W = 450 J</code> → <code>ΔT = 0,85 °C</code><br>
    • <code>W = 900 J</code> → <code>ΔT = 1,72 °C</code><br>
    • <code>W = 1.350 J</code> → <code>ΔT = 2,55 °C</code><br>
    • <code>W = 1.800 J</code> → <code>ΔT = 3,40 °C</code><br>
    Hitung <code>Q</code> tiap titik dan tentukan kemiringan grafik <code>Q</code> terhadap <code>W</code>!`,
    hint: 'Hitung Q = m·c·ΔT untuk tiap titik, lalu cari gradien b = ΔQ/ΔW (atau MKT).',
    solution: `<strong>1. Hitung Q = 0,120 × 4.186 × ΔT = 502,32 · ΔT:</strong><br>
    • Data 1 (<code>W = 450 J</code>): <code>Q = 502,32 × 0,85 = <strong>427,0 J</strong></code><br>
    • Data 2 (<code>W = 900 J</code>): <code>Q = 502,32 × 1,72 = <strong>864,0 J</strong></code><br>
    • Data 3 (<code>W = 1.350 J</code>): <code>Q = 502,32 × 2,55 = <strong>1.280,9 J</strong></code><br>
    • Data 4 (<code>W = 1.800 J</code>): <code>Q = 502,32 × 3,40 = <strong>1.707,9 J</strong></code><br><br>
    <strong>2. Kemiringan grafik Q vs W (MKT):</strong><br>
    <code>b = [ 4·Σ(WQ) − (ΣW)(ΣQ) ] / [ 4·Σ(W²) − (ΣW)² ] ≈ <strong>0,947</strong></code><br>
    (atau estimasi langsung <code>ΔQ/ΔW = (1707,9 − 427,0)/(1800 − 450) = 1280,9/1350 = <strong>0,949</strong></code>).<br><br>
    <strong>Makna fisis:</strong> Gradien ≈ <strong>0,95</strong> (mendekati 1) menunjukkan sekitar 95% energi listrik terkonversi menjadi kalor di dalam air.`
  },

  // ==================== MODUL C: RANGKAIAN RESISTOR (4 soal) ====================
  {
    id: 'ex-res-1',
    module: 'resistor',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul C No. 2',
    title: 'Menentukan Hambatan Pengganti Seri, Paralel, dan Kombinasi',
    question: `Diketahui <code>R₁ = 30 Ω</code>, <code>R₂ = 60 Ω</code>, dan <code>R₃ = 80 Ω</code>. Tentukan hambatan pengganti (ekivalen) untuk:<br>
    a) Rangkaian Seri (R₁ dan R₂)<br>
    b) Rangkaian Paralel (R₁ dan R₂)<br>
    c) Rangkaian Kombinasi (R₁ seri dengan R₂ ∥ R₃)`,
    hint: 'Untuk kombinasi, selesaikan bagian paralel (R₂ ∥ R₃) terlebih dahulu baru dijumlahkan dengan R₁.',
    solution: `<strong>a) Rangkaian Seri (R₁ + R₂):</strong><br>
    <code>R<sub>s</sub> = 30 + 60 = <strong>90 Ω</strong></code><br><br>
    <strong>b) Rangkaian Paralel (R₁ ∥ R₂):</strong><br>
    <code>1/R<sub>p</sub> = 1/30 + 1/60 = 2/60 + 1/60 = 3/60</code><br>
    <code>R<sub>p</sub> = 60 / 3 = <strong>20 Ω</strong></code><br><br>
    <strong>c) Rangkaian Kombinasi (R₁ seri dengan R₂ ∥ R₃):</strong><br>
    • Paralel R₂ dan R₃: <code>R<sub>23</sub> = (60 × 80) / (60 + 80) = 4800 / 140 = 34,29 Ω</code><br>
    • Seri dengan R₁: <code>R<sub>total</sub> = R₁ + R<sub>23</sub> = 30 + 34,29 = <strong>64,29 Ω</strong></code>.`
  },
  {
    id: 'ex-res-2',
    module: 'resistor',
    difficulty: 'Menengah',
    source: 'Aplikasi Hukum Kirchhoff Modul C',
    title: 'Menghitung Arus dan Tegangan Tiap Resistor pada Rangkaian Kombinasi',
    question: `Rangkaian kombinasi (<code>R₁ = 30 Ω</code> seri dengan <code>R₂ = 60 Ω ∥ R₃ = 80 Ω</code>) dihubungkan ke sumber tegangan DC <code>ε = 12 V</code>. Hitung arus total <code>I₁</code>, tegangan <code>V₁, V₂, V₃</code>, serta arus cabang <code>I₂</code> dan <code>I₃</code>!`,
    hint: 'Gunakan R_total = 64,29 Ω dari soal sebelumnya untuk mencari I₁, lalu terapkan Hukum Ohm dan Kirchhoff.',
    solution: `<strong>1. Arus total (I₁):</strong><br>
    <code>I₁ = ε / R<sub>total</sub> = 12 / 64,29 = <strong>0,187 A</strong></code><br><br>
    <strong>2. Tegangan tiap resistor (KVL):</strong><br>
    • <code>V₁ = I₁ · R₁ = 0,187 × 30 = <strong>5,60 V</strong></code><br>
    • Karena R₂ dan R₃ paralel: <code>V₂ = V₃ = ε − V₁ = 12 − 5,60 = <strong>6,40 V</strong></code><br><br>
    <strong>3. Arus tiap cabang paralel (KCL):</strong><br>
    • <code>I₂ = V₂ / R₂ = 6,40 / 60 = <strong>0,107 A</strong></code><br>
    • <code>I₃ = V₃ / R₃ = 6,40 / 80 = <strong>0,080 A</strong></code><br>
    • Cek KCL: <code>I₂ + I₃ = 0,107 + 0,080 = 0,187 A = I₁</code> ✓.`
  },
  {
    id: 'ex-res-3',
    module: 'resistor',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul C No. 1 & 4',
    title: 'Pemasangan Alat Ukur, Polaritas, dan Persamaan Kirchhoff (Seri, Paralel, Kombinasi)',
    question: `Jelaskan cara pemasangan jumlah & polaritas Amperemeter (A) dan Voltmeter (V) serta tuliskan persamaan Hukum Kirchhoff I & II pada:<br>
    a) Rangkaian Seri (R₁, R₂)<br>
    b) Rangkaian Paralel (R₁, R₂)<br>
    c) Rangkaian Kombinasi (R₁ seri dengan R₂ ∥ R₃)`,
    hint: 'Amperemeter selalu seri, Voltmeter selalu paralel; terminal (+) alat ukur menghadap arah masuk arus dari kutub (+) sumber.',
    solution: `<strong>Aturan Polaritas Umum:</strong> Terminal <code>(+)</code> setiap A dan V selalu dihubungkan ke titik yang berpotensial lebih tinggi (lebih dekat ke kutub <code>(+)</code> sumber DC).<br><br>
    <strong>a) Rangkaian Seri (1 A, 3 V):</strong><br>
    • A dipasang seri pada lintasan utama; V<sub>s</sub> paralel sumber, V₁ paralel R₁, V₂ paralel R₂.<br>
    • KCL: <code>I = I₁ = I₂</code> &nbsp;|&nbsp; KVL: <code>−ε + V₁ + V₂ = 0 → ε = V₁ + V₂</code>.<br><br>
    <strong>b) Rangkaian Paralel (3 A, 3 V):</strong><br>
    • A<sub>s</sub> seri dengan sumber, A₁ seri di cabang R₁, A₂ seri di cabang R₂; V<sub>s</sub>, V₁, V₂ paralel sumber, R₁, R₂.<br>
    • KCL: <code>I<sub>s</sub> = I₁ + I₂</code> &nbsp;|&nbsp; KVL: <code>ε = V₁ = V₂</code>.<br><br>
    <strong>c) Rangkaian Kombinasi (3 A, 4 V):</strong><br>
    • A₁ seri dengan R₁ (arus utama), A₂ seri dengan R₂, A₃ seri dengan R₃; 4 Voltmeter paralel sumber, R₁, R₂, R₃.<br>
    • KCL: <code>I₁ = I₂ + I₃</code> &nbsp;|&nbsp; KVL: <code>ε = V₁ + V₂</code> dan <code>V₂ = V₃</code>.`
  },
  {
    id: 'ex-res-4',
    module: 'resistor',
    difficulty: 'Menantang',
    source: 'Pengolahan Data Modul C (Pertanyaan F.1–F.4 & F.10)',
    title: 'Menentukan R_seri dari MKT (V vs I) dan Membandingkan dengan Ohmmeter',
    question: `Dari Percobaan 1 rangkaian seri (<code>R₁ = 30 Ω</code>, <code>R₂ = 60 Ω</code>; hasil ukur Ohmmeter <code>R<sub>ohm</sub> = 90,8 Ω</code>) diperoleh 5 data:<br>
    I (A): 0,02 | 0,04 | 0,06 | 0,08 | 0,10<br>
    V<sub>sumber</sub> (V): 1,85 | 3,68 | 5,50 | 7,36 | 9,20<br>
    Tentukan nilai <code>R<sub>seri</sub></code> menggunakan MKT (V sebagai Y, I sebagai X), lalu bandingkan dengan R perhitungan dan Ohmmeter!`,
    hint: 'Dari Hukum Ohm V = R·I, gradien b pada grafik V terhadap I adalah hambatan R.',
    solution: `<strong>1. Hitung jumlah tabel (n = 5, X = I, Y = V):</strong><br>
    • <code>ΣI = 0,30 A</code>, <code>ΣV = 27,59 V</code><br>
    • <code>ΣI² = 0,0004+0,0016+0,0036+0,0064+0,0100 = 0,0220 A²</code><br>
    • <code>Σ(IV) = 0,0370+0,1472+0,3300+0,5888+0,9200 = 2,0230 W</code><br><br>
    <strong>2. Gradien MKT (R<sub>MKT</sub> = b):</strong><br>
    <code>b = [ 5(2,0230) − (0,30)(27,59) ] / [ 5(0,0220) − (0,30)² ]</code><br>
    <code>b = (10,1150 − 8,2770) / (0,1100 − 0,0900) = 1,8380 / 0,0200 = <strong>91,90 Ω</strong></code><br><br>
    <strong>3. Perbandingan & Komentar:</strong><br>
    • R teori: <code>90,0 Ω</code> | R Ohmmeter: <code>90,8 Ω</code> | R MKT: <code>91,90 Ω</code>.<br>
    • <code>R<sub>MKT</sub></code> sedikit lebih besar (~2,1% dari teori) karena dalam pengukuran <code>V<sub>sumber</sub>/I</code> ikut terukur <strong>hambatan kabel penghubung, konektor, hambatan dalam amperemeter</strong>, serta efek pemanasan resistor.`
  },

  // ==================== MODUL D: HUKUM GAY-LUSSAC (4 soal) ====================
  {
    id: 'ex-gl-1',
    module: 'gay-lussac',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul D No. 4',
    title: 'Menghitung Jumlah Mol Gas dalam Ruang Tertutup',
    question: `Tentukan jumlah mol gas pada ruangan tertutup dengan volume <code>130 ml</code>, tekanan terukur <code>923 mbar</code>, dan suhu <code>25 °C</code>! (R = 8,314 J/mol·K)`,
    hint: 'Konversi semua besaran ke satuan SI: V ke m³, P ke Pa, dan T ke Kelvin.',
    solution: `<strong>Langkah 1 — Konversi ke SI:</strong><br>
    • <code>V = 130 ml = 130 × 10⁻⁶ m³ = 1,3 × 10⁻⁴ m³</code><br>
    • <code>P = 923 mbar = 923 × 100 Pa = 92.300 Pa</code><br>
    • <code>T = 25 + 273,15 = 298,15 K</code><br><br>
    <strong>Langkah 2 — Gunakan PV = nRT:</strong><br>
    <code>n = (P · V) / (R · T)</code><br>
    <code>n = (92.300 × 1,3 × 10⁻⁴) / (8,314 × 298,15)</code><br>
    <code>n = 11,999 / 2.478,82 = <strong>4,84 × 10⁻³ mol</strong></code> (atau 4,84 mmol).`
  },
  {
    id: 'ex-gl-2',
    module: 'gay-lussac',
    difficulty: 'Menengah',
    source: 'Pengolahan Data Modul D No. 6 & 7',
    title: 'Menentukan Mol Percobaan, Suhu Nol Mutlak, dan KSR dari Regresi Linear',
    question: `Dari percobaan Hukum Gay-Lussac dengan volume labu <code>V₀ = 130 ml</code>, hasil regresi linear grafik P (Pa) terhadap T (°C) adalah <code>P = 83.500 + 308 T</code>.<br>
    Hitunglah: a) Jumlah mol udara percobaan (n<sub>coba</sub>), b) Suhu nol mutlak percobaan (T<sub>M</sub>), dan c) KSR suhu nol mutlak terhadap teori (−273,15 °C)!`,
    hint: 'Gradien B = nR/V₀ dan suhu nol mutlak diperoleh saat P = 0.',
    solution: `<strong>a) Jumlah mol percobaan (n<sub>coba</sub>):</strong><br>
    • Gradien <code>B = 308 Pa/°C = 308 Pa/K</code>, <code>V₀ = 1,3 × 10⁻⁴ m³</code><br>
    • <code>n<sub>coba</sub> = (B · V₀) / R = (308 × 1,3 × 10⁻⁴) / 8,314 = <strong>4,82 × 10⁻³ mol</strong></code><br><br>
    <strong>b) Ekstrapolasi Suhu Nol Mutlak (saat P = 0):</strong><br>
    <code>0 = 83.500 + 308 · T<sub>M</sub></code><br>
    <code>T<sub>M</sub> = −83.500 / 308 = <strong>−271,10 °C</strong></code><br><br>
    <strong>c) Kesalahan Relatif (KSR):</strong><br>
    <code>KSR = | (−271,10 − (−273,15)) / (−273,15) | × 100%</code><br>
    <code>KSR = (2,05 / 273,15) × 100% = <strong>0,75%</strong></code>.`
  },
  {
    id: 'ex-gl-3',
    module: 'gay-lussac',
    difficulty: 'Dasar',
    source: 'Pengolahan Data Modul D (Tabel 1 & Pertanyaan F.1)',
    title: 'Memeriksa Keidealan Udara 30–50 °C Menggunakan Konstanta C = P/T',
    question: `Cuplikan data Tabel 1 percobaan Hukum Gay-Lussac:<br>
    • <code>T = 30 °C</code>, <code>P = 925 mbar</code><br>
    • <code>T = 40 °C</code>, <code>P = 956 mbar</code><br>
    • <code>T = 50 °C</code>, <code>P = 986 mbar</code><br>
    Hitung nilai <code>C = P / T</code> (dalam Pa/K) untuk ketiga data tersebut dan simpulkan apakah udara masih dapat dianggap sebagai gas ideal!`,
    hint: 'Ubah T ke Kelvin (+273,15) dan P ke Pascal (× 100), lalu bagi P dengan T.',
    solution: `<strong>Perhitungan C = P(Pa) / T(K):</strong><br>
    1. <code>T = 30 + 273,15 = 303,15 K</code>, <code>P = 92.500 Pa</code><br>
    &nbsp;&nbsp;&nbsp;<code>C₁ = 92.500 / 303,15 = <strong>305,13 Pa/K</strong></code><br>
    2. <code>T = 40 + 273,15 = 313,15 K</code>, <code>P = 95.600 Pa</code><br>
    &nbsp;&nbsp;&nbsp;<code>C₂ = 95.600 / 313,15 = <strong>305,29 Pa/K</strong></code><br>
    3. <code>T = 50 + 273,15 = 323,15 K</code>, <code>P = 98.600 Pa</code><br>
    &nbsp;&nbsp;&nbsp;<code>C₃ = 98.600 / 323,15 = <strong>305,12 Pa/K</strong></code><br><br>
    <strong>Kesimpulan:</strong> Nilai konstanta <code>C</code> hampir tetap (≈ 305,2 Pa/K dengan variasi < 0,1%). Artinya perbandingan <code>P/T</code> konstan dan udara pada rentang 30–50 °C <strong>masih memenuhi sifat gas ideal</strong>.`
  },
  {
    id: 'ex-gl-4',
    module: 'gay-lussac',
    difficulty: 'Menantang',
    source: 'Pengolahan Data Modul D (Pertanyaan F.2 & F.6)',
    title: 'Membandingkan n_hitung (Keadaan Awal) vs n_coba (Gradien MKT) & KSR',
    question: `Pada percobaan Gay-Lussac dengan volume labu <code>V₀ = 130 ml</code>, kondisi awal tercatat <code>T₀ = 30 °C</code> dan <code>P₀ = 925 mbar</code>. Dari regresi linear seluruh data 30–50 °C diperoleh gradien <code>B = 305,5 Pa/°C</code>.<br>
    Hitunglah <code>n<sub>hitung</sub></code>, <code>n<sub>coba</sub></code>, dan <code>KSR</code>-nya!`,
    hint: 'n_hitung = (P₀·V₀)/(R·T₀) sedangkan n_coba = (B·V₀)/R.',
    solution: `<strong>1. Jumlah mol perhitungan awal (n<sub>hitung</sub>):</strong><br>
    • <code>P₀ = 92.500 Pa</code>, <code>V₀ = 1,3 × 10⁻⁴ m³</code>, <code>T₀ = 303,15 K</code><br>
    • <code>n<sub>hitung</sub> = (92.500 × 1,3 × 10⁻⁴) / (8,314 × 303,15)</code><br>
    • <code>n<sub>hitung</sub> = 12,025 / 2.520,39 = <strong>4,771 × 10⁻³ mol</strong></code><br><br>
    <strong>2. Jumlah mol dari gradien MKT (n<sub>coba</sub>):</strong><br>
    • <code>n<sub>coba</sub> = (B · V₀) / R = (305,5 × 1,3 × 10⁻⁴) / 8,314 = <strong>4,777 × 10⁻³ mol</strong></code><br><br>
    <strong>3. Kesalahan Relatif (KSR):</strong><br>
    <code>KSR = | (4,777 − 4,771) / 4,771 | × 100% = <strong>0,13%</strong></code><br>
    Selisih sangat kecil (< 1%), menandakan kesetimbangan termal dan kerapatan sumbat labu selama pemanasan terjaga dengan baik.`
  },

  // ==================== MODUL E: FAKTOR DAYA AC (4 soal) ====================
  {
    id: 'ex-fd-1',
    module: 'faktor-daya',
    difficulty: 'Menengah',
    source: 'Perhitungan Teoritis Modul E (Alat Praktikum)',
    title: 'Menghitung Faktor Daya Teoritis Rangkaian RLC Seri',
    question: `Sebuah rangkaian RLC seri dihubungkan ke sumber AC <code>f = 50 Hz</code>, terdiri dari resistor <code>R = 20 Ω</code>, kumparan (<code>L = 36 mH</code>, hambatan dalam <code>r = 9,8 Ω</code>), dan kapasitor <code>C = 1000 µF</code>. Hitunglah X<sub>L</sub>, X<sub>C</sub>, impedansi Z, sudut fase φ, dan faktor daya teoritis (cos φ)!`,
    hint: 'Jangan lupa menjumlahkan resistor luar R dengan hambatan dalam koil r: R_tot = R + r.',
    solution: `<strong>1. Resistansi total:</strong><br>
    <code>R<sub>tot</sub> = 20 + 9,8 = 29,8 Ω</code><br><br>
    <strong>2. Reaktansi induktif & kapasitif (π = 3,14):</strong><br>
    • <code>X<sub>L</sub> = 2πfL = 2(3,14)(50)(0,036) = <strong>11,30 Ω</strong></code><br>
    • <code>X<sub>C</sub> = 1/(2πfC) = 1 / [2(3,14)(50)(10⁻³)] = <strong>3,18 Ω</strong></code><br><br>
    <strong>3. Impedansi (Z):</strong><br>
    <code>Z = √[ 29,8² + (11,30 − 3,18)² ] = √(888,04 + 65,93) = <strong>30,89 Ω</strong></code><br><br>
    <strong>4. Sudut fase & Faktor Daya:</strong><br>
    • <code>tan φ = (11,30 − 3,18) / 29,8 = 0,272</code> → <code>φ = <strong>15,2°</strong></code><br>
    • <code>cos φ = R<sub>tot</sub> / Z = 29,8 / 30,89 = <strong>0,965</strong></code> (96,5%).`
  },
  {
    id: 'ex-fd-2',
    module: 'faktor-daya',
    difficulty: 'Menantang',
    source: 'Tugas Pendahuluan Modul E No. 3',
    title: 'Pembuktian Rumus P = V_eff · I_eff · cos φ dari Arus & Tegangan Sesaat',
    question: `Buktikan bahwa daya rata-rata pada rangkaian AC memenuhi <code>P = V<sub>eff</sub> · I<sub>eff</sub> · cos φ</code> mulai dari definisi tegangan sesaat <code>v(t) = V<sub>m</sub> sin(ωt)</code> dan arus sesaat <code>i(t) = I<sub>m</sub> sin(ωt − φ)</code>!`,
    hint: 'Gunakan identitas trigonometri sin A · sin B = ½[cos(A − B) − cos(A + B)], lalu ambil rata-rata selama satu periode.',
    solution: `<strong>Langkah 1 — Daya sesaat p(t):</strong><br>
    <code>p(t) = v(t) · i(t) = V<sub>m</sub> I<sub>m</sub> sin(ωt) · sin(ωt − φ)</code><br><br>
    <strong>Langkah 2 — Identitas trigonometri:</strong><br>
    <code>sin(ωt)·sin(ωt − φ) = ½ [ cos(φ) − cos(2ωt − φ) ]</code><br>
    Maka: <code>p(t) = ½ V<sub>m</sub> I<sub>m</sub> cos(φ) − ½ V<sub>m</sub> I<sub>m</sub> cos(2ωt − φ)</code><br><br>
    <strong>Langkah 3 — Rata-rata dalam satu periode (T):</strong><br>
    Nilai rata-rata fungsi kosinus penuh <code>cos(2ωt − φ)</code> dalam satu periode adalah <strong>0</strong>.<br>
    Sehingga: <code>P = ½ V<sub>m</sub> I<sub>m</sub> cos(φ) = (V<sub>m</sub>/√2) · (I<sub>m</sub>/√2) · cos(φ)</code><br><br>
    Karena <code>V<sub>eff</sub> = V<sub>m</sub>/√2</code> dan <code>I<sub>eff</sub> = I<sub>m</sub>/√2</code>, terbukti:<br>
    <strong><code>P = V<sub>eff</sub> · I<sub>eff</sub> · cos φ</code></strong> ✓.`
  },
  {
    id: 'ex-fd-3',
    module: 'faktor-daya',
    difficulty: 'Menengah',
    source: 'Pengolahan Data Modul E (Percobaan 1 Kumparan Saja, F.2–F.4)',
    title: 'Faktor Daya Kumparan dari MKT (P vs Veff·Ieff) vs Teoritis',
    question: `Pada Percobaan 1 (kumparan saja: <code>r = 9,8 Ω</code>, <code>L = 36 mH</code>, <code>f = 50 Hz</code>) dicatat 4 data:<br>
    • <code>V = 4 V, I = 0,27 A, P = 0,70 W</code><br>
    • <code>V = 8 V, I = 0,53 A, P = 2,75 W</code><br>
    • <code>V = 12 V, I = 0,80 A, P = 6,20 W</code><br>
    • <code>V = 16 V, I = 1,07 A, P = 11,10 W</code><br>
    Hitung <code>cos φ</code> eksperimen dari gradien MKT (<code>P</code> vs <code>V·I</code>) dan bandingkan dengan <code>cos φ</code> teoritis kumparan!`,
    hint: 'Hitung dulu daya semu S = V·I untuk tiap baris; untuk teoritis kumparan saja, XC = 0 sehingga Z = √(r² + XL²).',
    solution: `<strong>1. Daya semu S = V<sub>eff</sub> · I<sub>eff</sub> dan rasio P/S:</strong><br>
    • Data 1: <code>S = 1,08 VA</code> (<code>P/S = 0,648</code>)<br>
    • Data 2: <code>S = 4,24 VA</code> (<code>P/S = 0,649</code>)<br>
    • Data 3: <code>S = 9,60 VA</code> (<code>P/S = 0,646</code>)<br>
    • Data 4: <code>S = 17,12 VA</code> (<code>P/S = 0,648</code>)<br>
    • Gradien MKT <code>P</code> terhadap <code>S</code> menghasilkan <strong><code>cos φ<sub>MKT</sub> = 0,648</code></strong>.<br><br>
    <strong>2. Faktor daya teoritis kumparan (tanpa C):</strong><br>
    • <code>X<sub>L</sub> = 2(3,14)(50)(0,036) = 11,30 Ω</code><br>
    • <code>Z = √(9,8² + 11,30²) = √(96,04 + 127,69) = 14,96 Ω</code><br>
    • <code>cos φ<sub>teori</sub> = r / Z = 9,8 / 14,96 = <strong>0,655</strong></code>.<br><br>
    <strong>Perbandingan:</strong> KSR = <code>|0,648 − 0,655|/0,655 × 100% = <strong>1,07%</strong></code> (sangat sesuai dengan teori).`
  },
  {
    id: 'ex-fd-4',
    module: 'faktor-daya',
    difficulty: 'Dasar',
    source: 'Pengolahan Data Modul E (Percobaan 3 Variasi R, E.4 & F.5)',
    title: 'Menentukan Nilai R yang Menghasilkan Faktor Daya Maksimum',
    question: `Pada Percobaan 3 Modul E (<code>V<sub>eff</sub> = 18 V</code>, <code>f = 50 Hz</code>, kumparan <code>L = 36 mH, r = 9,8 Ω</code>, kapasitor <code>C = 1000 µF</code>), resistor seri divariasikan: <code>R = 10 Ω, 20 Ω, 40 Ω, 80 Ω</code>.<br>
    Hitung <code>cos φ</code> teoritis masing-masing dan tentukan R mana yang menghasilkan faktor daya maksimum!`,
    hint: 'Gunakan XL − XC = 11,30 − 3,18 = 8,12 Ω yang bernilai tetap, lalu hitung R_tot = R + 9,8 Ω dan cos φ = R_tot / √(R_tot² + 8,12²).',
    solution: `<strong>Reaktansi bersih (konstan):</strong><br>
    <code>X<sub>L</sub> − X<sub>C</sub> = 11,30 − 3,18 = 8,12 Ω</code><br><br>
    <strong>Perhitungan untuk tiap variasi R (<code>R<sub>tot</sub> = R + 9,8 Ω</code>):</strong><br>
    1. <code>R = 10 Ω</code> → <code>R<sub>tot</sub> = 19,8 Ω</code>, <code>Z = 21,40 Ω</code> → <code>cos φ = <strong>0,925</strong></code><br>
    2. <code>R = 20 Ω</code> → <code>R<sub>tot</sub> = 29,8 Ω</code>, <code>Z = 30,89 Ω</code> → <code>cos φ = <strong>0,965</strong></code><br>
    3. <code>R = 40 Ω</code> → <code>R<sub>tot</sub> = 49,8 Ω</code>, <code>Z = 50,46 Ω</code> → <code>cos φ = <strong>0,987</strong></code><br>
    4. <code>R = 80 Ω</code> → <code>R<sub>tot</sub> = 89,8 Ω</code>, <code>Z = 90,17 Ω</code> → <code>cos φ = <strong>0,996</strong></code><br><br>
    <strong>Kesimpulan:</strong> Faktor daya maksimum dicapai pada <strong><code>R = 80 Ω</code></strong> (<code>cos φ = 0,996</code>), karena semakin besar R maka sifat resistif makin dominan dan sudut fase φ mendekati 0°.`
  },

  // ==================== MODUL F: HUKUM BOYLE (4 soal) ====================
  {
    id: 'ex-boyle-1',
    module: 'boyle',
    difficulty: 'Menengah',
    source: 'Tugas Pendahuluan Modul F No. 5',
    title: 'Konversi Tekanan dan Jumlah Mol Udara dalam Tabung',
    question: `Sebuah tabung berdiameter dalam <code>d = 9,00 mm</code> dan tinggi <code>L₀ = 19,0 cm</code> berisi udara (<code>π = 3,14</code>). Tekanan di dalam tabung <code>924 mbar</code> dan suhu <code>27 °C</code>.<br>
    a) Nyatakan tekanan dalam cmHg dan Pa!<br>
    b) Hitung jumlah mol udara dalam tabung!`,
    hint: '1 atm = 76 cmHg = 101.300 Pa, dan 1 mbar = 100 Pa. Volume silinder V = ¼πd² · L₀.',
    solution: `<strong>a) Konversi Tekanan:</strong><br>
    • Dalam Pascal: <code>P = 924 mbar × 100 = <strong>92.400 Pa</strong></code><br>
    • Dalam cmHg: <code>P = (92.400 / 101.300) × 76 cmHg = <strong>69,32 cmHg</strong></code><br><br>
    <strong>b) Jumlah Mol Udara (n):</strong><br>
    • Jari-jari <code>r = 4,50 mm = 4,50 × 10⁻³ m</code>, <code>L₀ = 0,19 m</code>, <code>T = 27 + 273 = 300 K</code><br>
    • Luas penampang: <code>A = πr² = 3,14 × (4,5 × 10⁻³)² = 6,3585 × 10⁻⁵ m²</code><br>
    • Volume: <code>V = A · L₀ = 6,3585 × 10⁻⁵ × 0,19 = 1,208 × 10⁻⁵ m³</code><br>
    • <code>n = (P·V)/(R·T) = (92.400 × 1,208 × 10⁻⁵) / (8,314 × 300)</code><br>
    • <code>n = 1,116 / 2.494,2 = <strong>4,48 × 10⁻⁴ mol</strong></code>.`
  },
  {
    id: 'ex-boyle-2',
    module: 'boyle',
    difficulty: 'Menengah',
    source: 'Pengolahan Data Modul F No. 2–5',
    title: 'Menentukan Tekanan Udara Luar (Bar) dan Mol Udara dari MKT Pipa U',
    question: `Hasil regresi linear (MKT) data percobaan Hukum Boyle (<code>h</code> dalam cm vs <code>1/L</code> dalam 1/cm) memberikan persamaan <code>h = −69,5 + 1320 (1/L)</code>.<br>
    Jika <code>ρ<sub>Hg</sub> = 13.600 kg/m³</code>, <code>g = 9,8 m/s²</code>, luas penampang pipa <code>A = 6,36 × 10⁻⁵ m²</code>, dan suhu ruang <code>T = 300 K</code>, hitunglah:<br>
    a) Tekanan udara luar (Bar<sub>coba</sub>) dalam mbar<br>
    b) Jumlah mol udara (n) dalam pipa tertutup!`,
    hint: 'Bandingkan dengan h = M(1/L) − N. Jangan lupa ubah M (cm² → m²) dan N (cm → m)!',
    solution: `<strong>Identifikasi & Konversi SI:</strong><br>
    • <code>M = 1320 cm² = 1320 × 10⁻⁴ m² = 0,132 m²</code><br>
    • <code>N = −(−69,5) = 69,5 cm = 0,695 m</code><br><br>
    <strong>a) Tekanan Udara Luar (Bar<sub>coba</sub>):</strong><br>
    <code>Bar<sub>coba</sub> = ρ · g · N = 13.600 × 9,8 × 0,695 = 92.630 Pa</code><br>
    Dalam mbar: <code>92.630 / 100 = <strong>926,3 mbar</strong></code>.<br><br>
    <strong>b) Jumlah Mol Udara (n):</strong><br>
    • <code>C = ρ · g · A · M = 13.600 × 9,8 × 6,36 × 10⁻⁵ × 0,132 = 1,119 J</code><br>
    • <code>n = C / (R · T) = 1,119 / (8,314 × 300) = <strong>4,49 × 10⁻⁴ mol</strong></code>.`
  },
  {
    id: 'ex-boyle-3',
    module: 'boyle',
    difficulty: 'Dasar',
    source: 'Tugas Pendahuluan Modul F No. 2',
    title: 'Pembuktian Persamaan Linear h = M(1/L) − N dan Analisis Satuannya',
    question: `Buktikan bahwa persamaan <code>h = M(1/L) − N</code> dengan <code>M = C/(ρgA)</code> dan <code>N = Bar/(ρg)</code> dapat diturunkan dari Hukum Boyle <code>P·V = nRT = C</code>! Tentukan pula satuan <code>M</code> dan <code>N</code> jika <code>h</code> dan <code>L</code> diukur dalam cm!`,
    hint: 'Substitusikan P = Bar + ρgh (tekanan hidrostatis raksa + udara luar) dan V = A·L ke P·V = C.',
    solution: `<strong>1. Penurunan Rumus:</strong><br>
    • Tekanan udara terjebak di pipa kiri: <code>P = Bar + ρgh</code> (berlaku untuk h positif maupun h negatif).<br>
    • Volume udara berbentuk silinder: <code>V = A · L</code>.<br>
    • Substitusi ke Hukum Boyle <code>P · V = C</code>:<br>
    <code>(Bar + ρgh) · (A · L) = C</code><br>
    • Bagi kedua ruas dengan <code>A · L</code>: <code>Bar + ρgh = C / (A · L)</code><br>
    • Bagi kedua ruas dengan <code>ρg</code>: <code>Bar/(ρg) + h = [C / (ρgA)] · (1/L)</code><br>
    • Pindahkan suku pertama ke kanan:<br>
    <strong><code>h = [C / (ρgA)] · (1/L) − [Bar / (ρg)]</code></strong> → <strong><code>h = M(1/L) − N</code></strong> ✓.<br><br>
    <strong>2. Analisis Satuan (jika h dan L dalam cm):</strong><br>
    • Setiap suku harus bersatuan <code>cm</code>:<br>
    • <code>M · (1/cm) = cm</code> → satuan <strong><code>M = cm²</code></strong>.<br>
    • Suku <code>N</code> sama dengan satuan <code>h</code> → satuan <strong><code>N = cm</code></strong>.`
  },
  {
    id: 'ex-boyle-4',
    module: 'boyle',
    difficulty: 'Menantang',
    source: 'Pengolahan Data Modul F (Pertanyaan F.3–F.4)',
    title: 'Perbandingan Bar_coba terhadap Bar_ukur_langsung (Data Ruang)',
    question: `Pada percobaan Hukum Boyle, hasil regresi linear (MKT) memberikan intersep <code>A = −69,2 cm</code>. Sementara itu, barometer laboratorium (data ruang) menunjukkan tekanan udara luar <code>Bar<sub>ukur</sub> = 924,0 mbar</code>.<br>
    Hitung <code>Bar<sub>coba</sub></code> (dengan <code>ρ<sub>Hg</sub> = 13.600 kg/m³</code>, <code>g = 9,8 m/s²</code>), rasio <code>Bar<sub>coba</sub> / Bar<sub>ukur</sub></code>, KSR-nya, dan sebutkan 2 sumber kesalahan utama!`,
    hint: 'N = −A (ubah ke meter), lalu Bar_coba = ρ·g·N (Pa → bagi 100 jadi mbar).',
    solution: `<strong>1. Hitung Bar<sub>coba</sub>:</strong><br>
    • <code>N = −A = 69,2 cm = 0,692 m</code><br>
    • <code>Bar<sub>coba</sub> = ρ · g · N = 13.600 × 9,8 × 0,692 = 92.230 Pa</code><br>
    • Dalam mbar: <code>Bar<sub>coba</sub> = 92.230 / 100 = <strong>922,3 mbar</strong></code><br><br>
    <strong>2. Rasio & Kesalahan Relatif (KSR):</strong><br>
    • Rasio: <code>Bar<sub>coba</sub> / Bar<sub>ukur</sub> = 922,3 / 924,0 = <strong>0,9982</strong></code> (sangat mendekati 1)<br>
    • <code>KSR = |922,3 − 924,0| / 924,0 × 100% = <strong>0,18%</strong></code><br><br>
    <strong>3. Sumber Kesalahan Utama:</strong><br>
    • <strong>Paralaks pembacaan mistar</strong> pada permukaan meniskus cembung air raksa saat menentukan <code>h</code> dan <code>L</code>.<br>
    • <strong>Ketidakkonstanan suhu udara</strong> di dalam pipa (karena sentuhan tangan/fluktuasi ruang) atau <strong>kebocoran mikro</strong> pada keran kaca.`
  }
];

const QUIZ_QUESTIONS = [
  // Pengantar (4)
  {
    id: 'q-ank-1',
    module: 'pengantar',
    question: 'Hasil pengukuran tunggal menggunakan mistar dengan skala terkecil 1 mm (0,1 cm) menghasilkan pembacaan 14,5 cm. Bagaimana penulisan hasil beserta ketidakpastian mutlaknya?',
    options: [
      '(14,5 ± 0,1) cm',
      '(14,50 ± 0,05) cm',
      '(14,5 ± 0,5) cm',
      '(14,50 ± 0,01) cm'
    ],
    answer: 1,
    explanation: 'Ketidakpastian mutlak pengukuran tunggal adalah Δx = ½ × skala terkecil = ½ × 0,1 cm = 0,05 cm. Jumlah angka desimal x₀ disamakan dengan Δx sehingga ditulis (14,50 ± 0,05) cm.'
  },
  {
    id: 'q-ank-2',
    module: 'pengantar',
    question: 'Berapa banyak angka penting yang terdapat pada bilangan hasil pengukuran 0,04050 kg?',
    options: ['2 angka penting', '3 angka penting', '4 angka penting', '5 angka penting'],
    answer: 2,
    explanation: 'Nol di kiri angka bukan nol (0,0...) bukan AP. Angka 4, 0 (di antara bukan nol), 5, dan 0 (di belakang koma setelah bukan nol) semuanya AP → total 4 AP.'
  },
  {
    id: 'q-ank-3',
    module: 'pengantar',
    question: 'Hasil perkalian 50,1 cm × 3,0 cm menurut aturan angka penting adalah...',
    options: ['150,3 cm²', '150 cm² (3 AP)', '1,5 × 10² cm² (2 AP)', '150,30 cm²'],
    answer: 2,
    explanation: '50,1 memiliki 3 AP dan 3,0 memiliki 2 AP. Hasil perkalian mengikuti jumlah AP paling sedikit (2 AP), yaitu 1,5 × 10² cm².'
  },
  {
    id: 'q-ank-4',
    module: 'pengantar',
    question: 'Pada Ms. Excel, output fungsi LINEST menghasilkan matriks 2×5. Kolom pertama (mis. sel E2) dan kolom kedua (mis. sel F2) pada baris pertama berturut-turut menyatakan...',
    options: [
      'Intersep (a) dan Gradien (b)',
      'Gradien (b) dan Intersep (a)',
      'Rata-rata X dan Rata-rata Y',
      'Korelasi (r) dan Ketidakpastian (Δx)'
    ],
    answer: 1,
    explanation: 'Sesuai Slide ANK 1AB Hal. 21, pada output LINEST 2×5, sel pertama (E2) adalah kemiringan/gradien (b) dan sel kedua (F2) adalah intersep (a).'
  },

  // Modul A: GJB (4)
  {
    id: 'q-gjb-1',
    module: 'gjb',
    question: 'Pada percobaan Gerak Jatuh Bebas, jika dibuat grafik linear dengan h sebagai sumbu Y dan t² sebagai sumbu X, maka percepatan gravitasi g sama dengan...',
    options: ['Gradien grafik (B)', 'Setengah gradien grafik (B/2)', 'Dua kali gradien grafik (2B)', 'Kuadrat gradien grafik (B²)'],
    answer: 2,
    explanation: 'Dari rumus h = ½ g t², jika Y = h dan X = t², maka gradien B = ½ g, sehingga g = 2B.'
  },
  {
    id: 'q-gjb-2',
    module: 'gjb',
    question: 'Jika grafik v² (sumbu Y) terhadap h (sumbu X) pada percobaan GJB memiliki gradien 19,6 m/s², maka nilai g yang diperoleh adalah...',
    options: ['4,9 m/s²', '9,8 m/s²', '19,6 m/s²', '39,2 m/s²'],
    answer: 1,
    explanation: 'Dari v² = 2gh, gradien B = 2g. Maka g = B / 2 = 19,6 / 2 = 9,8 m/s².'
  },
  {
    id: 'q-gjb-3',
    module: 'gjb',
    question: 'Bola logam berdiameter 18 mm melewati sensor cahaya selama Δt = 0,009 s. Berapakah kelajuan bola saat melewati sensor?',
    options: ['0,5 m/s', '1,8 m/s', '2,0 m/s', '20,0 m/s'],
    answer: 2,
    explanation: 'd = 18 mm = 0,018 m. Kelajuan v = d / Δt = 0,018 / 0,009 = 2,0 m/s.'
  },
  {
    id: 'q-gjb-4',
    module: 'gjb',
    question: 'Pada linearisasi rumus hambatan kawat R = ρ(l/A) dengan R sebagai ordinat (Y) dan l sebagai absis (X), maka hambatan jenis ρ sama dengan...',
    options: ['Gradien dibagi A (B / A)', 'Gradien dikali A (B · A)', 'Intersep dikali A', 'Seper gradien (1 / B)'],
    answer: 1,
    explanation: 'Dari R = (ρ/A)·l, gradien garis adalah B = ρ/A sehingga ρ = B · A.'
  },

  // Modul B: Hukum Joule (4)
  {
    id: 'q-joule-1',
    module: 'joule',
    question: 'Kawat pemanas dialiri arus 3 A pada tegangan 10 V selama 2 menit. Berapakah energi listrik (W) yang diberikan?',
    options: ['60 J', '600 J', '3.600 J', '7.200 J'],
    answer: 2,
    explanation: 't = 2 menit = 120 s. W = V · I · t = 10 × 3 × 120 = 3.600 J.'
  },
  {
    id: 'q-joule-2',
    module: 'joule',
    question: 'Tujuan utama dilakukannya Koreksi Newton pada percobaan Hukum Joule adalah...',
    options: [
      'Mengoreksi kesalahan pembacaan voltmeter',
      'Mengkompensasi kalor yang hilang ke lingkungan selama pemanasan',
      'Menghitung hambatan dalam kabel penghubung',
      'Menentukan massa jenis air dalam kalorimeter'
    ],
    answer: 1,
    explanation: 'Selama pemanasan, sebagian kalor terlepas ke udara ruang (yang suhunya lebih rendah). Koreksi Newton menambahkan ΔT₁ untuk mendapatkan suhu maksimum ideal Tmax = T₁ + ΔT₁.'
  },
  {
    id: 'q-joule-3',
    module: 'joule',
    question: 'Pada grafik kalor Q terhadap energi listrik W dari percobaan menggunakan Joulemeter, secara ideal kemiringan (gradien) grafiknya bernilai...',
    options: ['0', '0,5', '1', '4,186'],
    answer: 2,
    explanation: 'Menurut hukum kekekalan energi, jika seluruh energi listrik berubah menjadi kalor tanpa rugi-rugi (Q = W), maka gradien Q/W = 1.'
  },
  {
    id: 'q-joule-4',
    module: 'joule',
    question: 'Pada percobaan Hukum Joule, setelah pemanasan 2 menit (120 s) power supply dimatikan, namun suhu tetap dicatat hingga 4 menit berikutnya (total 360 s) untuk...',
    options: [
      'Menunggu air mendidih sempurna',
      'Mendapatkan kurva pendinginan guna menghitung konstanta k pada Koreksi Newton',
      'Mengkalibrasi ulang termometer digital',
      'Mengukur hambatan kawat saat dingin'
    ],
    answer: 1,
    explanation: 'Fase pendinginan (120–360 s) dipakai mencari konstanta pendinginan k dari (T₁ − T₂)/Δt₂ = k(Tc − Tr), yang kemudian dipakai menghitung koreksi ΔT₁.'
  },

  // Modul C: Rangkaian Resistor (4)
  {
    id: 'q-res-1',
    module: 'resistor',
    question: 'Dua resistor R₁ = 30 Ω dan R₂ = 60 Ω dirangkai paralel. Berapakah hambatan penggantinya?',
    options: ['20 Ω', '45 Ω', '90 Ω', '180 Ω'],
    answer: 0,
    explanation: '1/Rp = 1/30 + 1/60 = 3/60 → Rp = 20 Ω.'
  },
  {
    id: 'q-res-2',
    module: 'resistor',
    question: 'Untuk mengukur tegangan dan arus pada sebuah resistor secara bersamaan, pemasangan alat ukur yang benar adalah...',
    options: [
      'Amperemeter paralel, Voltmeter seri',
      'Amperemeter seri, Voltmeter paralel',
      'Keduanya dipasang seri',
      'Keduanya dipasang paralel'
    ],
    answer: 1,
    explanation: 'Amperemeter (hambatan sangat kecil) selalu dipasang SERI agar dilewati arus yang sama; Voltmeter (hambatan sangat besar) selalu dipasang PARALEL mengapit komponen.'
  },
  {
    id: 'q-res-3',
    module: 'resistor',
    question: 'Pada rangkaian seri dua resistor dengan sumber tegangan ε, pernyataan yang BENAR adalah...',
    options: [
      'Tegangan pada tiap resistor selalu sama besar',
      'Arus total sama dengan jumlah arus masing-masing resistor',
      'Kuat arus pada setiap resistor sama besar dan ε = V₁ + V₂',
      'Hambatan total lebih kecil dari resistor terkecil'
    ],
    answer: 2,
    explanation: 'Pada rangkaian seri: I₁ = I₂ = I_total dan ε = V₁ + V₂.'
  },
  {
    id: 'q-res-4',
    module: 'resistor',
    question: 'Pada Percobaan 3 Modul C (rangkaian kombinasi R₁ seri dengan R₂ ∥ R₃), berapa jumlah Amperemeter dan Voltmeter yang dipasang?',
    options: [
      '1 Amperemeter dan 3 Voltmeter',
      '3 Amperemeter dan 3 Voltmeter',
      '3 Amperemeter dan 4 Voltmeter',
      '4 Amperemeter dan 3 Voltmeter'
    ],
    answer: 2,
    explanation: 'Sesuai prosedur Modul C, rangkaian kombinasi dipasang 3 Amperemeter (I₁, I₂, I₃) dan 4 Voltmeter (Vsumber, V₁, V₂, V₃).'
  },

  // Modul D: Hukum Gay-Lussac (4)
  {
    id: 'q-gl-1',
    module: 'gay-lussac',
    question: 'Pada percobaan Hukum Gay-Lussac (grafik P terhadap T dalam °C), titik potong perpanjangan garis lurus terhadap sumbu T (saat P = 0) menyatakan...',
    options: [
      'Titik didih air (100 °C)',
      'Suhu ruang praktikum',
      'Suhu nol mutlak (≈ −273,15 °C)',
      'Jumlah mol gas dalam labu'
    ],
    answer: 2,
    explanation: 'Saat diekstrapolasi hingga P = 0 Pa, garis memotong sumbu T (°C) pada suhu nol mutlak, yang secara teoritis bernilai −273,15 °C.'
  },
  {
    id: 'q-gl-2',
    module: 'gay-lussac',
    question: 'Jika hasil regresi linear P (Pa) terhadap T (°C) memiliki gradien B = 250 Pa/K dan volume labu V₀ = 1,0 × 10⁻⁴ m³, maka jumlah mol udara (n) adalah... (R = 8,314 J/mol·K)',
    options: ['3,01 × 10⁻³ mol', '3,01 × 10⁻² mol', '2,50 × 10⁻³ mol', '2,08 × 10⁻¹ mol'],
    answer: 0,
    explanation: 'Karena B = nR/V₀, maka n = (B · V₀)/R = (250 × 10⁻⁴)/8,314 = 0,025 / 8,314 ≈ 3,01 × 10⁻³ mol.'
  },
  {
    id: 'q-gl-3',
    module: 'gay-lussac',
    question: 'Mengapa pada percobaan Hukum Gay-Lussac laju kenaikan suhu air pemanas dibatasi harus lebih lambat dari 90 detik per 1 °C?',
    options: [
      'Agar kompor listrik tidak kelebihan daya',
      'Agar tercapai kesetimbangan termal antara air, labu kaca, udara di dalam labu, dan termometer',
      'Agar volume labu kaca memuai lebih cepat',
      'Agar sensor tekanan Vernier tidak terputus dari Bluetooth'
    ],
    answer: 1,
    explanation: 'Pemanasan lambat memastikan suhu udara di dalam labu benar-benar sama dengan suhu yang dibaca termometer (kesetimbangan termal).'
  },
  {
    id: 'q-gl-4',
    module: 'gay-lussac',
    question: 'Dalam satuan SI, satuan konstanta C = P / T = nR / V pada Hukum Gay-Lussac adalah...',
    options: ['Pa · K', 'Pa / K', 'J / K', 'mbar / °C'],
    answer: 1,
    explanation: 'Tekanan P dalam SI bersatuan Pa dan suhu mutlak T bersatuan K, sehingga C = P/T bersatuan Pa/K (atau N/(m²·K)).'
  },

  // Modul E: Faktor Daya AC (4)
  {
    id: 'q-fd-1',
    module: 'faktor-daya',
    question: 'Sebuah beban AC bekerja pada Veff = 12 V dan Ieff = 0,5 A, sementara Wattmeter menunjukkan daya aktual P = 4,8 W. Berapakah faktor daya (cos φ) rangkaian tersebut?',
    options: ['0,60', '0,75', '0,80', '0,90'],
    answer: 2,
    explanation: 'Daya semu S = Veff × Ieff = 12 × 0,5 = 6,0 VA. Faktor daya cos φ = P / S = 4,8 / 6,0 = 0,80.'
  },
  {
    id: 'q-fd-2',
    module: 'faktor-daya',
    question: 'Faktor daya rangkaian RLC seri mencapai nilai maksimum (cos φ = 1) pada kondisi resonansi, yaitu saat...',
    options: ['R = 0', 'XL = XC', 'XL > XC', 'Z = 0'],
    answer: 1,
    explanation: 'Saat XL = XC, reaktansi total saling meniadakan sehingga tan φ = (XL − XC)/R = 0 → φ = 0° → cos φ = 1 (maksimum).'
  },
  {
    id: 'q-fd-3',
    module: 'faktor-daya',
    question: 'Pada Percobaan 3 Modul E (L = 36 mH dan C = 1000 µF tetap pada 50 Hz), resistor seri divariasikan antara 10, 20, 40, dan 80 Ω. Nilai R manakah yang menghasilkan faktor daya (cos φ) terbesar?',
    options: ['10 Ω', '20 Ω', '40 Ω', '80 Ω'],
    answer: 3,
    explanation: 'Karena cos φ = Rtot / √(Rtot² + (XL − XC)²), semakin besar R maka porsi resistif makin dominan sehingga cos φ makin mendekati 1 (terbesar pada R = 80 Ω, cos φ ≈ 0,996).'
  },
  {
    id: 'q-fd-4',
    module: 'faktor-daya',
    question: 'Mengapa daya P terbaca Wattmeter pada rangkaian RLC non-resonan selalu lebih kecil daripada hasil kali Veff × Ieff?',
    options: [
      'Karena Wattmeter hanya mengukur arus DC',
      'Karena terdapat beda fase φ ≠ 0° sehingga cos φ < 1 dan P = Veff·Ieff·cos φ',
      'Karena hambatan dalam voltmeter nol',
      'Karena tegangan AC tidak memiliki nilai efektif'
    ],
    answer: 1,
    explanation: 'Veff × Ieff adalah daya semu (S), sedangkan Wattmeter mengukur daya nyata P = S · cos φ. Saat φ ≠ 0°, cos φ < 1 sehingga P < Veff · Ieff.'
  },

  // Modul F: Hukum Boyle (4)
  {
    id: 'q-boyle-1',
    module: 'boyle',
    question: 'Pada percobaan Hukum Boyle menggunakan pipa U dengan persamaan linear h = M(1/L) − N, tekanan udara luar (Bar) ditentukan dari...',
    options: ['Bar = ρ · g · M', 'Bar = ρ · g · N', 'Bar = M / (ρ · g)', 'Bar = N / (ρ · g)'],
    answer: 1,
    explanation: 'Dari penurunan teori, N = Bar / (ρg), sehingga Bar = ρ · g · N (dengan N dalam meter).'
  },
  {
    id: 'q-boyle-2',
    module: 'boyle',
    question: 'Tekanan sebesar 924 mbar jika dikonversi ke satuan Pascal (Pa) adalah...',
    options: ['9,24 Pa', '924 Pa', '9.240 Pa', '92.400 Pa'],
    answer: 3,
    explanation: '1 mbar = 100 Pa, sehingga 924 mbar = 924 × 100 = 92.400 Pa.'
  },
  {
    id: 'q-boyle-3',
    module: 'boyle',
    question: 'Pada persamaan h = M(1/L) − N, jika h dan L diukur dalam satuan cm, maka satuan M dan N berturut-turut adalah...',
    options: ['cm dan cm²', 'cm² dan cm', '1/cm dan cm', 'm² dan Pa'],
    answer: 1,
    explanation: 'Agar M × (1/cm) bersatuan cm, maka M harus bersatuan cm². Sedangkan N bersatuan sama dengan h, yaitu cm.'
  },
  {
    id: 'q-boyle-4',
    module: 'boyle',
    question: 'Untuk memperoleh data h negatif pada percobaan pipa U Hukum Boyle, langkah yang dilakukan adalah...',
    options: [
      'Menarik pipa kanan ke atas sehingga raksa kanan lebih tinggi dari kiri',
      'Menurunkan pipa kanan ke bawah sehingga raksa kanan lebih rendah dari kiri',
      'Membuka keran kaca di pipa kiri agar udara keluar',
      'Memanaskan pipa kiri dengan hot plate'
    ],
    answer: 1,
    explanation: 'Saat pipa kanan diturunkan ke bawah (keran kiri tertutup), permukaan raksa kanan lebih rendah dari kiri (h negatif) dan udara di pipa kiri mengembang (P < Bar).'
  }
];

const FORMULA_SHEET = [
  {
    module: 'pengantar',
    items: [
      { name: 'Ketidakpastian Tunggal', formula: 'x = x₀ ± Δx,  Δx = ½ × skala terkecil' },
      { name: 'Ketidakpastian Relatif', formula: 'KR = (Δx / x) × 100%' },
      { name: 'Nilai Satuan Skala (NSS)', formula: 'NSS = Nilai maks (dibulatkan) / Panjang efektif (180 atau 280 mm)' },
      { name: 'MKT Gradien (b)', formula: 'b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²]' },
      { name: 'MKT Intersep (a) & Excel', formula: 'a = ȳ − b·x̄   |   Excel LINEST 2×5: E2 = b, F2 = a' }
    ]
  },
  {
    module: 'gjb',
    items: [
      { name: 'Ketinggian GJB', formula: 'h = ½ g t²  →  g = 2 × gradien(h vs t²)' },
      { name: 'Kecepatan GJB', formula: 'v² = 2 g h  →  g = ½ × gradien(v² vs h)' },
      { name: 'Kelajuan Sensor LB', formula: 'v = d / Δt' },
      { name: 'Gerak Vertikal ke Atas', formula: 't = [v₀ + √(v₀² + 2gh)] / g   |   v = √(v₀² + 2gh)' }
    ]
  },
  {
    module: 'joule',
    items: [
      { name: 'Energi Listrik', formula: 'W = V · I · t = I² · R · t' },
      { name: 'Kalor & Massa Air', formula: 'Q = m · c · ΔT   |   m_air = m₂ − m₁' },
      { name: 'Koreksi Newton', formula: '(T₁−T₂)/Δt₂ = k(Tc−Tr),  ΔT₁/Δt₁ = k[(T₀+T₁)/2 − Tr]' },
      { name: 'Suhu Maksimum', formula: 'Tmax = T₁ + ΔT₁,  ΔT = Tmax − T₀' }
    ]
  },
  {
    module: 'resistor',
    items: [
      { name: 'Hukum Ohm', formula: 'R = V / I   (suhu konstan)' },
      { name: 'Hukum Kirchhoff', formula: 'Σ I_masuk = Σ I_keluar  |  Σ ε + Σ I·R = 0' },
      { name: 'Seri & Paralel', formula: 'Rs = R₁ + R₂  |  1/Rp = 1/R₁ + 1/R₂' },
      { name: 'Kombinasi (R₁ + R₂∥R₃)', formula: 'Rtot = R₁ + (R₂·R₃)/(R₂+R₃)' }
    ]
  },
  {
    module: 'gay-lussac',
    items: [
      { name: 'Hukum Gay-Lussac', formula: 'P / T = C = nR / V   (satuan C: Pa/K)' },
      { name: 'Jumlah Mol (Awal vs Regresi)', formula: 'n_hitung = (P₀·V₀)/(R·T₀)  |  n_coba = (B·V₀)/R' },
      { name: 'Suhu Nol Mutlak', formula: 'T_M = −A / B  (teori: −273,15 °C)' },
      { name: 'Kesalahan Relatif', formula: 'KSR = |(nilai_coba − nilai_teori) / nilai_teori| × 100%' }
    ]
  },
  {
    module: 'faktor-daya',
    items: [
      { name: 'Daya Aktual & Efektif', formula: 'P = Veff · Ieff · cos φ   |   Veff = Vm/√2, Ieff = Im/√2' },
      { name: 'Reaktansi', formula: 'XL = 2πfL  |  XC = 1 / (2πfC)' },
      { name: 'Impedansi & Fase', formula: 'Z = √[Rtot² + (XL − XC)²]  |  tan φ = (XL − XC)/Rtot' },
      { name: 'Faktor Daya & Resonansi', formula: 'cos φ = P / (Veff·Ieff) = Rtot / Z   (maks = 1 saat XL = XC)' }
    ]
  },
  {
    module: 'boyle',
    items: [
      { name: 'Hukum Boyle', formula: 'P · V = n · R · T = C   (V = A·L, A = ¼πd²)' },
      { name: 'Persamaan Pipa U', formula: 'h = M(1/L) − N   (M = C/ρgA, N = Bar/ρg)' },
      { name: 'Tekanan Udara Luar', formula: 'Bar = ρ · g · N  (ρ_Hg = 13.600 kg/m³, 1 mbar = 100 Pa)' },
      { name: 'Jumlah Mol & Konversi', formula: 'C = ρ·g·A·M → n = C/(R·T)  |  1 atm = 76 cmHg = 101.300 Pa' }
    ]
  }
];
