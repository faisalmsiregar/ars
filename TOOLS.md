# Alat, arsitektur, dan cara kembali ke versi lama

Berlaku untuk v18.0. Seluruh aplikasi ada di `index.html`; `sw.js` mengatur pembaruan. Tidak ada server.

## Alat yang dipakai

| Keperluan | Alat | Catatan |
|---|---|---|
| Pencarian | OpenAlex, PubMed, Crossref, Europe PMC, ERIC, DOAJ | tanpa kunci |
| Pencarian | Semantic Scholar | dicoba otomatis, sering menolak permintaan dari browser |
| Pencarian | Scopus Search API | perlu kunci dan hak akses milik pengguna |
| Impor | RIS, BibTeX, CSV, TSV, WoS, NBIB, PubMed XML, EndNote XML, JSON (CSL, OpenAlex) | sumber dan berkas asal dicatat |
| Teks lengkap | PubMed Central; PDF dari pengguna lewat pdf.js 3.11 | PDF pindaian belum terbaca (tanpa OCR) |
| Penulisan dan penilaian | Gemini, Groq, Cohere, Mistral dan lainnya, memakai kunci pengguna | ChatGPT lewat salin dan tempel |
| Gerbang model | OmniRoute dan FreeLLMAPI (MIT), berjalan di perangkat pengguna | dipakai setelah kunci langsung habis kuota; layanan tanpa akun, model tanpa kunci, dan nama samaran disaring |
| Penyuntingan gaya | aturan disadur dari humanizer oleh Siqi Chen (MIT, github.com/blader/humanizer) | sitasi, angka, kutipan, dan kekuatan klaim dibandingkan; bukan alat mengakali detektor AI |
| Riset web | Perplexity lewat akun pengguna (salin-tempel), atau pencarian OmniRoute | setiap DOI diperiksa di Crossref; API Perplexity menolak panggilan dari browser |
| Gambar | mesin SVG sendiri (PRISMA, peta literatur, celah, peta dunia, model) | SVG, PNG, PDF |
| Dokumen | mesin DOCX dan PDF sendiri | |

## Perbaikan referensi

Referensi diperbaiki sebagai data, bukan sebagai kalimat (`js/refs18.js`). Urutan sumber per kolom: Crossref, rekaman OpenAlex asal studi, Europe PMC, lalu data dari peneliti. DOI dari peneliti atau ChatGPT hanya dipasang bila terdaftar di Crossref dengan judul yang sama. Data yang belum tercocokkan diberi tanda. Nama beraksara lain ditulis dengan huruf Latin dan perlu dicek.

## Tidak dipasang

- VOSviewer, Bibliometrix (R), dan Cytoscape adalah program desktop atau R. Peta bibliometrik di ARS dihitung oleh kode sendiri; hasilnya tidak boleh disebut keluaran program tersebut.
- LangGraph, basis data server, dan penyimpanan rahasia di server memerlukan server.

## Kunci

Tidak ada kunci di repositori ini. Karena tidak ada server, kunci yang diisi pengguna tersimpan di penyimpanan browser perangkatnya dan dikirim langsung ke layanan terkait. Siapa pun yang bisa membuka browser itu dapat memakainya. Menyembunyikannya sepenuhnya memerlukan server perantara.

## Gerbang keputusan

Rencana, skrining, inti artikel, simpulan. Berlaku untuk proyek baru dengan cara kerja berpandu; proyek lama tidak berubah. Pada metode selain scoping, SLR, dan naratif, gerbang inti artikel tidak ada. Kode: `js/control15.js` di dalam `index.html`. Riwayatnya ikut di paket unduhan, `audit/researcher_control.json`.

## Kembali ke versi lama

Proyek ada di browser, bukan di repositori, jadi mengembalikan kode tidak menghapus proyek.

- v15.9: commit `506640a`
- v14.4: commit `e30a0c4`
- v13.3: commit `debfc5d`

Gunakan `git revert` atau salin `index.html` dan `sw.js` dari commit itu, lalu naikkan nomor versi di keduanya.
