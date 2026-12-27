---
title: FINAL DISKOMINFO SEMARANG | CYBER FRONTIER 2026
summary: THE BEST OSINT ANALYST
cardTitle: Cyber Frontier 2026 Final
cardSummary: An OSINT archive audit based on document revisions, email, and image metadata.
cover: ../../assets/writeups/cyber-frontier.webp
coverAlt: CyberFrontier 2026 emblem with a winged monument and the motto “Beyond the Attack”
topics: [OSINT]
draft: false
---

# LAPORAN INVESTIGASI RESMI

“The Archival Audit of PT Tugu Elektronik” — Cyber Frontier 2026 Semifinal · Kategori Closed-World Corporate &amp; Document OSINT

Nama tim: Sudah Laprak atau sudah tidur

Anggota: \[Anggota 1\] ∙ \[Anggota 2\] ∙ \[Anggota 3\]

Tanggal laporan: 9 November 2026

Objek audit: dossier\_tugu\_elektronik.zip (3 file; SHA-256 d83159e9…f879233ca) \[B-0\]

## KESIMPULAN UTAMA

(a) Pelaku internal yang membocorkan dokumen adalah Baskoro Adi . Ia adalah pembuat asli laporan\_keuangan\_2024.pdf (/Author pada revisi 0 PDF). Identitasnya kemudian ditimpa menjadi “Raka Pratama” lewat incremental update (revisi 1). Revisi itu tidak mengubah isi halaman sama sekali, mencantumkan tanggal mundur, dan memalsukan /Producer. \[B-1\] \[B-2\]

(b) Titik gudang arsip di Semarang adalah -6.98250, 110.40910  (derajat desimal, urutan lintang, bujur; datum WGS84) ≡ 6°58′57.00″ LS, 110°24′32.76″ BT. Titik ini disimpan sebagai Base64 pada tag EXIF ImageDescription lampiran email gudang\_arsip\_semarang.jpg. \[B-3\] \[B-4\] \[B-8\]

(c) Pengiriman logistik terkait adalah surat\_jalan\_logistik.csv baris 11 : 2024-01-14 · TRK-990-TGE · CG-7721-XK · “Pengiriman Dokumen Arsip Cadangan (Confidential)” · Semarang→Semarang. Dari 18 baris data, hanya baris ini yang lolos keempat kunci yang dinyatakan email. \[B-3\] \[B-6\] \[B-7\] Satu rantai bukti, bukan tiga tebakan: kode rute TRK-990-TGE muncul di ketiga file (PDF: lintasan “Semarang – Gudang Arsip”; email: rute pemindahan arsip cadangan; CSV: baris 11). Tanggal 14 Januari 2024 muncul di badan email, di EXIF foto gudang (2024:01:14 09:00:00), dan di CSV. Kontainer CG-7721-XK muncul di email dan CSV. Dokumen yang memetakan rute itu ke gudang arsip adalah dokumen yang identitas pembuatnya (Baskoro Adi) sengaja disamarkan. \[B-10\]

## 1\. Kelengkapan dan Relevansi Bukti

| Temuan | Bukti inti (file → lokasi persis) | Relevansi terhadap pertanyaan | Lampiran |
| --- | --- | --- | --- |
| (a) Pelaku:<br>Baskoro Adi | laporan keuangan 2024.pdf → obj 6 (/Info revisi 0,<br>\_ \_<br>baris 35): /Author (Baskoro Adi). Obj 9 (revisi 1, offset<br>3358): /Author (Raka Pratama). Trailer revisi 1: /Prev<br>2967; xref revisi 1 hanya memuat satu objek, yaitu obj 9. | Revisi “Final” hanya mengganti identitas,<br>judul, Producer, dan tanggal; konten<br>halaman tetap sama. Penyamaran<br>pembuat dokumen internal adalah jejak<br>pelaku. Nama Baskoro Adi tidak ada di<br>daftar resmi tim (Bagian 2 PDF) maupun di<br>email. | B-1, B-2 |
| (b) Titik gudang | korespondensi internal.eml → lampiran<br>\_<br>gudang arsip semarang.jpg → EXIF IFD0<br>\_ \_<br>ImageDescription = LTYuOTgyNTAsIDExMC40MDkxMA== →<br>Base64 → -6.98250, 110.40910. | Email baris 20: “Foto gudang arsip ada di<br>antara lampiran”. Gambar bertuliskan<br>“GUDANG ARSIP / Semarang”.<br>DateTimeOriginal = hari pemindahan<br>(14-01-2024). | B-3, B-4, B-8 |
| (c) Pengiriman | Email baris 17–18: “Dokumen arsip cadangan dipindahkan<br>tanggal 14 Januari 2024 menggunakan kontainer CG-7721-<br>XK melalui rute TRK-990-TGE.” →<br>surat jalan logistik.csv baris 11.<br>\_ \_ | Email baris 27–28 meminta catatan itu<br>“dicocokkan” dengan log logistik harian.<br>PDF memetakan TRK-990-TGE ke<br>Gudang Arsip. Baris 11 berlabel<br>Confidential, sesuai dengan arsip yang<br>dibocorkan. | B-2, B-3, B-6, B-7 |

## 2\. Validitas dan Verifikasi Sumber

Ketiga temuan bersumber hanya dari file di dalam ZIP (pemetaan file→lokasi ada di tabel Bagian 1). Asal-usulnya kami pastikan dengan empat langkah. (i) Hash SHA-256 ZIP dan ketiga anggotanya dicatat sebelum analisis lalu dicek ulang sesudahnya; hasilnya identik, jadi arsip tidak berubah \[B-0\]. (ii) Setiap nilai diturunkan dua kali dengan perkakas berbeda: pdfinfo vs. byte mentah (grep/dd), exiftool vs. strings, dan penyaringan grep bertahap vs. matriks K1–K4 manual. Hasilnya identik \[B-1\] \[B-4\] \[B-7\]. (iii) Setiap bukti di lampiran adalah keluaran asli perintah standar yang dapat dijalankan ulang oleh juri apa adanya \[B-11\]. (iv) Tidak ada peta, geocoding, atau basis data luar yang dipakai. Kaitan titik dengan “Semarang” hanya bersandar pada nama file, teks pada gambar, dan subjek email.

| Kategori | Kandidat pengecoh | Alasan penolakan berbasis bukti (versi lengkap: \[B-9\]) |
| --- | --- | --- |
| Pelaku | Raka Pratama | Hanya muncul sebagai /Author di revisi 1 (obj 9), yang ditempel setelah %%EOF pertama. Revisi itu tidak<br>mengubah objek konten. Tanggalnya (2025-01-15/2025-02-01) lebih tua daripada revisi dasar yang<br>ditimpanya (2026-11-03), padahal secara urutan byte revisi 1 ditulis belakangan. Producer pun diganti dari<br>“ReportLab PDF Library” menjadi nama perusahaan. Kesimpulannya, atribusi ke Raka ditanam belakangan<br>dan bukan jejak asli. \[B-1\] |
|  | Dewi Lestari | Ia pengirim email internal (domain .internal → .internal). Isinya akurat dan cocok dengan CSV dan<br>PDF, dan tidak ada jejak penyamaran identitas. Ada anomali peran: PDF Bagian 3 menyebut pencatatan<br>oleh “staf operasional”, sedangkan Dewi adalah Staf Keuangan. Anomali ini kami catat, tetapi tidak<br>membuktikan pembocoran. \[B-2\] \[B-3\] |
|  | Andi Wijaya, Sari<br>Nugroho, Budi Santoso | Andi hanya penerima email. Sari dan Budi hanya disebut dalam daftar tim PDF. Tidak satu pun punya jejak<br>di metadata PDF, header email, atau EXIF. \[B-2\] \[B-3\] \[B-9\] |
| Titik | armada truk 2024.jpg;<br>\_ \_<br>tag GPS | Deskripsi foto armada berupa teks biasa tanpa koordinat. Kedua JPEG tidak memiliki tag GPS dan berakhir<br>tepat pada penanda EOI (ffd9). \[B-4\] \[B-5\] |
|  | Urutan dibalik / tanda<br>diubah | Jika urutannya dibalik, lintang menjadi 110.4°, padahal lintang paling besar ±90°, jadi mustahil. Tanda minus<br>dipertahankan persis seperti hasil dekode. \[B-8\] |
| Pengiriman | Baris 6, 7, 8, 9, 10, 16 | Masing-masing gagal pada satu kunci: rute ARG/TGF (b.6, b.7), kontainer XJ (b.8), tanggal 15 Jan (b.9),<br>“Arsip Reguler” (b.10), tanggal 25 Jan (b.16). \[B-7\] |

