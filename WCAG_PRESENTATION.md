# Pemenuhan WCAG pada Website Dafn AR

Dokumen ini dirancang sebagai bahan presentasi. Tulisan “memenuhi” pada bagian berikut berarti **implementasi atau bukti teknis sudah tersedia**, bukan pernyataan sertifikasi WCAG 2.2 AA penuh.

## 1. Ringkasan

Dafn AR dirancang untuk mendukung empat prinsip WCAG:

1. **Perceivable** — informasi dapat dilihat atau dibaca melalui lebih dari satu cara.
2. **Operable** — navigasi dapat digunakan melalui keyboard dan kontrol alternatif.
3. **Understandable** — bahasa, urutan, dan umpan balik dapat dipahami.
4. **Robust** — semantik dan atribut ARIA dapat dipahami teknologi bantu.

Implementasi yang sudah terbukti mencakup bahasa dokumen, tautan lewati konten, navigasi semantik, judul halaman dinamis, indikator fokus, pengaturan kontras dan ukuran teks, progress bar, status pilihan kuis, live region, serta dialog native.

**Batasan penting:** audit internal menemukan bahwa palet default masih memiliki beberapa masalah kontras. Oleh karena itu, website belum dapat dinyatakan konforman WCAG 2.2 AA secara penuh.

---

## 2. Standar yang Sudah Didukung

### 2.1 Bahasa halaman — WCAG 3.1.1 (Level A)

**Kebutuhan:** teknologi bantu harus mengetahui bahasa utama dokumen.

**Implementasi:**

Dokumen utama menggunakan `lang="id"`, sehingga pembaca layar dapat memakai pelafalan bahasa Indonesia.

Bukti:

- [`index.html`](./index.html#L2)
- [`App.jsx`](./src/App.jsx)

**Penjelasan presentasi:** browser dan teknologi bantu akan mengenali bahwa konten utama ditulis dalam bahasa Indonesia.

---

### 2.2 Bahasa bagian Arab — WCAG 3.1.2 (Level AA)

**Kebutuhan:** bagian teks yang ditulis dalam bahasa berbeda harus ditandai.

**Implementasi:**

Teks Arab pada halaman doa ditandai `lang="ar"` dan `dir="rtl"`.

Bukti:

- [`Doa.jsx`](./src/pages/Doa.jsx#L84)

**Penjelasan presentasi:** penanda bahasa membantu pembaca layar menggunakan pelafalan Arab dan arah dari kanan ke kiri.

---

### 2.3 Tautan lewati konten — mendukung WCAG 2.4.1 (Level A)

**Kebutuhan:** pengguna keyboard perlu melewati navigasi berulang dan langsung menuju konten utama.

**Implementasi:**

Tautan “Lewati ke konten utama” tersedia dan muncul saat mendapatkan fokus. Tautan tersebut menuju `main id="main-content"`.

Bukti:

- [`Layout.jsx`](./src/components/Layout.jsx)

**Penjelasan presentasi:** pengguna tidak perlu menelusuri seluruh menu sebelum membaca isi halaman.

---

### 2.4 Judul halaman — WCAG 2.4.2 (Level A)

**Kebutuhan:** setiap halaman harus memiliki judul yang menggambarkan konteksnya.

**Implementasi:**

Judul dokumen diperbarui berdasarkan rute dan judul bab materi, misalnya:

- `Materi Pembelajaran | Dafn AR`
- `Kuis | Dafn AR`
- `Asisten Belajar | Dafn AR`

Bukti:

- [`App.jsx`](./src/App.jsx)
- [`lessonsData.js`](./src/data/lessonsData.js)

**Penjelasan presentasi:** judul membantu pengguna memahami lokasi mereka, terutama saat berpindah halaman.

---

### 2.5 Navigasi keyboard dan indikator fokus — mendukung WCAG 2.4.7 (Level AA)

**Kebutuhan:** elemen interaktif harus dapat dikenali saat mendapatkan fokus.

**Implementasi:**

Navigasi menggunakan tautan React Router; kontrol form menggunakan elemen native atau tombol; dan stylesheet memberi outline biru `3px` pada elemen interaktif yang difokuskan.

Bukti:

- [`Layout.jsx`](./src/components/Layout.jsx)
- [`index.css`](./src/index.css)

**Penjelasan presentasi:** pengguna keyboard dapat melihat posisi fokus yang jelas saat berpindah antar tautan dan kontrol.

---

### 2.6 Pengaturan kontras dan ukuran teks — mendukung WCAG 1.4.4 dan 1.4.12

**Kebutuhan:** pengguna perlu meningkatkan keterbacaan teks dan antarmuka.

**Implementasi:**

Pengaturan menyediakan:

- mode kontras tinggi;
- ukuran teks kecil, sedang, dan besar;
- penyimpanan preferensi di browser;
- dialog pengaturan dengan kontrol native.

Mode kontras tinggi mengubah warna tombol, teks, batas, dan progress bar menjadi pasangan yang lebih gelap.

Bukti:

- [`ContrastSettings.jsx`](./src/components/ContrastSettings.jsx)
- [`index.css`](./src/index.css)

**Penjelasan presentasi:** fitur ini memberi pilihan kepada pengguna dengan gangguan penglihatan untuk meningkatkan kontras dan ukuran konten.

---

### 2.7 Informasi progress — mendukung WCAG 1.3.1 (Level A) dan 4.1.3 (Level AA)

**Kebutuhan:** progress bukan hanya visual; nilainya perlu tersedia bagi teknologi bantu.

**Implementasi:**

Progress kuis dan progress materi menggunakan `role="progressbar"` dengan `aria-valuemin`, `aria-valuemax`, dan `aria-valuenow`.

Bukti:

- [`Kuis.jsx`](./src/pages/Kuis.jsx#L289)
- [`Materi.jsx`](./src/pages/Materi.jsx#L212)
- [`Home.jsx`](./src/pages/Home.jsx#L119)

**Penjelasan presentasi:** pengguna pembaca layar dapat mengetahui persentase kemajuan dan jumlah soal atau bab yang telah dicapai.

---

### 2.8 Status pilihan kuis — mendukung WCAG 4.1.2 (Level A) dan 1.4.1 (Level A)

**Kebutuhan:** status pilihan harus tersedia secara semantik, bukan hanya melalui warna.

**Implementasi:**

Setiap pilihan kuis mempunyai `aria-pressed`. Saat dipilih, selain perubahan visual, teks “Dipilih” ditampilkan.

Bukti:

- [`Kuis.jsx`](./src/pages/Kuis.jsx#L363)

**Penjelasan presentasi:** teknologi bantu dapat mengetahui pilihan mana yang sedang aktif, sehingga status tidak hanya bergantung pada warna biru.

---

### 2.9 Umpan balik kuis — WCAG 4.1.3 (Level AA)

**Kebutuhan:** perubahan status dinamis harus diumumkan kepada pengguna teknologi bantu.

**Implementasi:**

Hasil jawaban dibungkus oleh `role="status"` dan `aria-live="polite"` beserta `aria-atomic="true"`.

Bukti:

- [`Kuis.jsx`](./src/pages/Kuis.jsx#L387)

**Penjelasan presentasi:** setelah pengguna menekan “Periksa Jawaban”, pesan benar atau kurang tepat dan penjelasannya dibacakan secara otomatis.

---

### 2.10 Dialog native — mendukung WCAG 2.1.1 dan 2.4.3

**Kebutuhan:** dialog harus dapat dioperasikan dengan keyboard, mendukung Escape, dan mengelola fokus.

**Implementasi:**

Pengaturan dan konfirmasi keluar menggunakan elemen `<dialog>` native. Dialog mendukung Escape, penutupan, dan fokus awal pada kontrol yang sesuai.

Bukti:

- [`ContrastSettings.jsx`](./src/components/ContrastSettings.jsx#L141)
- [`Kuis.jsx`](./src/pages/Kuis.jsx#L438)

**Penjelasan presentasi:** penggunaan dialog native membantu isolasi fokus dan interaksi modal yang konsisten.

---

### 2.11 Navigasi dan ukuran kontrol — mendukung WCAG 2.5.8 (Level AA)

**Kebutuhan:** area target interaktif perlu cukup besar dan tidak saling membatasi.

**Implementasi:**

Beberapa kontrol utama menggunakan tinggi minimum `44px`, termasuk tombol pengaturan dan navigasi. Tautan dan tombol mobile menggunakan jarak serta padding yang relatif nyaman untuk sentuhan.

Bukti:

- [`Layout.jsx`](./src/components/Layout.jsx)
- [`ContrastSettings.jsx`](./src/components/ContrastSettings.jsx)

**Penjelasan presentasi:** kontrol utama tidak terlalu kecil untuk penggunaan sentuh pada perangkat mobile.

---

## 3. Fitur sebagai Alternatif untuk Pengalaman AR

Pengalaman AR membutuhkan kamera dan target marker, sehingga tidak semua pengguna dapat mengaksesnya dengan setara.

Website menyediakan jalur alternatif:

- materi pembelajaran bertekstur;
- halaman doa;
- kuis;
- asisten belajar;
- pemberitahuan error yang mengarahkan pengguna ke materi non-AR.

Bukti:

- [`AR.jsx`](./src/pages/AR.jsx)
- [`Materi.jsx`](./src/pages/Materi.jsx)

**Kaitan WCAG:** mendukung WCAG 1.1.1 dan 1.3.1 dengan memberikan informasi dalam bentuk teks, selain visual 3D.

---

## 4. Bukti Verifikasi yang Sudah Dilakukan

Validasi internal mencakup:

- `npm run build` berhasil;
- bahasa dokumen diperiksa;
- judul halaman dinamis diperiksa;
- progress bar diperiksa;
- pilihan kuis dan live region diperiksa;
- dialog dan dukungan Escape diperiksa;
- pengujian awal pada lebar layar 320 px tidak menemukan overflow horizontal pada rute yang diuji.

**Catatan:** hasil ini adalah verifikasi spot-check, bukan sertifikasi resmi atau audit menyeluruh oleh organisasi audit independen.

---

## 5. Batas Konformansi yang Harus Dijelaskan

Website belum dapat dinyatakan memenuhi WCAG 2.2 AA sepenuhnya karena:

1. Palet default masih memiliki pasangan warna yang tidak memenuhi kontras minimum.
2. Mode kontras tinggi bersifat opsional dan tidak otomatis mengganti kegagalan palet default.
3. Pengujian pembaca layar pada perangkat nyata belum lengkap.
4. Semua status hover, fokus, disabled, dan warna teks belum diuji secara menyeluruh.
5. Pembesaran, reflow pada semua rute, navigasi keyboard end-to-end, dan kompatibilitas dengan berbagai pembaca layar masih memerlukan pengujian lanjutan.

Karena itu, pernyataan presentasi yang paling aman adalah:

> **“Website sudah menerapkan dan mendukung beberapa standar WCAG, tetapi masih memerlukan penyempurnaan kontras dan pengujian manual sebelum dinyatakan konforman WCAG 2.2 AA.”**

---

## 6. Alur Demo untuk Presentasi

Urutan demonstrasi yang disarankan:

1. Buka beranda dan tunjukkan tautan “Lewati ke konten utama”.
2. Gunakan Tab untuk menampilkan indikator fokus pada tautan dan tombol.
3. Buka menu navigasi dan tunjukkan `aria-current="page"`.
4. Buka pengaturan dan aktifkan kontras tinggi serta ukuran teks besar.
5. Buka halaman doa dan tunjukkan penanda `lang="ar"` serta arah RTL.
6. Buka kuis dan pilih jawaban untuk menunjukkan status “Dipilih”.
7. Periksa jawaban untuk menunjukkan live region dan umpan balik hasil.
8. Buka dialog keluar kuis dan gunakan Escape untuk menutupnya.
9. Ubah lebar browser atau gunakan zoom untuk menunjukkan tampilan responsif.
10. Tutup presentasi dengan batas konformansi yang jujur di atas.
