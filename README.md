# Rakha-Portofolio

# Rakha — Portfolio Design Graphic (Liquid Glass Edition)

Website portofolio desain grafis milik **Nabil Rakha Haidar**, dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework, tanpa proses build). Bisa langsung di-deploy ke **GitHub Pages**.

File ini adalah panduan untuk:

1. [Struktur folder](#1-struktur-folder)
2. [Menjalankan di komputer sendiri](#2-menjalankan-di-komputer-sendiri)
3. [Mengganti konten](#3-mengganti-konten)
4. [Mengubah tampilan](#4-mengubah-tampilan)
5. [Deploy ke GitHub Pages](#5-deploy-ke-github-pages)
6. [Kalau ada error, harus ngapain?](#6-kalau-ada-error-harus-ngapain)
7. [Peta class & ID penting](#7-peta-class--id-penting)

---

## 1. Struktur folder

```
portfolio/
├── index.html        ← isi halaman (teks, kartu, modal)
├── README.md         ← panduan ini
├── css/
│   └── style.css     ← semua tampilan: warna, kaca, animasi, responsif
├── js/
│   └── main.js       ← logika: navigasi, tombol, suara, modal, DATA 6 PROYEK
└── assets/           ← simpan foto & poster di sini
    ├── profile-hero.jpg
    ├── profile-about.jpg
    ├── poster-01.jpg
    ├── ...
    └── poster-06.jpg
```

> ⚠️ Jangan memindahkan atau mengganti nama folder `css/`, `js/`, dan `assets/` tanpa ikut mengubah path di dalam kode.

---

## 2. Menjalankan di komputer sendiri

**Cara paling mudah:** klik dua kali `index.html`, maka halaman terbuka di browser.

**Cara yang disarankan (lebih mirip kondisi online):**

- **VS Code:** pasang ekstensi **Live Server**, klik kanan `index.html` → *Open with Live Server*. Halaman otomatis refresh setiap kali file disimpan.
- **Python:** buka terminal di folder proyek, lalu jalankan:
  ```bash
  python -m http.server 8000
  ```
  Buka `http://localhost:8000` di browser.

---

## 3. Mengganti konten

### 3.1 Foto profil (2 foto)

1. Simpan foto ke folder `assets/`, misalnya `profile-hero.jpg` dan `profile-about.jpg`.
2. Buka `index.html`, cari komentar **`CARA MENGGANTI FOTO PROFIL HERO`**.
3. Hapus seluruh blok `<div class="photo-placeholder">...</div>` di bawahnya.
4. Ganti dengan:
   ```html
   <img class="photo-frame__img" src="assets/profile-hero.jpg" alt="Foto Nabil Rakha" loading="eager" />
   ```
5. Ulangi untuk foto kedua (cari **`CARA MENGGANTI FOTO PROFIL KEDUA`**), pakai `assets/profile-about.jpg` dan `loading="lazy"`.

**Tips ukuran:** rasio bingkai foto adalah **5:6** (misalnya 1000×1200 px). Foto dengan rasio lain tetap tampil, tetapi akan terpotong otomatis.

### 3.2 Data 6 proyek (judul, tahun, kategori, software, deskripsi, gambar)

Semua data proyek **cukup diedit di satu tempat**: array `PROJECTS` di bagian paling atas `js/main.js`.

```js
{
  title: "Judul Karya 01 – Event / Poster Design", // judul lengkap di modal
  cardTitle: "Judul Karya 01",                     // judul singkat di kartu
  category: "Event / Poster Design",               // kategori
  year: "2025",                                    // tahun
  software: ["CorelDRAW", "Photoshop"],            // tag software
  image: "assets/poster-01.jpg",                   // kosongkan "" untuk placeholder
  alt: "Poster event karya 01",                    // deskripsi gambar
  desc: "Konsep, tujuan visual, dan proses..."     // catatan di modal
},
```

- Urutan item di array = kartu ke-1 sampai ke-6 (`data-project="1"` s/d `"6"` di `index.html`).
- Judul dan kategori di kartu galeri **otomatis mengikuti** data ini. Kamu tidak perlu mengedit HTML kartu.
- Kalau `image` diisi, gambar tampil di kartu **dan** modal. Kalau file tidak ditemukan, placeholder otomatis muncul lagi.
- **Rasio poster yang disarankan: 4:5** (misalnya 1080×1350 px) agar semua kartu seragam.
- **Ukuran file:** usahakan di bawah 500 KB per gambar. Kompres dulu di [squoosh.app](https://squoosh.app) atau [tinypng.com](https://tinypng.com) agar web tetap cepat.

> ⚠️ Saat mengedit `PROJECTS`, perhatikan **tanda koma** di akhir setiap baris dan setiap item `{ ... },`. Koma yang hilang atau tanda kutip yang tidak ditutup akan membuat seluruh JavaScript berhenti (lihat bagian 6).

**Menambah proyek ke-7 dan seterusnya:**
1. Tambahkan item baru di array `PROJECTS`.
2. Salin satu blok `<button class="project-card ...">` di `index.html`, lalu ganti `data-project="7"` dan nomor di `poster-placeholder--7`.
3. Placeholder warna hanya tersedia untuk 1–6. Untuk proyek ke-7 dan seterusnya, sebaiknya langsung pakai gambar asli.

### 3.3 Teks bio (ABOUT ME)

Buka `index.html`, cari `<p class="about__bio">`, lalu ganti teks di dalamnya.

### 3.4 Teks hero (Rakha / PORTFOLIO / DESIGN GRAPHIC)

Di `index.html`, cari:
- `hero__script` → teks tulisan tangan "Rakha"
- `hero__title` → "PORTFOLIO"
- `hero__subtitle` → "DESIGN GRAPHIC"

### 3.5 Kartu Software Skill

Di `index.html`, cari `<ul class="skill-grid">`. Setiap software adalah satu `<li class="skill-card ...">`:
- Nama software → `skill-card__name`
- Keterangan peran → `skill-card__role`
- Huruf di ikon (misalnya `Cd`, `Ps`) → teks di dalam `<text>...</text>`

### 3.6 Kontak & sosial media

Di `index.html`, cari `<ul class="contact-grid">`, lalu ganti nilai `href` dan teks `contact-card__handle`.
- WhatsApp: format `https://wa.me/62812xxxxxxx` (tanpa `+` dan tanpa `0` di depan) atau link `wa.me/message/...`.
- Email: format `mailto:alamat@email.com`.

### 3.7 Teks modal EXIT

Di `index.html`, cari `id="exitModal"`. Judul ada di `modal__title` dan pertanyaan di `exit__text`.

---

## 4. Mengubah tampilan

### 4.1 Warna

Semua warna ada di bagian **`01. DESIGN TOKENS`** paling atas `css/style.css`:

```css
--bg-deep: #030816;   /* latar paling gelap */
--bg-mid:  #071330;   /* latar tengah */
--azure:   #2563EB;   /* aksen biru utama */
--sky:     #38BDF8;   /* aksen biru terang */
--indigo:  #6366F1;   /* cahaya indigo */
--violet:  #8B5CF6;   /* cahaya violet */
```

Ganti nilainya di sini, maka seluruh halaman ikut berubah.

### 4.2 Efek kaca (Liquid Glass)

Masih di bagian token:
- `--glass-bg` → tingkat transparansi kaca (angka terakhir: makin besar makin pekat).
- `--glass-blur` → tingkat buram (misalnya `blur(18px)`).
- `--glass-border` → garis tepi kaca.

### 4.3 Font

Font dimuat dari Google Fonts di `<head>` `index.html`, lalu dipakai di token `--font-script`, `--font-display`, dan `--font-body`. Untuk mengganti font, ubah **keduanya**: link Google Fonts di HTML **dan** nama font di token CSS.

### 4.4 Kecepatan animasi

Token `--dur-fast`, `--dur`, dan `--dur-slow` di `style.css`. Gerakan bola cahaya latar diatur di `.orb--azure`, `.orb--violet`, dan seterusnya (angka detik pada `animation`).

### 4.5 Volume suara

Di `js/main.js`, cari `master.gain.value = 0.18;`. Ubah angkanya ke `0.1` (lebih pelan) atau `0.3` (lebih keras).

---

## 5. Deploy ke GitHub Pages

1. Buat repository baru di GitHub. Nama `username.github.io` akan membuat web tampil di `https://username.github.io`. Nama lain akan tampil di `https://username.github.io/nama-repo/`.
2. Unggah **semua isi folder** (`index.html`, `css/`, `js/`, `assets/`, `README.md`). Pastikan `index.html` berada di **akar** repo, bukan di dalam subfolder.
3. Buka **Settings → Pages**.
4. Di **Source**, pilih *Deploy from a branch*, lalu pilih branch `main` dan folder `/ (root)`. Klik **Save**.
5. Tunggu 1–3 menit, lalu buka link yang muncul di halaman tersebut.

Setiap kali kamu mengunggah perubahan baru, GitHub Pages akan memperbarui web secara otomatis dalam beberapa menit.

---

## 6. Kalau ada error, harus ngapain?

### Langkah pertama: buka Console

Hampir semua masalah bisa dilacak dari sini.

- **Laptop/PC:** tekan `F12` (atau `Ctrl + Shift + I`, atau `Cmd + Option + I` di Mac), lalu buka tab **Console**.
- Tulisan **merah** = error. Bacalah pesan dan nomor barisnya (misalnya `main.js:42`), lalu cek baris tersebut di file.

### Tabel masalah umum

| Gejala | Kemungkinan penyebab | Solusi |
|---|---|---|
| Halaman tampil polos tanpa warna dan efek kaca | `style.css` tidak terbaca | Pastikan file berada di `css/style.css` dan nama foldernya huruf kecil semua. Cek tab **Network** di F12 untuk melihat apakah ada error 404. |
| Tombol START/OPTION/EXIT tidak merespons, modal tidak terbuka | Error di `main.js` (paling sering salah ketik saat edit `PROJECTS`) | Buka Console. Cari pesan seperti `Unexpected token` atau `missing ) after...`. Biasanya karena koma hilang, kutip tidak ditutup, atau ada tanda kutip `"` di dalam teks. Gunakan `\"` atau ganti dengan kutip tunggal `'`. |
| Hero tidak muncul / halaman kosong di bagian atas | JavaScript error sehingga class `is-loading` tidak terhapus | Perbaiki error di Console. Sebagai darurat, hapus `class="is-loading"` dari `<body>` di `index.html`. |
| Gambar tidak muncul (masih placeholder atau ikon rusak) | Path atau nama file salah | Cek ejaan **persis**, termasuk huruf besar-kecil dan ekstensi. `Poster-01.JPG` ≠ `poster-01.jpg` di GitHub Pages, walaupun di laptop bisa jalan. |
| Gambar muncul di laptop tapi tidak di GitHub | Huruf besar-kecil berbeda, atau folder `assets/` lupa diunggah | Samakan nama file dan cek repo GitHub apakah file benar-benar ada di `assets/`. |
| Suara tidak bunyi | Belum ada interaksi, toggle Sound OFF, atau HP dalam mode senyap | Klik sesuatu dulu (browser memblokir suara sebelum ada interaksi). Cek OPTION → Sound Effect harus ON. Di iPhone, matikan mode senyap (silent switch). |
| Pengaturan OPTION "terkunci" atau ingin di-reset | Pengaturan tersimpan di browser | Di Console, ketik `localStorage.removeItem("rakha-portfolio-settings")`, tekan Enter, lalu refresh halaman. |
| Animasi tidak jalan sama sekali | Reduced Motion ON, atau perangkat meminta animasi minimal | Matikan di OPTION → Reduced Motion. Jika masih, cek pengaturan aksesibilitas perangkat (misalnya *Reduce motion* di iPhone atau *Remove animations* di Windows/Android). |
| Indikator navbar meleset dari menu | Ukuran font berubah setelah halaman dimuat | Refresh halaman. Jika kamu mengganti font atau teks menu, indikator akan menyesuaikan sendiri setelah font selesai dimuat. |
| Efek kaca (blur) tidak terlihat | Browser lama tidak mendukung `backdrop-filter` | Normal: kaca otomatis berubah menjadi panel gelap semi-pekat sebagai cadangan. Perbarui browser jika ingin efek penuh. |
| Web terasa patah-patah di HP | Gambar terlalu besar, atau terlalu banyak blur | Kompres gambar (di bawah 500 KB). Bisa juga menurunkan `blur(18px)` di `--glass-blur`. |
| Klik link kontak tidak terjadi apa-apa | Format `href` salah | Pastikan diawali `https://`, `mailto:`, atau `https://wa.me/`. |
| Perubahan tidak muncul di web online | Cache browser atau GitHub Pages belum selesai memperbarui | Tunggu 1–3 menit, lalu tekan `Ctrl + Shift + R` (hard refresh). Cek tab **Actions** di repo untuk melihat status deploy. |
| GitHub Pages menampilkan 404 | `index.html` tidak di akar repo, atau Pages belum aktif | Pastikan `index.html` di root dan Settings → Pages sudah memilih branch `main` / root. |
| Font tampil biasa (bukan Great Vibes/Unbounded) | Tidak ada internet, atau link Google Fonts terhapus | Cek koneksi. Pastikan baris `<link href="https://fonts.googleapis.com/...">` masih ada di `<head>`. |

### Kalau masih buntu

1. **Batalkan perubahan terakhir.** Di GitHub, buka file → **History** → pilih versi sebelumnya → salin isinya kembali.
2. **Edit sedikit-sedikit.** Ubah satu hal, simpan, cek di browser, lalu lanjut. Dengan begitu kamu langsung tahu perubahan mana yang membuat error.
3. **Simpan cadangan.** Sebelum perubahan besar, salin dulu seluruh folder proyek (misalnya `portfolio-backup`).
4. **Minta bantuan** dengan menyertakan pesan error dari Console (lengkap dengan nama file dan nomor baris) serta potongan kode yang baru kamu ubah.

---

## 7. Peta class & ID penting

Bagian ini berguna kalau kamu mengubah HTML dan ingin memastikan CSS/JS tetap tersambung. **Jangan mengganti nama ID berikut** tanpa ikut mengubahnya di `main.js`.

| Bagian | ID / class | Dipakai oleh |
|---|---|---|
| Navbar | `.nav-link[data-target]`, `#navIndicator` | JS (menu aktif & indikator) |
| Section | `#home`, `#profil`, `#project` + `data-section` | JS (scroll & deteksi section) |
| Kontak | `#contact` | JS (pintasan dari modal EXIT) |
| Menu game | `#btnStart`, `#btnOption`, `#btnExit` | JS |
| Modal | `#optionModal`, `#exitModal`, `#projectModal` | JS & CSS |
| Tutup modal | atribut `data-close-modal` | JS |
| Toggle | `#toggleSound`, `#toggleMotion` | JS & CSS |
| Tombol EXIT | `#exitToContact`, `#exitToHome` | JS |
| Kartu proyek | `.project-card[data-project="1..6"]` | JS (urutan data `PROJECTS`) |
| Isi modal proyek | `#modalImage`, `#modalPlaceholder`, `#modalPlaceholderNum`, `#modalTitle`, `#modalYear`, `#modalCategory`, `#modalSoftware`, `#modalDesc`, `#modalPrev`, `#modalNext`, `#modalCounter`, `#modalMedia` | JS |
| Efek suara | atribut `data-sfx="click"` / `"hover"` | JS |
| Tahun footer | `#footerYear` | JS (terisi otomatis) |

**State class yang ditambah/dihapus oleh JS** (didefinisikan di CSS):

| Class | Arti |
|---|---|
| `body.is-loading` | Animasi pembuka belum dijalankan |
| `body.reduce-motion` | Reduced Motion ON |
| `body.modal-open` | Scroll halaman dikunci saat modal terbuka |
| `.nav-link.is-active` | Menu yang sedang aktif |
| `.modal.is-open` | Modal sedang tampil |
| `.project-detail.is-switching` | Efek pudar saat berpindah karya |

---

© Nabil Rakha Haidar — Portfolio Design Graphic