|  |  |  |
| --- | --- | --- |
|  | Baris 14 (juga 3, 19) | TRK-882-PLT/CG-8801-PL berisi “Peralatan Kantor”. Email baris 23–25 menyatakan tegas bahwa<br>pengiriman ini “bukan arsip cadangan”. \[B-3\] \[B-7\] |

## 3\. Metodologi Investigasi

Alur kerja, pembagian tugas, dan perkakas (urut):

1\. Akuisisi &amp; integritas (\[Anggota 1\]): sha256sum, unzip -v, salinan kerja terpisah. \[B-0\]

2\. Forensik PDF (\[Anggota 1\]): inventaris objek dan penanda revisi dengan grep -a, pembacaan offset dengan dd/od, pemotongan revisi 0 (head -c 3358), pdfinfo, pdftotext vs. render, pdffonts/pdfimages (memastikan tidak ada teks atau gambar tersembunyi). \[B-1\] \[B-2\]

3\. Email &amp; citra (\[Anggota 2\]): pemetaan batas MIME dengan grep, dekode quoted-printable dengan sed, ekstraksi lampiran dengan sed+base64 -d, exiftool, strings, xxd, binwalk/steghide (hasil negatif). \[B-3\]–\[B-5\]

4\. Data logistik (\[Anggota 3\]): kunci K1–K4 diturunkan hanya dari kalimat email, lalu disaring bertahap dengan grep dan disusun menjadi matriks 18 baris. \[B-6\] \[B-7\]

5\. Korelasi &amp; verifikasi silang (semua): setiap temuan diturunkan ulang oleh anggota lain dengan perkakas berbeda, lalu seluruh langkah dijalankan ulang pada salinan bersih. \[B-10\] \[B-11\]

Rantai bukti antar-file: PDF → email &amp; CSV: Bagian 3 PDF menyatakan pemindahan arsip “tercatat dalam log logistik harian” dan rinciannya “melalui korespondensi internal”. Tabel PDF memetakan TRK-990-TGE ke “Semarang – Gudang Arsip”. Email → CSV: kunci (14-01-2024, CG-7721-XK, TRK-990-TGE, “arsip cadangan”) hanya cocok dengan baris 11. Email juga menyingkirkan pengiriman TRK-882-PLT. Email → foto → titik: email menunjuk foto gudang di antara lampiran. EXIF Base64 pada foto itu berisi koordinat, dan DateTimeOriginal-nya sama dengan tanggal baris 11. Metadata PDF → pelaku: dokumen yang menjadi poros rantai dibuat oleh Baskoro Adi. Revisi kosmetik sesudahnya menyematkan nama Kepala Keuangan.

Hipotesis alternatif yang ditolak: H1 “Raka Pratama pelaku” (nilai pdfinfo di permukaan). Hipotesis ini gugur oleh analisis revisi. Kalimat PDF Bagian 5 “versi yang berlaku adalah revisi terakhir” hanya menentukan versi resmi, bukan siapa pembuat aslinya \[B-1\]. H2 “Dewi Lestari pelaku” gugur karena tidak ada jejak penyamaran dan datanya jujur \[B-3\]. H3 “titik ada di tag GPS atau di foto armada” gugur karena tag GPS tidak ada dan deskripsi foto armada tidak memuat koordinat \[B-4\] \[B-5\]. H4 “pengiriman = baris 10 atau 16” (rute dan kontainer sama) gugur pada K4/K1 \[B-7\]. H5 “pengiriman 21 Jan via TRK-882-PLT” gugur oleh pernyataan email \[B-3\]. Juri dapat mengikuti ulang seluruh langkah dengan perintah di \[B-11\].

## 4\. Kualitas Laporan

Laporan terdiri atas ringkasan utama dua halaman dengan lima bagian sesuai rubrik, ditambah Lampiran B-0 s.d. B-11 yang dimulai di halaman 3. Setiap klaim memiliki rujukan \[B-x\]. Setiap lampiran mencantumkan file sumber, cara perolehan, dan klaim yang dibuktikan. Isi lampiran adalah keluaran asli perintah (ditampilkan bersama perintahnya) yang dijalankan pada salinan bersih ZIP, lengkap dengan nomor baris atau offset byte. Konvensi: nomor baris CSV = nomor baris file (baris 1 = header); offset byte PDF dihitung dari 0; koordinat ditulis dalam derajat desimal “lintang, bujur” (WGS84) beserta konversinya.

## 5\. Etika, Privasi dan Kepatuhan

Pernyataan kepatuhan. Investigasi ini murni berbasis tiga file data tertutup dari panitia (dossier\_tugu\_elektronik.zip) dalam konteks fiktif. Seluruh nama tokoh, perusahaan, dan dokumen bersifat fiktif, sebagaimana dinyatakan panitia dan di dalam laporan\_keuangan\_2024.pdf. Tim tidak mencari data eksternal (internet, basis data publik, media sosial, peta), tidak melakukan doxing, tidak menghubungi pihak mana pun, dan tidak menuduh orang atau entitas nyata. Tim juga tidak mengubah, menambah, atau mengganti isi arsip (hash identik sebelum dan sesudah analisis). Istilah “pelaku” hanya berlaku di dalam skenario fiktif ini, dan tidak ada tindakan yang melanggar hukum dunia nyata. Bantuan AI dan perkakas umum dipakai untuk pengolahan dan penyusunan, dan seluruh temuan dapat diverifikasi ulang oleh juri dari lampiran.

## LAMPIRAN BUKTI PENDUKUNG

Setiap blok kode menampilkan perintah (baris biru berawalan $) beserta keluaran aslinya. Perintah dijalankan pada salinan bersih dossier\_tugu\_elektronik.zip yang diekstrak ke direktori kerja/. Baris yang disorot adalah bukti kunci. Tidak ada keluaran yang diketik ulang atau disunting.

- \[B-0\] Integritas arsip &amp; daftar isi ZIP

- \[B-1\] Struktur revisi PDF: Author asli vs. Author tertimpa

- \[B-2\] Isi halaman PDF: daftar tim, Bagian 3, tabel rute

- \[B-3\] Email: header, batas MIME, badan email

- \[B-4\] Lampiran gudang\_arsip\_semarang.jpg: EXIF &amp; dekode

- \[B-5\] Lampiran armada\_truk\_2024.jpg: pembanding

- \[B-6\] surat\_jalan\_logistik.csv utuh

- \[B-7\] Penyaringan bertahap &amp; matriks K1–K4

- \[B-8\] Konversi format koordinat

- \[B-9\] Tabel eliminasi kandidat pengecoh (lengkap)

- \[B-10\] Matriks korelasi lintas-file &amp; garis waktu

- \[B-11\] Langkah reproduksi lengkap

### \[B-0\]  Integritas arsip &amp; daftar isi ZIP

File sumber

```text
dossier_tugu_elektronik.zip (seluruh isi)
```

Cara memperoleh

sha256sum dan unzip -v atas ZIP asli, lalu ekstraksi ke kerja/ dan hash per file. Langkah ini diulang setelah analisis dengan hasil identik.

Klaim yang dibuktikan ZIP berisi tepat 3 file sesuai buku soal, tanpa komentar atau extra field tersembunyi. Isinya tidak berubah selama investigasi.

```text
$ sha256sum dossier_tugu_elektronik.zip
d83159e9ec4ea6b0a325ffcbc2f6cd7961193e0fbcfead1959d8218e879233ca  dossier_tugu_elektronik.zip

$ unzip -v dossier_tugu_elektronik.zip
Archive:  dossier_tugu_elektronik.zip
Length   Method    Size  Cmpr    Date    Time   CRC-32   Name
--------  ------  ------- ---- ---------- ----- --------  ----
3748  Defl:N     2423  35% 2026-11-03 05:49 fe2ee69d  laporan_keuangan_2024.pdf
106682  Defl:N    52301  51% 2026-11-03 05:49 8978defd  korespondensi_internal.eml
1571  Defl:N      354  78% 2026-11-03 05:49 95a9c2df  surat_jalan_logistik.csv
--------          -------  ---                            -------
112001            55078  51%                            3 files

$ unzip -Zv dossier_tugu_elektronik.zip | grep -iE 'zipfile comment|file comment|extra field'
There is no zipfile comment.
length of extra field:                          0 bytes
length of file comment:                         0 characters
There is no file comment.
length of extra field:                          0 bytes
length of file comment:                         0 characters
There is no file comment.
length of extra field:                          0 bytes
length of file comment:                         0 characters
There is no file comment.

$ unzip -q dossier_tugu_elektronik.zip -d kerja && sha256sum kerja/*
b16a817930489ac8096ac7382111c294d575bc7809bd575d4fee91af5c51155a  kerja/korespondensi_internal.eml
92838dcbbdff9a4e33f29a71824f9e5a192f6e7bc737aef2dbfb433591a6d050  kerja/laporan_keuangan_2024.pdf
da08361b385e3fe280d71da48ec32b345871e18435bbd000aff452b4b8e3ce8f  kerja/surat_jalan_logistik.csv
```

