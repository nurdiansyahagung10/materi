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
    desc: 'Pengukuran, ketidakpastian, angka penting, grafik KLT, MKT (manual & kalkulator), sumber kesalahan, dan kesimpulan.'
  },
  {
    id: 'gjb',
    code: 'A',
    title: 'Gerak Jatuh Bebas',
    shortTitle: 'Gerak Jatuh Bebas',
    color: '#0ea5e9',
    icon: '⬇️',
    desc: 'Menentukan percepatan gravitasi bumi (g) dari hubungan h vs t² dan v² vs h menggunakan pembatas cahaya.'
  },
  {
    id: 'joule',
    code: 'B',
    title: 'Hukum Joule',
    shortTitle: 'Hukum Joule',
    color: '#f97316',
    icon: '🔥',
    desc: 'Konversi energi listrik menjadi kalor (W = VIt, Q = mcΔT), koreksi pendinginan Newton, dan joulemeter.'
  },
  {
    id: 'resistor',
    code: 'C',
    title: 'Rangkaian Resistor',
    shortTitle: 'Rangkaian Resistor',
    color: '#10b981',
    icon: '⚡',
    desc: 'Hukum Ohm, Hukum Kirchhoff I & II, rangkaian seri, paralel, dan kombinasi serta pemasangan alat ukur.'
  },
  {
    id: 'gay-lussac',
    code: 'D',
    title: 'Hukum Gay-Lussac',
    shortTitle: 'Hukum Gay-Lussac',
    color: '#ef4444',
    icon: '🌡️',
    desc: 'Hubungan tekanan dan suhu pada volume tetap (P/T = C), jumlah mol udara, dan ekstrapolasi suhu nol mutlak.'
  },
  {
    id: 'faktor-daya',
    code: 'E',
    title: 'Faktor Daya AC',
    shortTitle: 'Faktor Daya AC',
    color: '#8b5cf6',
    icon: '〰️',
    desc: 'Daya aktual & semu (P = Veff·Ieff·cos φ), impedansi RLC, sudut fase, kondisi resonansi, dan dampak ekonomis.'
  },
  {
    id: 'boyle',
    code: 'F',
    title: 'Hukum Boyle',
    shortTitle: 'Hukum Boyle',
    color: '#14b8a6',
    icon: '🧪',
    desc: 'Gas ideal isotermal (PV = nRT = C) dalam pipa U raksa, penentuan tekanan udara luar (Bar), dan jumlah mol gas.'
  }
];

