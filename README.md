# Portfolio Aryansyah Mahendra

Portfolio statis dengan Astro dan Markdown. Gunakan Node.js 24 LTS beserta npm bawaannya agar sesuai dengan GitHub Actions.

## Menjalankan secara lokal

```bash
npm ci
npm run dev
```

Buka `http://localhost:4321/`. Untuk memeriksa hasil produksi, hentikan server dev lalu jalankan:

```bash
npm run build
npm run preview
```

Untuk menguji URL project site di Bash atau WSL, jalankan build dan preview dengan base path yang sama:

```bash
PAGES_ORIGIN=https://username.github.io PAGES_BASE_PATH=/nama-repo npm run build
PAGES_ORIGIN=https://username.github.io PAGES_BASE_PATH=/nama-repo npm run preview
```

Buka `http://localhost:4321/nama-repo/` dan coba `View Projects`, detail proyek, serta tautan kembali. Jalankan `npm run build` kembali tanpa variabel tersebut untuk menghasilkan build root.

## Profil, foto, dan kontak

- Edit bio, pengalaman, GitHub, LinkedIn, Instagram, dan email di `src/profile.ts`. Isi URL profil dengan HTTPS dan tulis alamat email tanpa awalan `mailto:`. Hero dan Contact di footer memakai akun yang sama.
- Simpan CV yang siap dipublikasikan sebagai `public/cv.pdf`. Jika memakai nama lain, ubah `contact.cv` di `src/profile.ts`. Tombol **View CV** tampil di hero saat file tersedia.

### Menambahkan foto dari Windows atau WSL

1. Dari root `porto` di WSL, jalankan `mkdir -p src/assets`, lalu `(cd src/assets && explorer.exe .)` untuk membuka folder aset di File Explorer.
2. Salin foto asli ke folder itu. Gunakan nama `profile.webp`, `profile.jpg`, `profile.jpeg`, atau `profile.png` sesuai format asli. Jika memakai terminal, contohnya `cp "/mnt/c/Users/NamaAnda/Pictures/foto.jpg" src/assets/profile.jpg`.
3. Jalankan dev server atau build ulang. Astro menghasilkan WebP responsif. Jika ada beberapa file, prioritasnya `png`, `webp`, `jpg`, lalu `jpeg`. Monogram AM tampil saat folder belum berisi foto profil.

Untuk mengarahkan crop di bingkai bulat 1:1, ubah `portraitPosition` di `src/profile.ts`. Nilai awalnya `50% 42%`. Kurangi persentase kedua untuk menggeser fokus ke bagian atas foto.

### Menambahkan pengalaman

Tambahkan satu objek per posisi ke `profile.experience` di `src/profile.ts`. Isi `title` dan tambahkan detail yang tersedia. Urutan file menentukan urutan kartu. Tiga entri pertama langsung tampil, dan entri berikutnya bisa dibuka lewat **Show more experiences**.

```ts
{
  title: 'Nama posisi',
  company: 'Nama perusahaan',
  employmentType: 'Part-time',
  period: 'January 2026 – Present',
  location: 'Semarang, Central Java, Indonesia',
  workMode: 'Remote',
  description: 'Ringkasan tugas dan kontribusi.',
  logo: 'nama-perusahaan.png',
},
```

Simpan logo PNG, WebP, JPEG, atau AVIF di `src/assets/experience/` dan tulis nama filenya di `logo`. Buat foldernya jika perlu. Jika logo belum diisi atau filenya belum ada, kartu menampilkan inisial perusahaan atau posisi.

## Menambah konten

Setiap entri punya satu file Markdown. Simpan tanggal yang diketahui sebagai `YYYY-MM-DD`. Entri bertanggal tampil dari yang terbaru, lalu entri tanpa tanggal dan entri dengan tanggal yang sama diurutkan menurut nama file. Gunakan `draft: true` untuk menyembunyikan entri dari daftar dan rute publik. Pada repo publik, file draft tetap bisa dibaca dari kode sumber.

### Achievement

Buat file seperti `src/content/achievements/04-nama-acara.md`. Ganti judul dan peringkat dengan data acara sebenarnya. Gunakan `featured: true` untuk memprioritaskan prestasi ini di homepage. Homepage menampilkan maksimal tiga prestasi, dengan prestasi pilihan diurutkan dari yang terbaru, lalu slot yang tersisa diisi oleh prestasi terbaru lainnya. Semua prestasi publik tampil di `/achievements/`.

