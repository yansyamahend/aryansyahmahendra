---
title: VulnMart
summary: Aplikasi marketplace yang sengaja dibuat memiliki kerentanan sebagai laboratorium untuk belajar Web Pentest, AppSec, dan keamanan API.
status: Finish
featured: true
role: Project Developer
design:
  - title: Public campus information
    description: No sign-in required.
  - title: Private student records
    description: Sign-in and record ownership required.
technology:
  backend: FastAPI
  database: SQLite
  orm: SQLAlchemy
  frontend: Jinja2
  browser_automation: Playwright dan Chromium
  deployment: Docker dan Docker Compose
  authentication: JWT dan HttpOnly session cookie
---

## Tentang proyek

VulnMart adalah aplikasi e-commerce yang sengaja dibuat rentan untuk menjadi tempat latihan pengujian keamanan aplikasi web. Aplikasi ini meniru marketplace sederhana dengan fitur akun pengguna, produk, keranjang belanja, pesanan, pembayaran, dompet, hingga halaman administrator.

Proyek ini dibuat agar proses belajar Web Pentest tidak hanya berisi pengujian payload secara acak. Pengguna bisa memahami alur aplikasi terlebih dahulu, mengamati request dan response, lalu mencari tahu bagian mana yang terlalu mempercayai input atau data dari pengguna.

## Tujuan pengembangan

- Menyediakan lingkungan latihan untuk black-box web application security testing.
- Membantu mempelajari cara kerja autentikasi, session, JWT, dan pengaturan hak akses.
- Menyediakan skenario pengujian keamanan API dan business logic pada aplikasi yang menyerupai marketplace.
- Melatih proses identifikasi kerentanan, pembuktian dampak, analisis penyebab, serta penyusunan rekomendasi perbaikan.

## Fitur dan komponen utama

- **Sistem pengguna:** registrasi, login, profil, autentikasi JWT, dan session berbasis HttpOnly cookie.
- **Fitur marketplace:** katalog produk, kategori, keranjang belanja, checkout, pesanan, dompet, transaksi, dan fitur penukaran mata uang.
- **Pemulihan akun:** alur untuk melakukan pemulihan kata sandi.
- **Halaman dan API admin:** area administratif yang menjadi bagian dari skenario pengujian keamanan.
- **Admin Review Bot:** bot berbasis Playwright yang masuk menggunakan akun admin dan membuka profil pengguna untuk menyimulasikan proses peninjauan oleh administrator.

## Teknologi yang digunakan

- **FastAPI** sebagai framework backend dan penyedia API.
- **SQLAlchemy** untuk mengelola interaksi aplikasi dengan database.
- **SQLite** sebagai database penyimpanan data.
- **Jinja2** untuk menampilkan halaman aplikasi.
- **Playwright dan Chromium** untuk otomasi browser pada Admin Review Bot.
- **Docker dan Docker Compose** untuk menjalankan aplikasi dan bot dalam container terpisah.

## Fokus pengujian keamanan

Beberapa area yang dapat dipelajari dan diuji melalui VulnMart:

- **Reconnaissance:** mengenali halaman, endpoint, parameter, dan attack surface aplikasi.
- **Authentication dan session:** memeriksa proses login, pengelolaan session, serta perilaku JWT.
- **Authorization:** menguji validasi hak akses dan kepemilikan data, termasuk skenario IDOR/BOLA.
- **API security:** memahami request dan response serta memeriksa bagaimana server memvalidasi data yang diterima.
- **Business logic:** menguji alur keranjang, checkout, pesanan, saldo dompet, transaksi, dan penukaran mata uang.
- **Input handling:** memeriksa validasi input dan bagaimana konten dari pengguna diproses oleh aplikasi.
- **Admin review flow:** memahami risiko ketika konten yang dikirim pengguna dibuka melalui browser administrator.

## Pendekatan pembelajaran

Pengujian dilakukan dengan memahami perilaku normal aplikasi terlebih dahulu, kemudian memetakan alur dan endpoint yang terlibat. Request dapat diamati dan diuji menggunakan Burp Suite, Browser DevTools, curl, serta tools pendukung lainnya.

Setiap temuan tidak berhenti pada keberhasilan eksploitasi. Hal yang ingin dipahami adalah input apa yang bisa dikendalikan, bagaimana server memprosesnya, validasi apa yang terlewat, apa dampaknya, dan bagaimana kerentanan tersebut seharusnya diperbaiki.

## Catatan penggunaan

VulnMart memang dirancang sebagai aplikasi yang rentan. Karena itu, aplikasi ini hanya boleh dijalankan di lingkungan lokal, CTF, atau laboratorium pengujian yang terisolasi dan memiliki izin. Aplikasi tidak ditujukan untuk digunakan sebagai layanan e-commerce sungguhan atau dipublikasikan tanpa pengamanan.
