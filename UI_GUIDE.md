# UI Guide: Duolingo-Inspired Interface

> Tujuan: mengubah antarmuka aplikasi menjadi lebih playful, ramah,
> jelas, dan memotivasi, dengan mengambil inspirasi dari pola desain
> aplikasi belajar seperti Duolingo.\
> **Jangan menyalin Duolingo secara persis.** Jangan menggunakan logo,
> maskot, ilustrasi, ikon proprietary, teks, atau aset merek Duolingo.
> Buat identitas visual orisinal yang sesuai dengan produk.

## 1. Design direction

Buat UI yang terasa: - **Playful:** bentuk membulat, warna cerah,
ilustrasi sederhana, dan micro-interaction yang menyenangkan. -
**Encouraging:** pengguna merasa progresnya terlihat dan setiap langkah
kecil dihargai. - **Approachable:** bahasa sederhana, instruksi singkat,
dan tidak terasa seperti dashboard korporat. - **Focused:** satu aksi
utama terlihat jelas pada setiap layar. - **Consistent:** komponen,
warna, jarak, radius, dan state harus konsisten di seluruh aplikasi.

Jangan mengubah karakter atau tujuan produk. Terapkan bahasa visual ini
pada struktur dan konten yang sudah ada.

## 2. Visual system

Gunakan token berikut sebagai titik awal. Sesuaikan dengan warna brand
produk jika sudah tersedia.

### Color palette

  Token           Nilai       Penggunaan
  --------------- ----------- ------------------------------------------
  Primary         `#58CC02`   Tombol utama, progres, aksi positif
  Primary Dark    `#46A302`   Border bawah tombol utama, hover/pressed
  Text            `#3C3C3C`   Teks utama
  Muted Text      `#777777`   Deskripsi dan metadata
  Background      `#FFFFFF`   Latar utama
  Surface         `#F7F7F7`   Panel dan kartu sekunder
  Border          `#E5E5E5`   Garis pembatas
  Success         `#58A700`   Jawaban benar dan status berhasil
  Error           `#EA2B2B`   Jawaban salah dan error
  Warning         `#FFB020`   Peringatan dan item yang perlu perhatian
  Accent Blue     `#1CB0F6`   Informasi atau elemen pendukung
  Accent Purple   `#CE82FF`   Kategori atau aksen dekoratif

Jangan memakai semua warna aksen sekaligus. Primary harus tetap menjadi
warna aksi utama. Pastikan teks tetap memiliki kontras yang memadai.

### Typography

-   Gunakan font sans-serif yang bersih dan ramah, misalnya `Nunito`,
    `Inter`, atau font sans-serif yang sudah tersedia di proyek.
-   Gunakan heading tebal dengan hierarki yang jelas.
-   Body text harus mudah dibaca, idealnya 14--16 px atau lebih.
-   Hindari terlalu banyak variasi ukuran dan weight.
-   Gunakan kalimat pendek, label yang jelas, dan bahasa yang sesuai
    dengan karakter produk.

### Shape, border, and elevation

-   Card radius: sekitar `16–24px`.
-   Button radius: `12–16px` atau pill-shaped untuk aksi tertentu.
-   Input radius: `12–16px`.
-   Gunakan border yang terlihat, bukan shadow besar pada setiap elemen.
-   Untuk tombol utama, gunakan efek kedalaman sederhana: warna dasar +
    border bawah yang lebih gelap.
-   Shadow hanya untuk elemen yang perlu terangkat dari halaman, seperti
    popover atau modal.

## 3. Layout principles

-   Pertahankan informasi dan fungsi utama yang sudah ada.
-   Buat satu primary action yang paling menonjol pada setiap bagian.
-   Kelompokkan konten ke dalam card atau section yang mudah dipindai.
-   Berikan whitespace yang cukup; jangan memenuhi layar dengan
    dekorasi.
-   Gunakan lebar konten yang nyaman dibaca dan konsisten.
-   Pada desktop, hindari konten yang terlalu melebar.
-   Pada mobile, susun konten secara vertikal dan pastikan tombol utama
    mudah dijangkau.
-   Navigation harus sederhana dan menunjukkan halaman aktif dengan
    jelas.