```yaml
---
title: Nama acara
rank: 2
featured: true
summary: Deskripsi singkat acara atau kontribusi.
logo: ../../assets/achievements/nama-acara.png
---
```

Simpan file logo resmi di `src/assets/achievements/` dan arahkan `logo` ke file tersebut. Field ini juga menerima URL HTTPS langsung dari penyelenggara. Kosongkan field dengan menghapus baris `logo` untuk menampilkan ikon trofi. Jika tersedia, `date` dan `evidenceUrl` tampil di arsip.

CyberFrontier 2026 memakai logo dari situs acara. Hackta Camp dan Advanced Cyber Security omahTI UGM masih memakai ikon trofi. Untuk menggantinya, simpan logo resmi di folder aset tadi, lalu tambahkan `logo` di `02-hackta-camp.md` dan `03-advanced-cyber-security.md` dalam `src/content/achievements/`. [Cyber Frontier 2026](https://cyberfrontiersemarang.city/)

### Writeup

Buat `src/content/writeups/meninjau-hak-akses.md` dengan isi seperti contoh berikut. Isi `title` dan tulis `summary` dalam satu atau dua kalimat singkat. Tambahkan `date` dan daftar `topics` jika tersedia. Gunakan `draft: true` selama menulis, lalu ubah ke `false` saat siap terbit.

```markdown
---
title: Meninjau hak akses dokumen
summary: Catatan tentang cara tim kami meninjau siapa yang boleh membaca dokumen.
date: 2026-11-20
topics: [Access control, Review]
draft: false
---

Kami mulai dengan mencatat peran yang boleh membaca dokumen dan alasan setiap peran memerlukan akses.
```

Setelah build, halaman detail tersedia di `/writeups/meninjau-hak-akses/`. Arsip `/writeups/` memuat semua tulisan terbit dan homepage menampilkan maksimal tiga yang terbaru. Section dan menu Writeups muncul setelah ada setidaknya satu tulisan terbit.

### Project

Buat `src/content/projects/katalog-perpustakaan.md` dan salin contoh ini. Ganti judul dan ringkasan dengan data proyekmu. Setelah build, entri muncul di `/projects/` dan halaman detail tersedia di `/projects/katalog-perpustakaan/`.

```markdown
---
title: Katalog Perpustakaan
summary: Aplikasi sederhana untuk mencari buku berdasarkan judul atau penulis.
---
```

Isi Markdown di bawah frontmatter serta `status`, `role`, `date`, `screenshot`, dan `featured` bersifat opsional. Untuk screenshot, isi `screenshot.src` dengan path relatif seperti `../../assets/katalog-perpustakaan.webp` dan isi `screenshot.alt` dengan deskripsi gambar. Homepage menampilkan satu kartu unggulan dan hingga dua proyek tambahan. AI Asisten Kampus tetap di kartu utama selama `featured: true`. Tautan **All projects** muncul jika arsip berisi lebih dari tiga proyek publik.

## GitHub Pages

Situs ini ditujukan untuk `https://yansyamahend.github.io/aryansyahmahendra/`. Di repo GitHub, pilih **Settings → Pages → Build and deployment → Source → GitHub Actions** sebelum menjalankan workflow. Workflow berjalan saat ada push ke `main` atau saat dijalankan manual. Astro memakai `origin` dan `base_path` dari `actions/configure-pages`.

Untuk memeriksa build produksi secara lokal, jalankan versi berikut dan buka `http://localhost:4321/aryansyahmahendra/`.

```bash
PAGES_ORIGIN=https://yansyamahend.github.io PAGES_BASE_PATH=/aryansyahmahendra/ npm run build
PAGES_ORIGIN=https://yansyamahend.github.io PAGES_BASE_PATH=/aryansyahmahendra/ npm run preview
```

Simpan draft pribadi dan asetnya di `src/content/writeups/_drafts/` agar diabaikan Git. Saat tulisan siap diterbitkan, pindahkan Markdown dan aset yang dibutuhkan ke koleksi writeup, lalu periksa file yang akan di-commit. Field `draft: true` menyaring hasil build Astro. File yang sudah dilacak Git tetap ada di riwayatnya.

[Panduan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Panduan Astro untuk GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
