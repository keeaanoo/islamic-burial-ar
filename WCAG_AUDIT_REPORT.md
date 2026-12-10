# Laporan Audit Aksesibilitas WCAG

**Website:** Islamic Burial AR  
**Tanggal audit:** 10 Desember 2026  
**Acuan:** WCAG 2.2 level AA  
**Status:** Belum dapat dinyatakan memenuhi WCAG 2.2 AA. Pemeriksaan menemukan beberapa kegagalan yang terkonfirmasi dan beberapa area yang memerlukan pengujian manual lanjutan.

## Ringkasan

Audit dilakukan melalui peninjauan kode halaman dan komponen, pemeriksaan browser lokal, serta pengukuran kontras beberapa pasangan warna. Pemeriksaan browser mencakup halaman landing, beranda, doa, dan alur kuis. Semua rute utama ditinjau melalui sumber: landing, beranda, materi, AR, panduan AR, doa, kuis, asisten, dan referensi.

Temuan berdampak tertinggi adalah bahasa dokumen yang tidak sesuai, kontras teks yang rendah pada tombol dan label, serta status kuis yang tidak tersedia secara semantik bagi teknologi bantu. Dialog konfirmasi keluar kuis juga tidak memindahkan fokus ke dialog. Ini bukan sertifikasi atau evaluasi menyeluruh: pengujian dengan pembaca layar, pembesaran/reflow, dan perangkat nyata belum dilakukan.

## Temuan

### 1. Bahasa dokumen salah, dan bahasa teks Arab tidak ditandai

**Prioritas: Tinggi — WCAG 3.1.1 Language of Page (A), 3.1.2 Language of Parts (AA)**

Dokumen menetapkan `lang="en"` meskipun sebagian besar konten berbahasa Indonesia. Teks Arab di halaman doa memakai `dir="rtl"` tetapi tidak memiliki atribut `lang`. Teknologi bantu dapat memakai pelafalan dan aturan bahasa yang keliru.