### \[B-1\]  Struktur revisi PDF: Author asli (revisi 0) vs. Author tertimpa (revisi 1)

File sumber

laporan\_keuangan\_2024.pdf (3 748 byte): objek 6, objek 9, xref &amp; trailer

Cara memperoleh

Inventaris objek dan penanda revisi dengan grep -a; kutipan baris mentah dengan cat -n | sed; isi byte pada offset kunci dengan dd | od -c; pdfinfo -isodates atas file utuh dan atas revisi 0 (head -c 3358).

Klaim yang dibuktikan Pembuat asli dokumen adalah Baskoro Adi. Nama “Raka Pratama” baru ditambahkan oleh revisi susulan yang hanya

mengganti objek /Info, bertanggal mundur, dan berisi /Producer palsu.

(1) Inventaris objek dan penanda revisi. Ada 2 penanda %%EOF (2 revisi), 2 nilai /Author, dan obj 9 ditempel setelah %%EOF pertama:

```text
$ grep -a -n -E '^[0-9]+ 0 obj' kerja/laporan_keuangan_2024.pdf
3:1 0 obj
8:2 0 obj
13:3 0 obj
18:4 0 obj
28:5 0 obj
33:6 0 obj
39:7 0 obj
44:8 0 obj
75:9 0 obj

$ grep -a -n -E '%%EOF|startxref|/Prev|/Author|^xref' kerja/laporan_keuangan_2024.pdf
35:/Author (Baskoro Adi) /CreationDate (D:20261103054915+07'00') /Creator (PT Tugu Elektronik) /Keywords () /ModDate (D:202611030549
15+07'00') /Producer (ReportLab PDF Library - \(opensource\))
51:xref
72:startxref
74:%%EOF
76:<< /Title (Laporan Keuangan Internal 2024 - Revisi Final) /Author (Raka Pratama) /Subject (Laporan Internal PT Tugu Elektronik) /
Creator (PT Tugu Elektronik) /Producer (PT Tugu Elektronik) /CreationDate (D:20250115090000+07'00') /ModDate (D:20250201090000+07'0
0') >>
78:xref
82:<< /Size 10 /Root 5 0 R /Info 9 0 R /Prev 2967 >>
83:startxref
85:%%EOF
```

(2) Kamus /Info revisi 0 (baris 33–38), lalu xref/trailer revisi 0 dan seluruh revisi 1 (baris 51–85, akhir file):

```text
$ cat -n kerja/laporan_keuangan_2024.pdf | sed -n '33,38p;51,85p'
33  6 0 obj
34  <<
35  /Author (Baskoro Adi) /CreationDate (D:20261103054915+07'00') /Creator (PT Tugu Elektronik) /Keywords () /ModDate (D:2026110
3054915+07'00') /Producer (ReportLab PDF Library - \(opensource\))
36  /Subject (Laporan Internal PT Tugu Elektronik) /Title (Laporan Keuangan Internal 2024) /Trapped /False
37  >>
38  endobj
51  xref
52  0 9
53  0000000000 65535 f
54  0000000061 00000 n
55  0000000102 00000 n
56  0000000209 00000 n
57  0000000321 00000 n
58  0000000524 00000 n
59  0000000592 00000 n
60  0000000910 00000 n
61  0000000969 00000 n
62  trailer
63  <<
64  /ID
65  [<b645e8411ae68c4213a8f7b05aa621af><b645e8411ae68c4213a8f7b05aa621af>]
66  % ReportLab generated PDF document -- digest (opensource)
67
68  /Info 6 0 R
69  /Root 5 0 R
70  /Size 9
71  >>
72  startxref
73  2967
74  %%EOF
75  9 0 obj
76  << /Title (Laporan Keuangan Internal 2024 - Revisi Final) /Author (Raka Pratama) /Subject (Laporan Internal PT Tugu Elektron
ik) /Creator (PT Tugu Elektronik) /Producer (PT Tugu Elektronik) /CreationDate (D:20250115090000+07'00') /ModDate (D:20250201090000+
07'00') >>
77  endobj
78  xref
79  9 1
80  0000003358 00000 n
81  trailer
82  << /Size 10 /Root 5 0 R /Info 9 0 R /Prev 2967 >>
83  startxref
84  3640
85  %%EOF
```

(3) Isi byte pada offset kunci. 2967 = xref revisi 0 (dirujuk startxref 2967 dan /Prev 2967); 3352 = %%EOF pertama; 3358 = awal obj 9; 3640 = xref revisi 1 yang hanya memuat 9 1 (satu objek):

```text
$ for o in 2967 3352 3358 3640; do printf '%s: ' $o; dd if=kerja/laporan_keuangan_2024.pdf bs=1 skip=$o count=9 status=none | od -An
-c | tr -s ' '; done
2967:  x r e f \n 0 9 \n
3352:  % % E O F \n 9 0
3358:  9 0 o b j \n <
3640:  x r e f \n 9 1 \n
```

(4) File utuh (nilai permukaan):

(5) Revisi 0 saja (byte 0–3357):

```text
$ pdfinfo -isodates kerja/laporan_keuangan_2024.pdf                  $ head -c 3358 kerja/laporan_keuangan_2024.pdf > rev0.pdf && pdf
Title:           Laporan Keuangan Internal 2024 - Revisi Final       info -isodates rev0.pdf
Subject:         Laporan Internal PT Tugu Elektronik                 Title:           Laporan Keuangan Internal 2024
Author:          Raka Pratama                                         Subject:         Laporan Internal PT Tugu Elektronik
Creator:         PT Tugu Elektronik                                   Keywords:
Producer:        PT Tugu Elektronik                                   Author:          Baskoro Adi
CreationDate:    2025-01-15T09:00:00+07                               Creator:         PT Tugu Elektronik
ModDate:         2025-02-01T09:00:00+07                               Producer:        ReportLab PDF Library - (opensource)
Custom Metadata: no                                                   CreationDate:    2026-11-03T05:49:15+07
Metadata Stream: no                                                   ModDate:         2026-11-03T05:49:15+07
Tagged:          no                                                   Custom Metadata: no
UserProperties:  no                                                   Metadata Stream: no
Suspects:        no                                                   Tagged:          no
Form:            none                                                 UserProperties:  no
JavaScript:      no                                                   Suspects:        no
Pages:           1                                                    Form:            none
Encrypted:       no                                                   JavaScript:      no
Page size:       595.276 x 841.89 pts (A4)                           Pages:           1
Page rot:        0                                                    Encrypted:       no
File size:       3748 bytes                                           Page size:       595.276 x 841.89 pts (A4)
Optimized:       no                                                   Page rot:        0
PDF version:     1.4                                                  File size:       3358 bytes
                                                                     Optimized:       no
                                                                     PDF version:     1.4
```

Interpretasi deterministik. (i) Urutan byte tidak bisa dipalsukan tanpa menulis ulang file, sedangkan tanggal metadata dapat diketik bebas. Revisi 1 secara fisik ditulis setelah revisi 0 (ditempel sesudah %%EOF pertama dan menunjuk /Prev 2967). Namun tanggal yang dideklarasikannya (2025- 01-15 / 2025-02-01) lebih tua daripada revisi 0 (2026-11-03T05:49:15+07, selaras dengan stempel entri ZIP 2026-11-03 05:49 di B-0). Artinya,

