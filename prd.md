# Product Requirements Document (PRD) — Islamic Burial AR

> **Status:** Draft (Initial Template)  
> **Repository:** `react-ar` (`islamic-burial-ar`)  
> **Tech Stack:** React 19, Vite, Tailwind CSS v4, shadcn/ui (Radix UI), React Router, A-Frame (`aframe-extras`), GitHub Pages

---

## 1. Ringkasan Proyek (Project Overview)
<!-- Tambahkan deskripsi lengkap mengenai tujuan proyek, latar belakang (Tugas Akhir / Grafkom), dan masalah yang ingin diselesaikan. -->

Aplikasi web Augmented Reality (AR) interaktif berbasis browser untuk edukasi tata cara pengurusan jenazah dalam Islam (*Islamic Burial AR*). Aplikasi ini memungkinkan pengguna memvisualisasikan objek dan tahapan pengurusan jenazah secara 3D/AR langsung melalui perangkat tanpa perlu menginstal aplikasi tambahan.

---

## 2. Tujuan & Target Pengguna (Goals & Target Users)
- **Tujuan Utama:**
  - Menyediakan media pembelajaran interaktif berbasis WebAR untuk tata cara pennguburan jenazah.
  - Mempermudah pemahaman visual melalui model 3D dan simulasi tahapan.
- **Target Pengguna:**
  - Pelajar, mahasiswa, dan masyarakat umum yang ingin mempelajari tata cara penguburan jenazah.
  - Pengajar/ustadz sebagai alat bantu visualisasi materi, dan muslim pada umumnya.

---

## 3. Fitur Utama (Feature Scope)

### 3.1 Landing Page (`LandingPage`)
- Menampilkan pengenalan singkat aplikasi **Islamic Burial AR**.
- Tombol CTA utama untuk masuk ke halaman utama (`Home`).

### 3.2 Halaman Utama (`Home`)
- Navigasi utama menuju fitur-fitur aplikasi:
  - **Mulai AR / Panduan AR**
  - **Doa & Niat Penguburan Jenazah**
- Ringkasan materi tata cara penguburan jenazah.

### 3.3 Panduan AR (`ARGuide`)
- Instruksi penggunaan kamera AR sebelum memulai (izin akses kamera, pencahayaan yang cukup, dan cara mengarahkan kamera ke marker `targets.mind`).
- Tombol lanjut untuk membuka **AR Camera View**.

### 3.4 WebAR Viewer (`AR`)
- **Kamera AR (A-Frame):** Mengaktifkan kamera perangkat untuk mendeteksi marker (`targets.mind`).
- **Visualisasi Model 3D:** Menampilkan objek 3D tata cara penguburan jenazah di atas marker.
- **Kontrol Interaktif:**
  - Navigasi antar langkah penguburan jenazah.
  - Kontrol model 3D (rotasi, zoom, atau reset posisi).
  - Overlay UI untuk menampilkan penjelasan singkat di setiap langkah.

### 3.5 Halaman Doa & Niat (`Doa`)
- Daftar bacaan doa dan niat terkait penguburan jenazah (teks Arab, latin, dan terjemahan).
- Mudah diakses kembali dari menu utama.

---

## 4. User Flow

```mermaid
flowchart TD
    A[Landing Page] --> B[Halaman Utama / Home]
    B --> C[Panduan AR / ARGuide]
    B --> D[Halaman Doa & Niat]
    C -->|Izinkan Kamera & Siap| E[AR Camera View]
    E -->|Scan Marker| F[Tampil Model 3D]
    F --> G[Interaksi 3D & Langkah Penguburan]
    G -->|Kembali| B
    D -->|Kembali| B
```

### Alur Pengguna (Step-by-Step)
1. **Masuk Aplikasi:** Pengguna membuka aplikasi di **Landing Page**, lalu menekan tombol mulai untuk masuk ke **Home**.
2. **Memilih Menu:** Di **Home**, pengguna memilih antara membaca **Doa & Niat** atau memulai **AR**.
3. **Membaca Panduan AR:** Sebelum kamera aktif, pengguna diarahkan ke **ARGuide** untuk memahami cara scan marker dan memberikan izin kamera.
4. **Menggunakan WebAR:**
   - Kamera terbuka di halaman **AR**.
   - Pengguna mengarahkan kamera ke marker (`targets.mind`).
   - Model 3D penguburan jenazah muncul dan pengguna dapat berinteraksi dengan objek 3D serta melihat penjelasan langkahnya.
5. **Mengakses Doa:** Pengguna dapat membuka halaman **Doa** dari **Home** untuk membaca doa-doa terkait penguburan jenazah.

---

## 4. Arsitektur & Teknologi (Tech Stack)
- **Frontend Framework:** React 19 + Vite
- **Styling & UI Components:** Tailwind CSS v4, `shadcn`, `radix-ui`, `lucide-react`
- **Routing:** `react-router-dom`
- **3D & WebAR Engine:** A-Frame + `aframe-extras`
- **Deployment:** GitHub Pages (`gh-pages`)

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Performa:** Model 3D dioptimalkan (`.glb`/`.gltf`) agar cepat dimuat di jaringan mobile.
- **Kompatibilitas:** Berjalan lancar di browser mobile modern (Chrome Android, Safari iOS) dengan dukungan akses kamera (HTTPS).
- **Aksesibilitas:** Antarmuka yang jelas, mudah dibaca, dan tombol kontrol yang nyaman digunakan dengan satu tangan.

---

## 6. Rencana Pengembangan (Roadmap / Milestones)
<!-- Silakan tambahkan timeline atau pembagian fase pengerjaan di sini. -->
- **Fase 1:** Setup proyek, struktur routing, dan komponen UI dasar.
- **Fase 2:** Integrasi A-Frame WebAR dan pemuatan aset 3D.
- **Fase 3:** Penambahan konten edukasi per tahapan dan penyempurnaan UI/UX.
- **Fase 4:** Pengujian di berbagai perangkat mobile dan deployment ke GitHub Pages.

---

## 7. Catatan Tambahan (Notes)
<!-- Tambahkan catatan, referensi aset 3D, link desain, atau detail lainnya di sini. -->