const FLASHCARDS = [
  // ==================== PENGANTAR & ANALISIS DATA ====================
  {
    id: 'ank-1',
    module: 'pengantar',
    tag: 'Pengukuran',
    front: 'Bagaimana cara menuliskan pelaporan hasil pengukuran tunggal dan menentukan ketidakpastian mutlaknya?',
    back: `Ditulis dalam bentuk <strong>x = x₀ ± Δx</strong>, dengan:<br>
    • <strong>x₀</strong> = nilai pendekatan (hasil pembacaan alat ukur)<br>
    • <strong>Δx</strong> = ketidakpastian mutlak = <strong>½ × skala terkecil alat ukur</strong><br>
    • Ketidakpastian relatif = <strong>(Δx / x) × 100%</strong><br>
    Makin kecil Δx makin <em>tepat</em> (presisi), makin kecil ketidakpastian relatif makin <em>teliti</em> (akurat).`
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
    front: 'Sebutkan 4 aturan utama menentukan Angka Penting (AP)!',
    back: `1. Semua angka bukan nol adalah AP (<code>123,4</code> → 4 AP).<br>
    2. Nol di antara angka bukan nol adalah AP (<code>3,08</code> → 3 AP).<br>
    3. Nol di belakang koma desimal setelah angka bukan nol adalah AP (<code>4,30</code> → 3 AP; <code>0,2200</code> → 4 AP).<br>
    4. Nol di sebelah kiri angka bukan nol <strong>bukan</strong> AP (<code>0,008</code> → 1 AP).`
  },
  {
    id: 'ank-4',
    module: 'pengantar',
    tag: 'Angka Penting',
    front: 'Bagaimana aturan operasi hitung Angka Penting untuk perkalian/pembagian vs penjumlahan/pengurangan?',
    back: `• <strong>Perkalian & Pembagian</strong>: hasil memiliki jumlah AP sama dengan bilangan yang punya <strong>AP paling sedikit</strong>.<br>
    Contoh: <code>50,1 (3 AP) × 3,0 (2 AP) = 150,3 → 1,5 × 10²</code> (2 AP).<br>
    • <strong>Penjumlahan & Pengurangan</strong>: hasil hanya boleh memiliki <strong>satu angka taksiran</strong> (mengikuti angka desimal paling sedikit).<br>
    Contoh: <code>21,5 + 2,13 = 23,63 → 23,6</code>.`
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
    tag: 'MKT',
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
    Contoh: data t maks 13 s → bulatkan ke 15 s → <code>NSS-t = 15 s / 180 mm = 0,0833 s/mm</code>.`
  },
  {
    id: 'ank-8',
    module: 'pengantar',
    tag: 'Laporan',
    front: 'Bagaimana aturan penulisan Sumber Kesalahan dan Kesimpulan yang baik dalam laporan praktikum?',
    back: `• <strong>Sumber Kesalahan</strong>: pilih 1–3 faktor paling dominan yang berkaitan langsung dengan besaran ukur, jelaskan <em>penyebab & pengaruhnya</em> secara objektif/teknis (jangan menyalahkan praktikan).<br>
    • <strong>Kesimpulan</strong>: jawab tujuan praktikum, cantumkan hasil kuantitatif + satuan, bandingkan dengan teori/nilai acuan, sebutkan singkat 1–2 penyebab selisih, tulis padat (3–5 kalimat) tanpa mengulang teori.`
  },

  // ==================== MODUL A: GERAK JATUH BEBAS ====================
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
    Setiap ketinggian (0,10 m s.d. 0,40 m) diulang 3 kali lalu diambil rata-ratanya untuk bola besar dan bola kecil.`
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

  // ==================== MODUL B: HUKUM JOULE ====================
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
    back: `• <strong>Air</strong>: ≈ 4.186 J/(kg·K) atau 4.200 J/(kg·K)<br>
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

  // ==================== MODUL C: RANGKAIAN RESISTOR ====================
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

  // ==================== MODUL D: HUKUM GAY-LUSSAC ====================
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

  // ==================== MODUL E: FAKTOR DAYA AC ====================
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

  // ==================== MODUL F: HUKUM BOYLE ====================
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
    • <strong>h positif (+):</strong> pipa kanan <strong>ditarik ke atas</strong> sehingga permukaan raksa kanan lebih tinggi dari kiri (udara terkompresi, P<sub>gas</sub> = Bar + ρgh).<br>
    • <strong>h negatif (−):</strong> pipa kanan <strong>diturunkan ke bawah</strong> sehingga permukaan raksa kanan lebih rendah dari kiri (udara mengembang, P<sub>gas</sub> = Bar − ρg|h|).`
  },
  {
    id: 'boyle-4',
    module: 'boyle',
    tag: 'Konversi & Satuan',
    front: 'Jika h dan L diukur dalam cm, apa satuan M dan N pada persamaan h = M(1/L) − N? Sebutkan juga konversi satuan tekanan!',
    back: `• Satuan <strong>M</strong> = <strong>cm²</strong> (karena M × 1/cm = cm).<br>
    • Satuan <strong>N</strong> = <strong>cm</strong> (sama dengan satuan h).<br><br>
    <strong>Konversi Tekanan:</strong><br>
    <code>1 atm = 1,013 bar = 76 cmHg = 101.300 Pa</code><br>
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
  }
];

const EXAMPLES = [
  // ==================== PENGANTAR & ANALISIS DATA ====================
  {
    id: 'ex-ank-1',
    module: 'pengantar',
    difficulty: 'Dasar',
    source: 'Slide ANK 1AB (Latihan Angka Penting)',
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
    source: 'Slide ANK 1AB (Latihan MKT Manual)',
    title: 'Menentukan Persamaan Garis Regresi dengan MKT Manual',
    question: `Dari praktikum fisika diperoleh 8 pasangan data (x, y) dengan hasil penjumlahan tabel:<br>
    <code>n = 8</code>, <code>Σx = 56</code>, <code>Σy = 296</code>, <code>Σx² = 428</code>, <code>Σxy = 2257</code>.<br>
    Tentukan persamaan garis regresi linear <code>Y = a + bX</code>!`,
    hint: 'Gunakan rumus b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²], lalu a = ȳ − b·x̄.',
    solution: `<strong>Langkah 1 — Hitung gradien (b):</strong><br>
    <code>b = [ 8(2257) − (56)(296) ] / [ 8(428) − (56)² ]</code><br>
    <code>b = [ 18056 − 16576 ] / [ 3424 − 3136 ]</code><br>
    <code>b = 1480 / 288 = 5,1389 ≈ 5,14</code><br><br>
    <strong>Langkah 2 — Hitung intersep (a):</strong><br>
    • <code>x̄ = 56 / 8 = 7</code><br>
    • <code>ȳ = 296 / 8 = 37</code><br>
    • <code>a = ȳ − b·x̄ = 37 − (5,1389)(7) = 37 − 35,972 = 1,028 ≈ 1,03</code><br><br>
    <strong>Kesimpulan:</strong> Persamaan garis regresinya adalah <strong>Y = 1,03 + 5,14 X</strong>.`
  },

  // ==================== MODUL A: GERAK JATUH BEBAS ====================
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
    source: 'Pengolahan Data Modul A',
    title: 'Menghitung Nilai g dari Gradien Grafik Percobaan',
    question: `Pada percobaan GJB dengan bola logam (diameter d = 20,0 mm):<br>
    a) Pada ketinggian h = 0,20 m, waktu penggelapan sensor Δt = 0,0101 s. Hitung kelajuan bola v dan v²!<br>
    b) Jika regresi linear grafik h terhadap t² menghasilkan gradien B₁ = 4,88 m/s², dan grafik v² terhadap h menghasilkan gradien B₂ = 19,50 m/s², hitung nilai g dari masing-masing metode!`,
    hint: 'v = d/Δt; pada grafik h vs t² berlaku g = 2B₁; pada grafik v² vs h berlaku g = B₂/2.',
    solution: `<strong>a) Kelajuan bola:</strong><br>
    • <code>d = 20,0 mm = 0,0200 m</code><br>
    • <code>v = d / Δt = 0,0200 / 0,0101 = 1,98 m/s</code><br>
    • <code>v² = (1,98)² = 3,92 m²/s²</code><br><br>
    <strong>b) Nilai g dari gradien:</strong><br>
    • Grafik <code>h</code> vs <code>t²</code> (<code>h = ½gt²</code>): <code>g = 2 × B₁ = 2 × 4,88 = <strong>9,76 m/s²</strong></code><br>
    • Grafik <code>v²</code> vs <code>h</code> (<code>v² = 2gh</code>): <code>g = B₂ / 2 = 19,50 / 2 = <strong>9,75 m/s²</strong></code><br>
    Keduanya sangat mendekati nilai acuan <code>g = 9,8 m/s²</code>.`
  },

  // ==================== MODUL B: HUKUM JOULE ====================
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

  // ==================== MODUL C: RANGKAIAN RESISTOR ====================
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

  // ==================== MODUL D: HUKUM GAY-LUSSAC ====================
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

  // ==================== MODUL E: FAKTOR DAYA AC ====================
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

  // ==================== MODUL F: HUKUM BOYLE ====================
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
  }
];

const QUIZ_QUESTIONS = [
  // Pengantar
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

  // Modul A: GJB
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

  // Modul B: Hukum Joule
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

  // Modul C: Rangkaian Resistor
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

  // Modul D: Hukum Gay-Lussac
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

  // Modul E: Faktor Daya AC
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

  // Modul F: Hukum Boyle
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
  }
];

const FORMULA_SHEET = [
  {
    module: 'pengantar',
    items: [
      { name: 'Ketidakpastian Tunggal', formula: 'x = x₀ ± Δx,  Δx = ½ × skala terkecil' },
      { name: 'Ketidakpastian Relatif', formula: 'KR = (Δx / x) × 100%' },
      { name: 'MKT Gradien (b)', formula: 'b = [nΣxy − (Σx)(Σy)] / [nΣx² − (Σx)²]' },
      { name: 'MKT Intersep (a)', formula: 'a = ȳ − b·x̄' }
    ]
  },
  {
    module: 'gjb',
    items: [
      { name: 'Ketinggian GJB', formula: 'h = ½ g t²  →  g = 2 × gradien(h vs t²)' },
      { name: 'Kecepatan GJB', formula: 'v² = 2 g h  →  g = ½ × gradien(v² vs h)' },
      { name: 'Kelajuan Sensor LB', formula: 'v = d / Δt' }
    ]
  },
  {
    module: 'joule',
    items: [
      { name: 'Energi Listrik', formula: 'W = V · I · t = I² · R · t' },
      { name: 'Kalor', formula: 'Q = m · c · ΔT' },
      { name: 'Koreksi Newton', formula: '(T₁−T₂)/Δt₂ = k(Tc−Tr),  ΔT₁/Δt₁ = k[(T₀+T₁)/2 − Tr]' },
      { name: 'Suhu Maksimum', formula: 'Tmax = T₁ + ΔT₁,  ΔT = Tmax − T₀' }
    ]
  },
  {
    module: 'resistor',
    items: [
      { name: 'Hukum Ohm', formula: 'R = V / I' },
      { name: 'Hukum Kirchhoff', formula: 'Σ I_masuk = Σ I_keluar  |  Σ ε + Σ I·R = 0' },
      { name: 'Seri & Paralel', formula: 'Rs = R₁ + R₂  |  1/Rp = 1/R₁ + 1/R₂' }
    ]
  },
  {
    module: 'gay-lussac',
    items: [
      { name: 'Hukum Gay-Lussac', formula: 'P / T = C = nR / V' },
      { name: 'Jumlah Mol (Regresi)', formula: 'n_coba = (B · V₀) / R' },
      { name: 'Suhu Nol Mutlak', formula: 'T_M = −A / B  (teori: −273,15 °C)' },
      { name: 'Kesalahan Relatif', formula: 'KSR = |(nilai_coba − nilai_teori) / nilai_teori| × 100%' }
    ]
  },
  {
    module: 'faktor-daya',
    items: [
      { name: 'Daya Aktual AC', formula: 'P = Veff · Ieff · cos φ' },
      { name: 'Reaktansi', formula: 'XL = 2πfL  |  XC = 1 / (2πfC)' },
      { name: 'Impedansi & Fase', formula: 'Z = √[R² + (XL − XC)²]  |  tan φ = (XL − XC)/R' },
      { name: 'Faktor Daya', formula: 'cos φ = P / (Veff·Ieff) = R / Z' }
    ]
  },
  {
    module: 'boyle',
    items: [
      { name: 'Hukum Boyle', formula: 'P · V = n · R · T = C' },
      { name: 'Persamaan Pipa U', formula: 'h = M(1/L) − N' },
      { name: 'Tekanan Udara Luar', formula: 'Bar = ρ · g · N  (ρ_Hg = 13.600 kg/m³)' },
      { name: 'Jumlah Mol Gas', formula: 'C = ρ · g · A · M  →  n = C / (R · T)' }
    ]
  }
];