tanggal revisi 1 diisi manual (backdating). (ii) /Producer berubah dari pustaka pembuat sebenarnya (“ReportLab PDF Library”) menjadi “PT Tugu Elektronik”, padahal itu bukan nama perangkat lunak. (iii) Judul diberi akhiran “– Revisi Final”, tetapi xref revisi 1 hanya memuat obj 9, sehingga tidak ada satu pun objek konten yang direvisi. Ketiga hal ini menunjukkan revisi 1 dibuat semata-mata untuk mengganti identitas pembuat. Identitas yang disembunyikan adalah Baskoro Adi.

### \[B-2\]  Isi halaman PDF: daftar resmi tim, Bagian 3 (arsip), dan tabel rute

File sumber

laporan\_keuangan\_2024.pdf, halaman 1 (satu-satunya halaman)

Cara memperoleh

Render pdftoppm -r 110 -png dan ekstraksi teks pdftotext -layout. Seluruh teks hasil ekstraksi identik dengan teks yang tampak pada render, sehingga tidak ada teks tersembunyi. pdffonts/pdfimages menunjukkan hanya ada 2 font standar dan tidak ada gambar.

Klaim yang dibuktikan (1) TRK-990-TGE = “Semarang - Gudang Arsip”. (2) Daftar resmi tim memuat Raka, Dewi, Andi, Sari, dan Budi; Baskoro Adi

tidak tercantum. (3) Rincian pemindahan arsip ada di korespondensi internal dan log logistik harian (penunjuk ke file lain).

![Screenshot 01](cyberfrontier2026penyisihan/screenshot-01.png)

Render utuh halaman 1 (pdftoppm -r 110 -png kerja/laporan\_keuangan\_2024.pdf).

```text
$ pdftotext -layout kerja/laporan_keuangan_2024.pdf -
Laporan Keuangan Internal 2024
PT Tugu Elektronik — Semarang, Jawa Tengah
Dokumen internal fiktif untuk keperluan investigasi. Seluruh nama tokoh, perusahaan, dan
dokumen dalam arsip ini murni fiktif; kemiripan dengan nama atau entitas dunia nyata adalah
kebetulan semata.
```

```text
1. Ringkasan
Laporan ini merangkum kinerja logistik PT Tugu Elektronik selama tahun 2024 menjelang
restrukturisasi tahun 2025. Selama 2024, perusahaan mengoperasikan armada pengiriman harian
dari Semarang ke berbagai kota, termasuk pengiriman dokumen internal, peralatan kantor, dan
barang umum. Bagian keuangan mencatat pendapatan, biaya armada, dan biaya gudang dalam
tabel ringkas di bawah ini. Angka-angka dalam laporan ini adalah angka ilustratif untuk keperluan
soal, bukan laporan keuangan yang diaudit.
```

```text
2. Tim Keuangan dan Operasional
```

```text
Kepala Keuangan: Raka Pratama. Staf Keuangan: Dewi Lestari dan Andi Wijaya. Staf Operasional:
Sari Nugroho dan Budi Santoso. Tim ini bertanggung jawab atas pencatatan biaya logistik,
pengelolaan gudang, dan penyiapan dokumen menjelang restrukturisasi.
```

```text
3. Restrukturisasi 2025 dan Arsip Dokumen
Menjelang restrukturisasi tahun 2025, perusahaan menata ulang arsip dokumen internal.
Dokumen-dokumen lama dari gudang arsip di Semarang didata ulang dan sebagian dipindahkan
dengan pengiriman internal yang tercatat dalam log logistik harian. Rincian pemindahan dicatat
oleh staf operasional melalui korespondensi internal, bukan dalam laporan keuangan ini.
```

```text
4. Tabel Biaya Logistik (Rute Terpilih, 2024)
Kode Rute            Lintasan                                  Biaya Ilustratif (Rp)

TRK-990-TGE          Semarang - Gudang Arsip                   12.500.000

TRK-871-SMG          Semarang - Jakarta                        28.000.000

TRK-882-PLT          Semarang - Semarang (dalam kota)          4.200.000

TRK-903-JTG          Semarang - Solo                           9.800.000

Catatan: tabel di atas hanya merangkum biaya per rute. Rincian pengiriman harian (tanggal, nomor
kontainer, dan keterangan tiap pengiriman) tidak ada dalam laporan ini; rincian itu ada pada log
logistik terpisah.
```

```text
5. Penutup
Laporan ini disusun oleh Tim Keuangan untuk keperluan internal. Setiap perubahan atas laporan ini
dicatat sebagai revisi dokumen; versi yang berlaku adalah revisi terakhir yang diterbitkan oleh tim.

$ pdffonts kerja/laporan_keuangan_2024.pdf
name                                 type              encoding         emb sub uni object ID
------------------------------------ ----------------- ---------------- --- --- --- ---------
Helvetica                            Type 1            WinAnsi          no  no  no       2  0
Helvetica-Bold                       Type 1            WinAnsi          no  no  no       3  0

$ pdfimages -list kerja/laporan_keuangan_2024.pdf
page   num  type   width height color comp bpc  enc interp  object ID x-ppi y-ppi size ratio
--------------------------------------------------------------------------------------------
```

### \[B-3\]  Email: header, batas MIME, dan badan email

File sumber

korespondensi\_internal.eml (106 682 byte, 1 414 baris)

Cara memperoleh

Pembacaan mentah bernomor baris (grep -n); pemetaan batas MIME dan baris kosong; dekode quoted-printable dengan sed. Tanda = di akhir baris adalah soft line break yang disambung, dan =E2=80=94 adalah karakter “—” (UTF-8).

Klaim yang dibuktikan Arsip cadangan dipindahkan pada 14 Januari 2024 dengan kontainer CG-7721-XK melalui rute TRK-990-TGE. Pengiriman 21

Jan (CG-8801-PL / TRK-882-PLT) bukan arsip cadangan. Foto gudang arsip ada di antara lampiran. Catatan ini dimaksudkan untuk dicocokkan dengan log logistik.

(1) Header dan bagian teks, mentah (baris 1–39), termasuk header lampiran pertama:

```text
$ wc -l kerja/korespondensi_internal.eml
1414 kerja/korespondensi_internal.eml

$ grep -n '' kerja/korespondensi_internal.eml | sed -n '1,39p'
1:From: Dewi Lestari <dewi.lestari@tugu-elektronik.internal>
2:To: Andi Wijaya <andi.wijaya@tugu-elektronik.internal>
3:Subject: Pemindahan Arsip Gudang Semarang dan Lampiran Foto
4:Date: Tue, 20 Feb 2024 09:30:00 +0700
5:MIME-Version: 1.0
6:Content-Type: multipart/mixed; boundary="===============2193040007831824763=="
7:
8:--===============2193040007831824763==
9:Content-Type: text/plain; charset="utf-8"
10:Content-Transfer-Encoding: quoted-printable
11:
12:Halo Andi,
13:
14:Menindaklanjuti restrukturisasi 2025, berikut catatan pemindahan arsip dari g=
15:udang lama di Semarang.
16:
17:Dokumen arsip cadangan dipindahkan tanggal 14 Januari 2024 menggunakan kontai=
18:ner CG-7721-XK melalui rute TRK-990-TGE.
19:
20:Terlampir foto-foto dari lokasi lama. Foto gudang arsip ada di antara lampira=
21:n; periksa juga lampiran lainnya untuk konteks armada.
22:
23:Sebagai pembeda, pengiriman peralatan kantor yang terpisah dilakukan tanggal =
24:21 Januari 2024 menggunakan kontainer CG-8801-PL melalui rute TRK-882-PLT =E2=
25:=80=94 pengiriman itu bukan arsip cadangan.
26:
27:Mohon simpan catatan ini bersama log logistik harian agar rinciannya dapat di=
28:cocokkan.
29:
30:Salam,
```

```text
31:Dewi Lestari
32:Staf Keuangan, PT Tugu Elektronik
33:
34:--===============2193040007831824763==
35:Content-Type: image/jpeg
36:Content-Transfer-Encoding: base64
37:Content-Disposition: attachment; filename="gudang_arsip_semarang.jpg"
38:MIME-Version: 1.0
39:
```

(2) Batas MIME, header bagian, dan nomor baris kosong. Data Base64 lampiran 1 berada di baris 40–744 (antara baris kosong 39 dan 745); lampiran 2 di baris 752–1412 (antara baris kosong 751 dan 1413):