## 4. Components

### Buttons

**Primary button** - Warna hijau atau warna brand utama. - Teks singkat
dan berorientasi aksi, misalnya "Mulai", "Lanjutkan", atau "Simpan". -
Font tebal dan kontras tinggi. - Tinggi target sekitar 48--56 px. -
Tambahkan pressed state yang terasa responsif. - Jangan membuat semua
tombol memiliki penekanan visual yang sama.

**Secondary button** - Gunakan surface netral dengan border. - Tetap
jelas bahwa elemen tersebut dapat diklik.

**Disabled button** - Tampilkan state disabled yang jelas. - Jangan
hanya mengandalkan perubahan warna; gunakan atribut `disabled` dan
perilaku yang sesuai.

### Cards

-   Gunakan card untuk mengelompokkan informasi yang saling berkaitan.
-   Radius membulat, border tipis, dan padding konsisten.
-   Berikan judul yang jelas, deskripsi singkat, dan aksi bila
    diperlukan.
-   Hindari nested cards yang berlebihan.

### Progress indicators

-   Tampilkan progres secara visual bila memang relevan dengan tujuan
    aplikasi.
-   Gunakan progress bar yang tebal, rounded, dan memiliki label atau
    nilai yang jelas.
-   Jangan menampilkan streak, XP, hearts, badges, atau gamification
    metrics jika produk tidak memiliki konsep tersebut.
-   Jangan membuat angka progres palsu atau statis jika data sebenarnya
    tersedia.

### Navigation

-   Gunakan ikon yang mudah dikenali dan label teks bila diperlukan.
-   Tunjukkan active state dengan warna, background, atau indikator yang
    konsisten.
-   Pastikan navigasi tetap usable dengan keyboard dan screen reader.

### Feedback and empty states

-   Berikan feedback yang jelas setelah aksi pengguna.
-   Success: positif dan singkat.
-   Error: jelaskan masalah dan cara memperbaikinya.
-   Empty state: jelaskan apa yang belum tersedia dan berikan langkah
    berikutnya.
-   Jangan mengandalkan warna saja untuk membedakan status.

## 5. Interaction and motion

-   Gunakan transisi singkat dan halus, umumnya sekitar 150--250 ms.
-   Button dapat sedikit berubah posisi atau warna saat ditekan.
-   Berikan hover state pada elemen interaktif di desktop.
-   Gunakan animasi hanya untuk memperjelas feedback atau progres.
-   Hindari animasi berlebihan yang mengganggu fokus.
-   Hormati `prefers-reduced-motion`.
-   Semua interaksi harus benar-benar berfungsi, bukan sekadar visual.

## 6. Responsive behavior

Pastikan tampilan bekerja pada: - Mobile kecil: sekitar 320--375 px. -
Mobile umum: sekitar 390--430 px. - Tablet. - Desktop.

Checklist: - Tidak ada horizontal overflow. - Teks tidak terpotong. -
Tombol dan input tidak terlalu kecil. - Card menyesuaikan lebar layar. -
Navigation tidak bertumpuk atau menutupi konten. - Layout tetap memiliki
hierarki yang jelas di semua ukuran.

## 7. Accessibility

-   Gunakan semantic HTML yang tepat.
-   Semua tombol dan input harus memiliki accessible name.
-   Pastikan navigasi keyboard berfungsi.
-   Tampilkan focus state yang jelas.
-   Jaga kontras teks dan background.
-   Jangan menggunakan warna sebagai satu-satunya penanda status.
-   Gunakan alt text yang relevan untuk gambar informatif.
-   Pastikan target sentuh cukup besar, idealnya sekitar 44 × 44 px atau
    lebih.
-   Hormati preferensi reduced motion.

## 8. Implementation constraints for the AI agent

1.  **Inspect before editing.** Periksa struktur proyek, framework,
    routing, styling system, komponen yang sudah ada, dan halaman yang
    menjadi target.
2.  Ikuti stack dan konvensi proyek yang sudah ada. Jangan mengganti
    framework atau menambahkan dependency tanpa alasan kuat.
3.  Jangan menghapus fitur, alur, validasi, data, atau business logic
    yang sudah berjalan.