- Bukti: [`index.html`](./index.html#L2), [`Doa.jsx`](./src/pages/Doa.jsx#L84)
- Rekomendasi: ubah bahasa utama dokumen ke `id`, lalu tandai bagian bahasa Arab dengan `lang="ar"` sambil mempertahankan arah `rtl`.

### 2. Kontras teks dan komponen antarmuka tidak memenuhi ambang AA

**Prioritas: Tinggi — WCAG 1.4.3 Contrast (Minimum) (AA), 1.4.11 Non-text Contrast (AA)**

Pengukuran warna dari stylesheet menunjukkan pasangan yang gagal:

| Warna depan | Latar | Rasio | Ambang |
|---|---|---:|---:|
| Putih `#FFFFFF` pada tombol utama `#58CC02` | Hijau | 2.09:1 | 4.5:1 untuk teks biasa; 3:1 untuk teks besar |
| Biru `#1CB0F6` pada putih | Putih | 2.44:1 | 4.5:1 untuk teks biasa |
| Hijau `#46A302` pada putih | Putih | 3.23:1 | 4.5:1 untuk teks biasa |
| Abu-abu `#777777` pada putih | Putih | 4.48:1 | 4.5:1 untuk teks biasa |

Tombol utama memakai teks putih di atas `#58CC02` secara luas; misalnya pada CTA di landing dan kuis. Garis batas `#E5E5E5` pada latar putih juga memiliki kontras kurang dari 3:1, sehingga batas beberapa kontrol berpotensi sulit dikenali.

- Bukti: [`index.css`](./src/index.css#L66), [`index.css`](./src/index.css#L159), [`LandingPage.jsx`](./src/pages/LandingPage.jsx#L67), [`Kuis.jsx`](./src/pages/Kuis.jsx#L384)
- Rekomendasi: gelapkan warna tombol utama atau ubah kombinasi teks/latar; periksa semua teks berwarna pada latar putih dan latar berwarna; tingkatkan kontras batas kontrol yang diperlukan untuk mengenali komponen.

### 3. Pilihan jawaban kuis tidak mengungkapkan status terpilih

**Prioritas: Tinggi — WCAG 4.1.2 Name, Role, Value (A); periksa juga 1.4.1 Use of Color (A)**

Pilihan kuis dibuat sebagai tombol biasa. Saat dipilih, kelas tampilannya berubah, tetapi tidak ada `aria-pressed`, status radio, atau indikator teks yang dapat dibaca untuk mengidentifikasi pilihan terpilih. Dalam pemeriksaan browser, tombol tetap muncul sebagai tombol tanpa status terpilih.

- Bukti: [`Kuis.jsx`](./src/pages/Kuis.jsx#L329), [`Kuis.jsx`](./src/pages/Kuis.jsx#L335)
- Rekomendasi: gunakan pola radio/radiogroup untuk pilihan tunggal, atau tambahkan semantik status yang tepat jika tetap memakai tombol; pastikan status terpilih tidak hanya dibedakan melalui warna.

### 4. Umpan balik kuis dinamis tidak diumumkan sebagai status

**Prioritas: Tinggi — WCAG 4.1.3 Status Messages (AA)**

Setelah pengguna memeriksa jawaban, pesan “Jawaban Benar!” atau “Kurang Tepat” dan penjelasan ditambahkan ke halaman. Pesan tersebut tidak menggunakan `role="status"`, `role="alert"`, atau `aria-live`. Pemeriksaan browser menemukan nol live region pada keadaan ini, sehingga pembaca layar mungkin tidak menyadari bahwa hasil baru muncul.

- Bukti: [`Kuis.jsx`](./src/pages/Kuis.jsx#L363)
- Rekomendasi: umumkan hasil dan penjelasan melalui live region yang sesuai tanpa memindahkan fokus secara mendadak.

### 5. Dialog keluar kuis tidak memindahkan fokus ke dalam dialog

**Prioritas: Menengah–tinggi — WCAG 2.4.3 Focus Order (A)**

Dialog memiliki `role="dialog"` dan `aria-modal="true"`, tetapi pemeriksaan browser menunjukkan fokus tetap pada tombol “Keluar Kuis” di belakang dialog setelah dialog terbuka. Belum terlihat pengelolaan fokus awal, pembatasan fokus ke dialog, dukungan tombol Escape, atau pemulihan fokus setelah dialog ditutup.

- Bukti: [`Kuis.jsx`](./src/pages/Kuis.jsx#L261), [`Kuis.jsx`](./src/pages/Kuis.jsx#L403)
- Rekomendasi: saat dialog dibuka, pindahkan fokus ke kontrol yang sesuai; jaga navigasi Tab tetap di dalam dialog; dukung Escape bila sesuai; dan kembalikan fokus ke pemicu ketika dialog ditutup.

## Catatan tambahan

- Judul dokumen saat pemeriksaan browser tetap “Islamic Burial AR” di halaman doa dan beranda. Pertimbangkan memperbarui `document.title` pada perubahan rute agar konteks halaman lebih jelas. Sumber judul awal: [`index.html`](./index.html#L14).
- Navigasi dropdown memakai `role="menu"` dan `role="menuitem"`. Uji perilaku panah keyboard dan fokus sesuai pola menu ARIA; jika perilakunya hanya navigasi situs biasa, elemen navigasi semantik dengan tautan standar mungkin lebih tepat. Bukti: [`Layout.jsx`](./src/components/Layout.jsx#L78).
- Pengalaman AR menggunakan kamera dan model 3D. Deskripsi teks dan materi non-AR tersedia, yang membantu sebagai alternatif, tetapi kesetaraan informasi serta alurnya perlu diverifikasi langsung dengan pengguna pembaca layar dan pengguna yang tidak dapat mengakses kamera. Bukti awal: [`AR.jsx`](./src/pages/AR.jsx#L270).
- Ikon/ilustrasi, target sentuh, zoom/reflow, urutan fokus lengkap, kontras pada semua status/hover, serta perilaku dengan NVDA/VoiceOver belum diuji secara sistematis.

## Rencana perbaikan yang disarankan

1. Perbaiki bahasa dokumen dan tandai teks Arab.
2. Perbaiki palet kontras—utamakan tombol utama, teks biru/hijau, dan batas kontrol.
3. Berikan semantik yang tepat pada pilihan kuis dan pengumuman hasil.
4. Lengkapi pengelolaan fokus dialog.
5. Ulangi audit otomatis dan manual pada semua rute, ukuran layar, serta pembaca layar setelah perbaikan.

**Batasan metode:** `axe-core` tidak tersedia di dependensi proyek dan tidak dipasang untuk audit ini. Pemeriksaan browser dilakukan secara spot-check; hasil ini tidak menggantikan audit manual menyeluruh atau uji konformansi resmi.