```text
$ grep -n -E '^--=|^Content-|^$' kerja/korespondensi_internal.eml | grep -v ':$' ; grep -n '^$' kerja/korespondensi_internal.eml | t
r '\n' ' '
6:Content-Type: multipart/mixed; boundary="===============2193040007831824763=="
8:--===============2193040007831824763==
9:Content-Type: text/plain; charset="utf-8"
10:Content-Transfer-Encoding: quoted-printable
34:--===============2193040007831824763==
35:Content-Type: image/jpeg
36:Content-Transfer-Encoding: base64
37:Content-Disposition: attachment; filename="gudang_arsip_semarang.jpg"
746:--===============2193040007831824763==
747:Content-Type: image/jpeg
748:Content-Transfer-Encoding: base64
749:Content-Disposition: attachment; filename="armada_truk_2024.jpg"
1414:--===============2193040007831824763==--
7: 11: 13: 16: 19: 22: 26: 29: 33: 39: 745: 751: 1413:
```

(3) Badan email setelah dekode quoted-printable (utuh):

```text
$ sed -n '12,32p' kerja/korespondensi_internal.eml | sed -e ':a' -e '/=$/{N;s/=\n//;ba' -e '}' -e 's/=E2=80=94/—/g'
Halo Andi,

Menindaklanjuti restrukturisasi 2025, berikut catatan pemindahan arsip dari gudang lama di Semarang.

Dokumen arsip cadangan dipindahkan tanggal 14 Januari 2024 menggunakan kontainer CG-7721-XK melalui rute TRK-990-TGE.

Terlampir foto-foto dari lokasi lama. Foto gudang arsip ada di antara lampiran; periksa juga lampiran lainnya untuk konteks armada.

Sebagai pembeda, pengiriman peralatan kantor yang terpisah dilakukan tanggal 21 Januari 2024 menggunakan kontainer CG-8801-PL melalu
i rute TRK-882-PLT — pengiriman itu bukan arsip cadangan.

Mohon simpan catatan ini bersama log logistik harian agar rinciannya dapat dicocokkan.

Salam,
Dewi Lestari
Staf Keuangan, PT Tugu Elektronik
```

### \[B-4\]  Lampiran gudang\_arsip\_semarang.jpg: ekstraksi, EXIF, dan dekode Base64

File sumber

```text
korespondensi_internal.eml baris 40–744 (MIME part 2, filename="gudang_arsip_semarang.jpg")
```

Cara memperoleh

```text
Lampiran diekstrak dengan sed -n '40,744p' | base64 -d, lalu dibaca dengan exiftool dan dibandingkan dengan
```

strings (perkakas independen). Nilai ImageDescription hanya memakai alfabet Base64 dengan padding “=” dan panjang 28 karakter (kelipatan 4), sehingga didekode dengan base64 -d. Pemeriksaan negatif: tag GPS, akhir file, binwalk, steghide.

Klaim yang dibuktikan Titik gudang arsip = -6.98250, 110.40910. Foto diambil 2024-01-14 09:00:00, hari yang sama dengan pengiriman baris 11 CSV.

Tidak ada data tersembunyi lain.

![Screenshot 02](cyberfrontier2026penyisihan/screenshot-02.png)

Gambar utuh 900×600 hasil ekstraksi (teks: “GUDANG ARSIP / Semarang - Ilustrasi”).

```text
$ sed -n '40,744p' kerja/korespondensi_internal.eml | base64 -d > gudang_arsip_
semarang.jpg && sha256sum gudang_arsip_semarang.jpg && file gudang_arsip_semara
ng.jpg
11f84c2b7bfceaac3a3dbdad6e12ded6f2c1c57239290079171cb472f401a9e7  gudang_arsip_
semarang.jpg
gudang_arsip_semarang.jpg: JPEG image data, JFIF standard 1.01, aspect ratio, d
ensity 1x1, segment length 16, Exif Standard: [TIFF image data, big-endian, dir
entries=6, description=LTYuOTgyNTAsIDExMC40MDkxMA==, manufacturer=PT Tugu Elekt
ronik, model=Arsip Gudang 2024, software=Arsip Internal, datetime=2024:01:14 0
9:00:00], baseline, precision 8, 900x600, components 3

$ exiftool -a -G1 -s --System:all --ExifTool:all gudang_arsip_semarang.jpg
[File]          FileType                        : JPEG
[File]          FileTypeExtension               : jpg
[File]          MIMEType                        : image/jpeg
[File]          ExifByteOrder                   : Big-endian (Motorola, MM)
[File]          ImageWidth                      : 900
[File]          ImageHeight                     : 600
[File]          EncodingProcess                 : Baseline DCT, Huffman coding
[File]          BitsPerSample                   : 8
[File]          ColorComponents                 : 3
[File]          YCbCrSubSampling                : YCbCr4:2:0 (2 2)
[JFIF]          JFIFVersion                     : 1.01
[JFIF]          ResolutionUnit                  : None
[JFIF]          XResolution                     : 1
[JFIF]          YResolution                     : 1
[IFD0]          ImageDescription                : LTYuOTgyNTAsIDExMC40MDkxMA==
```

```text
[IFD0]          Make                            : PT Tugu Elektronik
[IFD0]          Model                           : Arsip Gudang 2024
[IFD0]          Software                        : Arsip Internal
[IFD0]          ModifyDate                      : 2024:01:14 09:00:00
[ExifIFD]       DateTimeOriginal                : 2024:01:14 09:00:00
[Composite]     ImageSize                       : 900x600
[Composite]     Megapixels                      : 0.540

$ strings -n 8 gudang_arsip_semarang.jpg | head -6
LTYuOTgyNTAsIDExMC40MDkxMA==
PT Tugu Elektronik
Arsip Gudang 2024
Arsip Internal
2024:01:14 09:00:00
2024:01:14 09:00:00

$ exiftool -s3 -ImageDescription gudang_arsip_semarang.jpg | base64 -d 2>&1; ec
ho
-6.98250, 110.40910

$ echo "jumlah tag GPS: $(exiftool -s -gps:all gudang_arsip_semarang.jpg | wc -
l)"
jumlah tag GPS: 0

$ tail -c 2 gudang_arsip_semarang.jpg | xxd
00000000: ffd9                                     ..

$ binwalk gudang_arsip_semarang.jpg | grep -E '^(DECIMAL|[0-9]+ )'
DECIMAL       HEXADECIMAL     DESCRIPTION
0             0x0             JPEG image data, JFIF standard 1.01
30            0x1E            TIFF image data, big-endian, offset of first imag
e directory: 8

$ steghide info -p '' gudang_arsip_semarang.jpg
"gudang_arsip_semarang.jpg":
format: jpeg
capacity: 1.6 KB
steghide: could not extract any data with that passphrase!
```

### \[B-5\]  Lampiran armada\_truk\_2024.jpg: pembanding (kandidat pengecoh titik)

File sumber

```text
korespondensi_internal.eml baris 752–1412 (MIME part 3, filename="armada_truk_2024.jpg")
```

Cara memperoleh

Sama seperti B-4.

Klaim yang dibuktikan Foto armada tidak memuat titik lokasi: ImageDescription berupa teks biasa (bukan Base64 yang valid) dan tidak ada tag

GPS. Foto ini hanya menguatkan tanggal 2024-01-14 09:00:00 (“konteks armada”, email baris 20–21).

![Screenshot 03](cyberfrontier2026penyisihan/screenshot-03.png)

Gambar utuh 900×600 hasil ekstraksi (teks: “ARMADA TRUK / Semarang, 2024”).