4.  Jangan mengubah API contract, database schema, authentication, atau
    routing kecuali memang diperlukan dan diminta.
5.  Reuse komponen yang sudah ada bila memungkinkan. Buat komponen baru
    hanya jika membantu konsistensi atau maintainability.
6.  Gunakan design tokens atau CSS variables agar warna, radius,
    spacing, dan typography mudah dirawat.
7.  Jangan hardcode data dinamis yang seharusnya berasal dari state,
    props, API, atau database.
8.  Jangan menambahkan tombol atau kontrol palsu. Setiap elemen
    interaktif harus memiliki fungsi yang sesuai.
9.  Jangan menambahkan aset Duolingo atau meniru maskot/brand
    identity-nya. Buat visual orisinal.
10. Setelah implementasi, jalankan pemeriksaan yang tersedia: build,
    lint, type-check, atau test. Perbaiki error yang muncul akibat
    perubahan.
11. Laporkan file yang diubah, komponen yang dibuat, keputusan desain
    penting, dan pemeriksaan yang berhasil/gagal.

## 9. Prompt for the AI coding agent

Salin prompt ini dan gunakan bersama file `UI_GUIDE.md`.

------------------------------------------------------------------------

You are a senior UI/UX designer and frontend engineer. Your task is to
redesign the existing application's interface using the attached
`UI_GUIDE.md` as the visual and implementation guideline.

### Main objective

Transform the current UI into a playful, friendly, polished, and
motivating experience inspired by the general design principles of
Duolingo: rounded components, bold and cheerful colors, clear visual
hierarchy, friendly typography, visible progress, and satisfying
interaction feedback.

This is **inspiration, not a clone**. Do not copy Duolingo's logo,
mascot, proprietary illustrations, exact screen layouts, brand assets,
or distinctive branded elements. Preserve the product's own identity.

### Before making changes

1.  Inspect the project structure and identify its framework, styling
    approach, routing, reusable components, and current page flow.
2.  Identify the exact pages and components that need visual changes.
3.  Understand the existing features and user journeys before editing.
4.  Reuse the current stack and dependencies. Do not rewrite the
    application or introduce a new UI framework.
5.  If the target screen or scope is unclear, ask one concise
    clarification before making broad changes.

### Design requirements

-   Follow the tokens and principles in `UI_GUIDE.md`.
-   Use rounded cards, friendly typography, clear spacing, and a
    cheerful but controlled color palette.
-   Make the primary action obvious on each screen.
-   Use consistent button, input, card, navigation, and feedback states.
-   Make progress and status easy to understand where relevant to the
    product.
-   Add subtle interaction feedback, not distracting animation.
-   Make the design responsive for mobile, tablet, and desktop.
-   Preserve readable contrast and keyboard accessibility.
-   Keep the interface visually cohesive across all affected pages.

### Functional requirements

-   Preserve all existing features, business logic, data flow, API
    calls, validation, authentication, and routing.
-   Do not replace real data with mock data.
-   Do not remove functionality to make the UI simpler.
-   Do not create decorative controls that look interactive but do
    nothing.
-   Ensure loading, empty, success, error, disabled, hover, and focus
    states are handled where applicable.
-   Keep components maintainable and avoid unnecessary duplication.

### Implementation workflow

1.  Inspect and summarize the current UI architecture briefly.
2.  Identify the files that need modification.
3.  Implement the redesign in the existing codebase.
4.  Check responsive behavior and interaction states.
5.  Run the project's available build, lint, type-check, and test
    commands.
6.  Fix issues introduced by the redesign.

### Definition of done

The task is complete only when: - The redesigned UI follows
`UI_GUIDE.md`. - Existing functionality remains intact. - The layout
works on mobile and desktop. - Interactive elements work correctly. - No
obvious overflow, broken layout, or unreadable text remains. - Available
project checks have been run and their results are reported.

At the end, provide: - A concise summary of the redesign. - A list of
modified and created files. - Any assumptions or limitations. - The
build/test/lint results. - Any remaining work that requires my decision.

Do not stop after giving design suggestions. Implement the changes in
the codebase.