```text
$ sed -n '752,1412p' kerja/korespondensi_internal.eml | base64 -d > armada_truk
_2024.jpg && sha256sum armada_truk_2024.jpg && file armada_truk_2024.jpg
d271333c93f5271cfbc0a0e6f9b150986a6086a93ebcefbfc0544dd1e4054b52  armada_truk_2
024.jpg
armada_truk_2024.jpg: JPEG image data, JFIF standard 1.01, aspect ratio, densit
y 1x1, segment length 16, Exif Standard: [TIFF image data, big-endian, direntri
es=6, description=Foto armada truk PT Tugu Elektronik, Semarang, 2024, manufact
urer=PT Tugu Elektronik, model=Arsip Gudang 2024, software=Arsip Internal, date
time=2024:01:14 09:00:00], baseline, precision 8, 900x600, components 3

$ exiftool -a -G1 -s --System:all --ExifTool:all armada_truk_2024.jpg
[File]          FileType                        : JPEG
[File]          FileTypeExtension               : jpg
[File]          MIMEType                        : image/jpeg
[File]          ExifByteOrder                   : Big-endian (Motorola, MM)
[File]          ImageWidth                      : 900
[File]          ImageHeight                     : 600
[File]          EncodingProcess                 : Baseline DCT, Huffman coding
[File]          BitsPerSample                   : 8
[File]          ColorComponents                 : 3
[File]          YCbCrSubSampling                : YCbCr4:2:0 (2 2)
[JFIF]          JFIFVersion                     : 1.01
[JFIF]          ResolutionUnit                  : None
[JFIF]          XResolution                     : 1
[JFIF]          YResolution                     : 1
[IFD0]          ImageDescription                : Foto armada truk PT Tugu Elek
tronik, Semarang, 2024
[IFD0]          Make                            : PT Tugu Elektronik
[IFD0]          Model                           : Arsip Gudang 2024
[IFD0]          Software                        : Arsip Internal
[IFD0]          ModifyDate                      : 2024:01:14 09:00:00
[ExifIFD]       DateTimeOriginal                : 2024:01:14 09:00:00
[Composite]     ImageSize                       : 900x600
[Composite]     Megapixels                      : 0.540

$ strings -n 8 armada_truk_2024.jpg | head -6
Foto armada truk PT Tugu Elektronik, Semarang, 2024
PT Tugu Elektronik
Arsip Gudang 2024
Arsip Internal
```

```text
2024:01:14 09:00:00
2024:01:14 09:00:00

$ exiftool -s3 -ImageDescription armada_truk_2024.jpg | base64 -d > /dev/null;
echo "status keluar base64 -d: $?"
status keluar base64 -d: 1
base64: invalid input

$ echo "jumlah tag GPS: $(exiftool -s -gps:all armada_truk_2024.jpg | wc -l)"
jumlah tag GPS: 0

$ tail -c 2 armada_truk_2024.jpg | xxd
00000000: ffd9                                     ..

$ binwalk armada_truk_2024.jpg | grep -E '^(DECIMAL|[0-9]+ )'
DECIMAL       HEXADECIMAL     DESCRIPTION
0             0x0             JPEG image data, JFIF standard 1.01
30            0x1E            TIFF image data, big-endian, offset of first imag
e directory: 8

$ steghide info -p '' armada_truk_2024.jpg
"armada_truk_2024.jpg":
format: jpeg
capacity: 1.5 KB
steghide: could not extract any data with that passphrase!
```

\[B-6\]  surat\_jalan\_logistik.csv: isi utuh

File sumber

```text
surat_jalan_logistik.csv (1 571 byte)
```

Cara memperoleh

file, wc -l, hitung karakter CR, lalu grep -n '' (nomor = nomor baris file).

Klaim yang dibuktikan CSV berisi 1 header + 18 baris data, teks ASCII murni tanpa karakter tersembunyi. Baris 11 adalah pengiriman arsip cadangan

yang disebut email; baris 6–10 dan 16 adalah baris-baris mirip yang menjadi pengecoh.

```text
$ file kerja/surat_jalan_logistik.csv; wc -l kerja/surat_jalan_logistik.csv; echo "jumlah CR (\\r): $(grep -c $'\r' kerja/surat_jala
n_logistik.csv)"
kerja/surat_jalan_logistik.csv: CSV ASCII text
19 kerja/surat_jalan_logistik.csv
jumlah CR (\r): 0

$ grep -n '' kerja/surat_jalan_logistik.csv
1:Tanggal,Kode_Rute,Nomor_Kontainer,Keterangan,Asal,Tujuan
2:2024-01-05,TRK-871-SMG,CG-5501-AA,Pengiriman Barang Umum,Semarang,Jakarta
3:2024-01-08,TRK-882-PLT,CG-8801-PL,Pengiriman Peralatan Kantor,Semarang,Semarang
4:2024-01-10,TRK-903-JTG,CG-6102-BB,Pengiriman Barang Umum,Semarang,Solo
5:2024-01-12,TRK-871-SMG,CG-5503-CC,Pengiriman Dokumen Internal,Semarang,Jakarta
6:2024-01-14,TRK-990-ARG,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
7:2024-01-14,TRK-990-TGF,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
8:2024-01-14,TRK-990-TGE,CG-7721-XJ,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
9:2024-01-15,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
10:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Reguler,Semarang,Semarang
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
12:2024-01-16,TRK-871-SMG,CG-5504-DD,Pengiriman Barang Umum,Semarang,Jakarta
13:2024-01-18,TRK-903-JTG,CG-6105-EE,Pengiriman Peralatan Kantor,Semarang,Solo
14:2024-01-21,TRK-882-PLT,CG-8801-PL,Pengiriman Peralatan Kantor,Semarang,Semarang
15:2024-01-22,TRK-871-SMG,CG-5506-FF,Pengiriman Dokumen Internal,Semarang,Jakarta
16:2024-01-25,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan,Semarang,Semarang
17:2024-01-28,TRK-903-JTG,CG-6108-GG,Pengiriman Barang Umum,Semarang,Solo
18:2024-02-02,TRK-871-SMG,CG-5509-HH,Pengiriman Barang Umum,Semarang,Jakarta
19:2024-02-05,TRK-882-PLT,CG-8812-II,Pengiriman Peralatan Kantor,Semarang,Semarang
```

### \[B-7\]  Penyaringan bertahap dan matriks pencocokan K1–K4 atas 18 baris CSV

File sumber

surat\_jalan\_logistik.csv × kalimat email baris 17–18 (B-3)

Cara memperoleh

Kunci hanya diturunkan dari kalimat email: “Dokumen arsip cadangan dipindahkan tanggal 14 Januari 2024 menggunakan kontainer CG-7721-XK melalui rute TRK-990-TGE.” Kunci diterapkan bertahap dengan grep (pembanding persis, bukan kemiripan), lalu dirangkum dalam matriks. Label “(Confidential)” tidak dipakai sebagai kunci agar tidak menambah asumsi.

Klaim yang dibuktikan Penyaringan menyempit dari 5 → 3 → 2 → 1 baris (baris 11). Semua baris mirip lainnya gugur pada minimal satu kunci.

(1) Penyaringan bertahap K1 → K1+K2 → K1+K2+K3 → K1–K4, lalu seluruh keluarga baris TRK-990/CG-7721 dan baris pengecualian email:

```text
$ grep -n '^2024-01-14,' kerja/surat_jalan_logistik.csv
6:2024-01-14,TRK-990-ARG,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
7:2024-01-14,TRK-990-TGF,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
8:2024-01-14,TRK-990-TGE,CG-7721-XJ,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
10:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Reguler,Semarang,Semarang
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang

$ grep -n '^2024-01-14,TRK-990-TGE,' kerja/surat_jalan_logistik.csv
8:2024-01-14,TRK-990-TGE,CG-7721-XJ,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
10:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Reguler,Semarang,Semarang
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang

$ grep -n '^2024-01-14,TRK-990-TGE,CG-7721-XK,' kerja/surat_jalan_logistik.csv
10:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Reguler,Semarang,Semarang
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
```

```text
$ grep -n '^2024-01-14,TRK-990-TGE,CG-7721-XK,.*Arsip Cadangan' kerja/surat_jalan_logistik.csv
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang

$ grep -n -E 'TRK-990|CG-7721' kerja/surat_jalan_logistik.csv
6:2024-01-14,TRK-990-ARG,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
7:2024-01-14,TRK-990-TGF,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
8:2024-01-14,TRK-990-TGE,CG-7721-XJ,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
9:2024-01-15,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
10:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Reguler,Semarang,Semarang
11:2024-01-14,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan (Confidential),Semarang,Semarang
16:2024-01-25,TRK-990-TGE,CG-7721-XK,Pengiriman Dokumen Arsip Cadangan,Semarang,Semarang

$ grep -n 'CG-8801-PL' kerja/surat_jalan_logistik.csv
3:2024-01-08,TRK-882-PLT,CG-8801-PL,Pengiriman Peralatan Kantor,Semarang,Semarang
14:2024-01-21,TRK-882-PLT,CG-8801-PL,Pengiriman Peralatan Kantor,Semarang,Semarang
```

(2) Matriks lengkap 18 baris:

| Baris | Tanggal | Kode Rute<br>\_ | Kontainer | Keterangan | K1 | K2 | K3 | K4 | Skor | Putusan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2024-01-05 | TRK-871-SMG | CG-5501-AA | Pengiriman Barang Umum | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 3 | 2024-01-08 | TRK-882-PLT | CG-8801-PL | Pengiriman Peralatan Kantor | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 4 | 2024-01-10 | TRK-903-JTG | CG-6102-BB | Pengiriman Barang Umum | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 5 | 2024-01-12 | TRK-871-SMG | CG-5503-CC | Pengiriman Dokumen Internal | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 6 | 2024-01-14 | TRK-990-ARG | CG-7721-XK | Pengiriman Dokumen Arsip Cadangan<br>(Confidential) | ✔ | ✘ | ✔ | ✔ | 3/4 | Pengecoh (gagal: K2) |
| 7 | 2024-01-14 | TRK-990-TGF | CG-7721-XK | Pengiriman Dokumen Arsip Cadangan<br>(Confidential) | ✔ | ✘ | ✔ | ✔ | 3/4 | Pengecoh (gagal: K2) |
| 8 | 2024-01-14 | TRK-990-TGE | CG-7721-XJ | Pengiriman Dokumen Arsip Cadangan<br>(Confidential) | ✔ | ✔ | ✘ | ✔ | 3/4 | Pengecoh (gagal: K3) |
| 9 | 2024-01-15 | TRK-990-TGE | CG-7721-XK | Pengiriman Dokumen Arsip Cadangan<br>(Confidential) | ✘ | ✔ | ✔ | ✔ | 3/4 | Pengecoh (gagal: K1) |
| 10 | 2024-01-14 | TRK-990-TGE | CG-7721-XK | Pengiriman Dokumen Arsip Reguler | ✔ | ✔ | ✔ | ✘ | 3/4 | Pengecoh (gagal: K4) |
| 11 | 2024-01-14 | TRK-990-TGE | CG-7721-XK | Pengiriman Dokumen Arsip Cadangan<br>(Confidential) | ✔ | ✔ | ✔ | ✔ | 4/4 | COCOK PENUH — DIPILIH |
| 12 | 2024-01-16 | TRK-871-SMG | CG-5504-DD | Pengiriman Barang Umum | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 13 | 2024-01-18 | TRK-903-JTG | CG-6105-EE | Pengiriman Peralatan Kantor | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 14 | 2024-01-21 | TRK-882-PLT | CG-8801-PL | Pengiriman Peralatan Kantor | ✘ | ✘ | ✘ | ✘ | 0/4 | Dikecualikan tegas oleh email<br>(b.23–25) |
| 15 | 2024-01-22 | TRK-871-SMG | CG-5506-FF | Pengiriman Dokumen Internal | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 16 | 2024-01-25 | TRK-990-TGE | CG-7721-XK | Pengiriman Dokumen Arsip Cadangan | ✘ | ✔ | ✔ | ✔ | 3/4 | Pengecoh (gagal: K1) |
| 17 | 2024-01-28 | TRK-903-JTG | CG-6108-GG | Pengiriman Barang Umum | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 18 | 2024-02-02 | TRK-871-SMG | CG-5509-HH | Pengiriman Barang Umum | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |
| 19 | 2024-02-05 | TRK-882-PLT | CG-8812-II | Pengiriman Peralatan Kantor | ✘ | ✘ | ✘ | ✘ | 0/4 | Tidak relevan |

K1 = Tanggal 2024-01-14 · K2 = Rute TRK-990-TGE · K3 = Kontainer CG-7721-XK · K4 = Keterangan memuat “Arsip Cadangan”. Asal→Tujuan baris 11: Semarang→Semarang, sesuai lintasan TRK-990-TGE “Semarang - Gudang Arsip” di PDF (B-2).

### \[B-8\]  Konversi format koordinat titik gudang

File sumber

Nilai hasil dekode B-4 (-6.98250, 110.40910)

Cara memperoleh

Aritmetika biasa: menit = bagian desimal × 60; detik = bagian desimal menit × 60. Hasilnya dihitung ulang dengan awk tanpa peta atau layanan luar.

Klaim yang dibuktikan Titik yang sama dalam beberapa format yang dapat dikonversi ulang oleh juri.

```text
$ echo '-6.98250 110.40910' | awk '{for(i=1;i<=2;i++){v=($i<0)?-$i:$i; d=int(v); m=(v-d)*60; s=(m-int(m))*60; printf "%-7s %9.5f  =
%d° %02d′ %05.2f″  =  %d° %07.4f′\n", (i==1?"lintang":"bujur"), $i, d, int(m), s, d, m}}'
lintang  -6.98250  =  6° 58′ 57.00″  =  6° 58.9500′
bujur   110.40910  =  110° 24′ 32.76″  =  110° 24.5460′
```

| Format / sistem | Nilai |
| --- | --- |
| Derajat desimal (DD), lintang, bujur — WGS84 (format utama laporan) | -6.98250, 110.40910 |
| Derajat-menit-detik (DMS) | 6°58′57.00″ S (LS), 110°24′32.76″ E (BT) |
| Derajat-menit desimal (DDM) | 6°58.9500′ S, 110°24.5460′ E |
| Mengapa urutannya lintang, bujur dan tanda minus dipertahankan: string hasil dekode ditulis “-6.98250, 110.40910”. Jika dibalik, lintang<br>menjadi 110.4°, padahal nilai lintang hanya boleh antara −90° dan +90°, sehingga urutan sebaliknya mustahil. Tanda minus tidak diubah (minus<br>berarti Lintang Selatan). Datum tidak tertulis eksplisit di string; kami memakai WGS84 karena itu konvensi baku koordinat GPS/EXIF. Perhitungan:<br>0.98250° × 60 = 58.95′, lalu 0.95′ × 60 = 57.00″; 0.40910° × 60 = 24.546′, lalu 0.546′ × 60 = 32.76″. |  |

### \[B-9\]  Tabel eliminasi kandidat pengecoh (lengkap)

File sumber

Ketiga file ZIP (rujukan per baris)

Cara memperoleh

Setiap entitas yang muncul di arsip didaftar, lalu diuji terhadap bukti B-1 s.d. B-7.

Klaim yang dibuktikan Setiap kandidat selain jawaban akhir gugur karena alasan berbasis bukti.

|  |  |  |  |
| --- | --- | --- | --- |
| Kategori | Kandidat | Tempat muncul di arsip | Alasan penolakan / penerimaan |
| Pelaku | Baskoro Adi —<br>DITERIMA | PDF obj 6 (/Author revisi 0) | Pembuat asli dokumen. Identitasnya ditimpa oleh revisi 1 yang tidak<br>mengubah konten, bertanggal mundur, dan berisi Producer palsu. Tidak<br>tercantum di daftar resmi tim (B-2). Ini satu-satunya identitas di arsip<br>yang sengaja disembunyikan. (B-1) |
| Pelaku | Raka Pratama (Kepala<br>Keuangan) | PDF Bagian 2; PDF obj 9<br>(/Author revisi 1) | Atribusinya hasil penimpaan susulan (B-1 butir i–iii). Kalimat “versi yang<br>berlaku adalah revisi terakhir” (PDF Bagian 5) mengatur versi resmi,<br>bukan siapa pembuat aslinya, dan revisi terakhir tidak mengubah isi apa<br>pun. Namanya justru dipakai sebagai kedok. |
| Pelaku | Dewi Lestari (Staf<br>Keuangan) | Email From, tanda tangan;<br>PDF Bagian 2 | Mengirim catatan internal ke rekan internal (.internal → .internal) tanpa<br>penyamaran. Seluruh datanya terverifikasi benar oleh CSV (b.11, b.14)<br>dan PDF (tabel rute). Anomali peran (PDF menyebut “staf operasional”)<br>dicatat, tetapi tidak menunjukkan pembocoran. |
| Pelaku | Andi Wijaya (Staf<br>Keuangan) | Email To; PDF Bagian 2 | Hanya penerima pasif. Tidak ada artefak yang ia tulis atau ubah. |
| Pelaku | Sari Nugroho, Budi<br>Santoso (Staf<br>Operasional) | PDF Bagian 2 saja | Tidak punya jejak di metadata PDF, header email, EXIF, maupun CSV. |
| Titik | -6.98250, 110.40910 —<br>DITERIMA | EXIF ImageDescription<br>(Base64) foto gudang | Ditunjuk email (“Foto gudang arsip ada di antara lampiran”). Teks<br>gambar “GUDANG ARSIP / Semarang”. Tanggal foto = tanggal<br>pengiriman. (B-4) |
| Titik | Foto armada truk | Email lampiran 2 | Deskripsi berupa teks biasa, tanpa koordinat dan tanpa tag GPS. (B-5) |
| Titik | Tag GPS EXIF / data<br>tersembunyi | Kedua JPEG | Tag GPS tidak ada, file berakhir tepat di EOI (ffd9), binwalk/steghide<br>negatif. (B-4, B-5) |
| Titik | “Semarang” sebagai teks | PDF judul &amp; Bagian 3; subjek<br>email; CSV Asal/Tujuan | Hanya menyebut kota, bukan titik yang dapat diverifikasi. Fungsinya<br>menguatkan bahwa titik berada di gudang Semarang, bukan<br>menggantikannya. |
| Titik | 110.40910, -6.98250<br>(dibalik) / 6.98250 (tanpa<br>minus) | Variasi pembacaan | Lintang &gt; 90° mustahil; tanda minus tertulis eksplisit di hasil dekode. (B-<br>8) |
| Pengiriman | Baris 11 — DITERIMA | CSV | Satu-satunya yang memenuhi K1–K4. (B-7) |
| Pengiriman | Baris 6 (TRK-990-ARG), 7<br>(TRK-990-TGF) | CSV | Gagal K2: kode rute berbeda dari TRK-990-TGE. |
| Pengiriman | Baris 8 (CG-7721-XJ) | CSV | Gagal K3: kontainer XJ ≠ XK. |
| Pengiriman | Baris 9 (2024-01-15) | CSV | Gagal K1: tanggal 15 ≠ 14 Januari. |
| Pengiriman | Baris 10 (“Arsip Reguler”) | CSV | Gagal K4: email menyebut arsip cadangan, bukan reguler. |
| Pengiriman | Baris 16 (2024-01-25) | CSV | Gagal K1 (25 ≠ 14 Januari) dan tanpa label Confidential. |
| Pengiriman | Baris 14 (2024-01-21,<br>TRK-882-PLT, CG-8801-<br>PL) | CSV; email b.23–25 | Dikecualikan tegas oleh email: “pengiriman itu bukan arsip cadangan”.<br>Keterangan: Peralatan Kantor. |
| Pengiriman | Baris 3, 19 (TRK-882-<br>PLT); 2, 4, 5, 12, 13, 15,<br>17, 18 | CSV | Skor 0/4: rute, kontainer, dan tanggal berbeda semua. |

### \[B-10\]  Matriks korelasi lintas-file dan garis waktu

File sumber

Ketiga file ZIP (rujukan per sel)

Cara memperoleh

Setiap atribut kunci ditelusuri ke lokasinya di masing-masing file.

Klaim yang dibuktikan Ketiga temuan saling mengunci melalui atribut yang identik, sehingga membentuk satu rantai bukti.

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| Atribut | laporan keuangan 2024.pdf<br>\_ \_ | korespondensi internal.eml<br>\_ | gudang arsip semarang.jpg<br>\_ \_ | surat jalan logistik.csv<br>\_ \_<br>b.11 |
| TRK-990-TGE | Tabel Bagian 4: “TRK-990-<br>TGE — Semarang - Gudang<br>Arsip” (B-2) | Baris 18 (B-3) | — | Kolom Kode Rute<br>\_ |
| 14 Jan 2024 | — | Baris 17 “14 Januari 2024” | DateTimeOriginal 2024:01:14<br>09:00:00 (B-4) | Kolom Tanggal 2024-01-<br>14 |
| CG-7721-XK | — | Baris 17–18 | — | Kolom Nomor Kontainer<br>\_ |
| Arsip cadangan | Bagian 3: arsip dokumen<br>“dipindahkan dengan<br>pengiriman internal” | Baris 17 “Dokumen arsip<br>cadangan” | Model “Arsip Gudang 2024” | “Pengiriman Dokumen<br>Arsip Cadangan<br>(Confidential)” |

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| Gudang arsip, Semarang | Bagian 3 “gudang arsip di<br>Semarang”; tabel “Gudang<br>Arsip” | Subjek; baris 14–15, 20 | Teks gambar + koordinat | Asal/Tujuan<br>Semarang→Semarang |
| Identitas | Revisi 0: Baskoro Adi →<br>revisi 1: Raka Pratama (B-1) | From Dewi Lestari, To Andi<br>Wijaya | Tidak ada Artist/Author | Tidak ada kolom nama |

| Waktu (sesuai arsip) | Peristiwa | Bukti |
| --- | --- | --- |
| 2024-01-14 09:00:00 | Foto gudang arsip dan armada diambil (EXIF DateTimeOriginal) | B-4, B-5 |
| 2024-01-14 | Pengiriman arsip cadangan CG-7721-XK via TRK-990-TGE (Confidential) | B-3, B-6 |
| 2024-01-21 | Pengiriman peralatan kantor CG-8801-PL via TRK-882-PLT (bukan arsip) | B-3, B-6 |
| 2024-02-20 09:30 +07 | Email Dewi Lestari → Andi Wijaya mencatat pemindahan dan melampirkan foto | B-3 |
| 2025-01-15 / 2025-02-01<br>(diklaim) | Tanggal yang dideklarasikan revisi 1 PDF (Author “Raka Pratama”). Tidak dapat dipercaya<br>karena bertentangan dengan urutan byte. | B-1 |
| 2026-11-03 05:49:15 +07 | Tanggal revisi 0 PDF (Author “Baskoro Adi”), selaras dengan stempel entri ZIP 2026-11-03<br>05:49. Revisi 1 ditempel sesudahnya. | B-0, B-1 |

### \[B-11\]  Langkah reproduksi lengkap

File sumber

```text
dossier_tugu_elektronik.zip
```

Cara memperoleh

Perintah shell standar (coreutils, grep, sed, poppler-utils, exiftool). Tidak memerlukan skrip khusus. Seluruh perintah sudah dijalankan ulang oleh tim pada salinan bersih, dan keluarannya ada di B-0 s.d. B-8.

Klaim yang dibuktikan Juri yang membuka file yang sama akan memperoleh bukti dan kesimpulan yang sama, langkah demi langkah.

```text
# 0) Integritas — harus d83159e9ec4ea6b0a325ffcbc2f6cd7961193e0fbcfead1959d8218e879233ca
sha256sum dossier_tugu_elektronik.zip
unzip -v dossier_tugu_elektronik.zip
unzip -q dossier_tugu_elektronik.zip -d kerja && sha256sum kerja/*

# 1) PDF — dua revisi, Author asli vs. Author tertimpa                         [B-1, B-2]
grep -a -n -E '%%EOF|startxref|/Prev|/Author|^xref' kerja/laporan_keuangan_2024.pdf
cat -n kerja/laporan_keuangan_2024.pdf | sed -n '33,38p;51,85p'
pdfinfo -isodates kerja/laporan_keuangan_2024.pdf               # Author: Raka Pratama (permukaan)
head -c 3358 kerja/laporan_keuangan_2024.pdf > rev0.pdf
pdfinfo -isodates rev0.pdf                                      # Author: Baskoro Adi (asli)
pdftotext -layout kerja/laporan_keuangan_2024.pdf -             # TRK-990-TGE = Semarang - Gudang Arsip

# 2) Email — badan email & lampiran (tanpa perangkat lunak khusus)             [B-3, B-4, B-5]
grep -n -E '^--=|^Content-' kerja/korespondensi_internal.eml
sed -n '12,32p' kerja/korespondensi_internal.eml | sed -e ':a' -e '/=$/{N;s/=\n//;ba' -e '}' -e 's/=E2=80=94/—/g'
sed -n '40,744p'   kerja/korespondensi_internal.eml | base64 -d > gudang_arsip_semarang.jpg
sed -n '752,1412p' kerja/korespondensi_internal.eml | base64 -d > armada_truk_2024.jpg
exiftool -a -G1 -s gudang_arsip_semarang.jpg armada_truk_2024.jpg
exiftool -s3 -ImageDescription gudang_arsip_semarang.jpg | base64 -d   # -6.98250, 110.40910
exiftool -gps:all gudang_arsip_semarang.jpg armada_truk_2024.jpg      # kosong (tidak ada GPS)

# 3) CSV — kunci dari email baris 17–18                                        [B-6, B-7]
grep -n '^2024-01-14,TRK-990-TGE,CG-7721-XK,.*Arsip Cadangan' kerja/surat_jalan_logistik.csv   # hanya baris 11
```

— Akhir lampiran —
