---
name: "Portal Kampus Poliban"
stitch_project: "portal-kampus-C030325053"
stitch_project_id: "projects/1049782061284258722"
design_system: "Portal Kampus Poliban - Design System"
description: "Sistem desain akademik modern, minimalis, dan terpercaya untuk website resmi Politeknik Negeri Banjarmasin dengan dominasi biru dongker, putih bersih, dan aksen biru muda."
---

# DESIGN.md — Portal Kampus Poliban

Dokumen ini diekstrak dari proyek Stitch **`portal-kampus-C030325053`** (`projects/1049782061284258722`) melalui Stitch MCP, mencakup design system resmi **Portal Kampus Poliban - Design System** serta implementasi komponen pada layar **Beranda** (`1280×3424`) dan **Program Studi** (`1280×2430`).

---

## 1. Overview & Prinsip Desain

Portal Kampus Poliban dirancang untuk mencerminkan identitas **Politeknik Negeri Banjarmasin (Poliban)** sebagai institusi pendidikan vokasi unggulan yang modern, kredibel, dan berorientasi masa depan.

- **Gaya Visual:** Perpaduan **Corporate / Modern** dengan sentuhan **Minimalism** — permukaan putih bersih yang terstruktur, kartu modern dengan bayangan halus, serta sudut membulat yang konsisten.
- **Prinsip HCI & UCD:** Hierarki informasi yang jelas, keterbacaan tinggi, navigasi yang mudah diprediksi, serta ruang napas visual yang lega.
- **Fokus Pengguna:** Aksen biru dongker dan biru muda digunakan untuk menuntun fokus dari navigasi utama menuju panggilan aksi (*CTA*).

---

## 2. Palet Warna (Colors)

Palet warna berakar pada identitas akademik Politeknik Negeri Banjarmasin: biru dongker gelap (*Deep Academic Navy*) sebagai warna otoritas utama, dipadukan dengan biru muda (*Sky Cyan Blue*) untuk elemen interaktif, sorotan, dan penanda aktif, di atas latar putih bersih dan abu-abu sejuk.

### Brand & Semantic Tokens

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `brand-navy` | `#0F2A56` | Warna identitas utama institusi (biru dongker) |
| `brand-sky` | `#0284C7` | Aksen interaktif biru muda |
| `brand-sky-soft` | `#E0F2FE` | Latar lembut aksen biru muda |
| `success` | `#15803D` | Status berhasil / terakreditasi |
| `warning` | `#B45309` | Status peringatan |

### Light Mode Tokens (Default)

| Role / Token | Hex | Penggunaan |
| --- | --- | --- |
| `light-primary` | `#001538` | Tombol CTA utama, tajuk penting, penekanan otoritas |
| `light-on-primary` | `#FFFFFF` | Teks & ikon di atas `light-primary` |
| `light-primary-container` | `#0F2A56` | Hover CTA utama, container header/footer institusi |
| `light-on-primary-container` | `#D8E2FF` | Teks & ikon di atas `light-primary-container` |
| `light-secondary` | `#006398` | Tautan aktif, ikon fitur, CTA sekunder, fokus ring |
| `light-on-secondary` | `#FFFFFF` | Teks & ikon di atas `light-secondary` |
| `light-secondary-container` | `#E7F2FF` | Latar lencana jenjang (D3/D4), hover chip/button outline, latar ikon |
| `light-on-secondary-container` | `#00476E` | Teks & ikon di atas `light-secondary-container` |
| `light-tertiary` | `#2A1000` | Aksen tersier |
| `light-on-tertiary` | `#FFFFFF` | Teks di atas `light-tertiary` |
| `light-tertiary-container` | `#492000` | Container tersier |
| `light-on-tertiary-container` | `#C3845A` | Teks di atas `light-tertiary-container` |
| `light-error` | `#BA1A1A` | Status kesalahan / validasi gagal |
| `light-on-error` | `#FFFFFF` | Teks di atas `light-error` |
| `light-error-container` | `#FFDAD6` | Latar pesan kesalahan |
| `light-on-error-container` | `#93000A` | Teks di atas `light-error-container` |
| `light-background` | `#FAF9FD` | Latar utama halaman |
| `light-on-background` | `#1A1B1F` | Teks utama di atas latar |
| `light-surface` | `#FAF9FD` | Permukaan dasar (`<body>`) |
| `light-surface-dim` | `#DBD9DE` | Permukaan redup |
| `light-surface-bright` | `#FFFFFF` | Permukaan terang |
| `light-surface-container-lowest` | `#FFFFFF` | Kartu utama, sticky header, searchbar, tombol outline |
| `light-surface-container-low` | `#F4F3F7` | Permukaan container rendah |
| `light-surface-container` | `#EFEDF2` | Permukaan container standar |
| `light-surface-container-high` | `#E9E7EC` | Placeholder media / tombol disabled |
| `light-surface-container-highest` | `#E3E2E6` | Permukaan container tingkat tertinggi |
| `light-on-surface` | `#1A1B1F` | Teks utama pada permukaan |
| `light-surface-variant` | `#E1E2EC` | Variasi permukaan |
| `light-on-surface-variant` | `#44474F` | Teks sekunder / deskripsi / breadcrumb |
| `light-outline` | `#747780` | Placeholder input, separator breadcrumb, teks disabled |
| `light-outline-variant` | `#C4C6D0` | Garis tepi (border) kartu, header, footer, input, dan divider |
| `light-inverse-surface` | `#2F3034` | Permukaan inversi |
| `light-inverse-on-surface` | `#F2F0F4` | Teks pada permukaan inversi |
| `light-inverse-primary` | `#AFC6FC` | Aksen primer pada permukaan inversi |

### Dark Mode Tokens (`darkMode: 'class'`)

| Role / Token | Hex |
| --- | --- |
| `dark-primary` | `#AFC6FC` |
| `dark-on-primary` | `#162F5B` |
| `dark-primary-container` | `#0F2A56` |
| `dark-on-primary-container` | `#D8E2FF` |
| `dark-secondary` | `#93CCFF` |
| `dark-on-secondary` | `#003351` |
| `dark-secondary-container` | `#3198DC` |
| `dark-on-secondary-container` | `#001221` |
| `dark-tertiary` | `#FEB789` |
| `dark-on-tertiary` | `#4F2503` |
| `dark-tertiary-container` | `#492000` |
| `dark-on-tertiary-container` | `#C3845A` |
| `dark-error` | `#FFB4AB` |
| `dark-on-error` | `#690005` |
| `dark-error-container` | `#93000A` |
| `dark-on-error-container` | `#FFDAD6` |
| `dark-background` / `dark-surface` / `dark-surface-dim` | `#121316` |
| `dark-on-background` / `dark-on-surface` | `#E3E2E6` |
| `dark-surface-bright` | `#38393D` |
| `dark-surface-container-lowest` | `#0D0E11` |
| `dark-surface-container-low` | `#1A1B1F` |
| `dark-surface-container` | `#1F1F23` |
| `dark-surface-container-high` | `#292A2D` |
| `dark-surface-container-highest` | `#343538` |
| `dark-surface-variant` / `dark-outline-variant` | `#44474F` |
| `dark-on-surface-variant` | `#C4C6D0` |
| `dark-outline` | `#8E909A` |
| `dark-inverse-surface` | `#E3E2E6` |
| `dark-inverse-on-surface` | `#2F3034` |
| `dark-inverse-primary` | `#475E8D` |

---

## 3. Tipografi (Typography)

### Keluarga Font (`fontFamily`)

- **Display & Headline (`font-display`, `font-headline`):** `"Mulish", sans-serif` (weights: `600`, `700`, `800`) — geometris, tegas, namun ramah untuk judul utama.
- **Title, Body & Label (`font-title`, `font-body`, `font-label`):** `"Instrument Sans", sans-serif` (weights: `400`, `500`, `600`, `700`) — keterbacaan optimal untuk paragraf, label navigasi, dan kontrol antarmuka.
- **Monospace (`font-mono`):** `"Source Code Pro", monospace` (weight: `500`) — untuk kode program studi dan angka statistik bila diperlukan (gunakan `tabular-nums` pada angka statistik).
- **Ikon:** `Material Symbols Outlined` (`wght,FILL@100..700,0..1`).

### Skala Tipografi

| Token | Font Family | Size | Weight | Line Height | Letter Spacing | Penggunaan |
| --- | --- | --- | --- | --- | --- | --- |
| `display-lg` | Mulish | `48px` | `800` | `56px` | `-0.75px` | Hero title desktop |
| `display-lg-mobile` | Mulish | `32px` | `800` | `40px` | `-0.5px` | Hero title mobile |
| `display-md` | Mulish | `36px` | `700` | `44px` | `-0.5px` | Angka statistik utama / display sedang |
| `display-md-mobile` | Mulish | `28px` | `700` | `36px` | `-0.25px` | Display sedang mobile |
| `headline-lg` | Mulish | `32px` | `700` | `40px` | `-0.25px` | Judul seksi utama |
| `headline-md` | Mulish | `24px` | `700` | `32px` | `-0.15px` | Sub-judul seksi / ukuran ikon header kartu |
| `title-lg` | Instrument Sans | `20px` | `600` | `28px` | `0px` | Judul kartu (program studi, berita) |
| `title-md` | Instrument Sans | `16px` | `600` | `24px` | `0px` | Sub-judul kartu / tautan padat |
| `body-lg` | Instrument Sans | `18px` | `400` | `28px` | `0px` | Paragraf pengantar (lead text) |
| `body-md` | Instrument Sans | `16px` | `400` | `24px` | `0px` | Paragraf isi standar |
| `body-sm` | Instrument Sans | `14px` | `400` | `20px` | `0px` | Teks deskripsi ringkas, breadcrumb, metadata |
| `label-lg` | Instrument Sans | `15px` | `600` | `20px` | `0.1px` | Teks tombol CTA & tautan aksi kartu |
| `label-md` | Instrument Sans | `13px` | `600` | `18px` | `0.2px` | Chip filter, tombol pencarian, label menengah |
| `label-sm` | Instrument Sans | `12px` | `500` | `16px` | `0.3px` | Badge kategori, tanggal artikel, label kecil |
| `mono-md` | Source Code Pro | `14px` | `500` | `20px` | `0px` | Kode program studi / data tabular |

---

## 4. Layout, Spacing, Shape & Motion

### Sistem Grid & Breakpoint

Tata letak menggunakan **Fixed-Max-Width Grid** berpusat (`max-w-7xl` / `1280px`):
- **Desktop (`>= 1024px`):** Grid 12 kolom, celah antar kartu `24px` (`gutter-lg`), padding kontainer horizontal `32px` (`page-margin`), jarak antar seksi `64px` (`section`) hingga `80px`.
- **Tablet & Mobile (`< 1024px`):** Grid menyusut menjadi 2 kolom (tablet) dan 1 kolom (mobile), navigasi utama beralih ke menu ringkas, dan jarak seksi dipadatkan menjadi `48px`.

### Token Spacing (Basis kelipatan `4px` / `8px`)

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `gutter-xs` | `4px` | Jarak mikro antar elemen terkait erat |
| `gutter-sm` | `8px` | Celah ikon dan label tombol (`gap-2`) |
| `gutter-md` | `16px` | Celah antar item dalam grup komponen (`gap-4`) |
| `gutter-lg` | `24px` | Celah antar kartu dalam grid (`gap-6`) & padding kartu (`p-6`) |
| `gutter-xl` | `32px` | Jarak internal blok besar |
| `page-margin` | `32px` | Padding kontainer horizontal desktop |
| `section` | `64px` | Jarak vertikal antar seksi halaman |

### Elevation & Depth

- **Tonal Layers:** Perbedaan halus antara `light-surface` (`#FAF9FD`) dan `light-surface-container-lowest` (`#FFFFFF`).
- **Ambient Shadows:** Bayangan lembut bernuansa netral-kebiruan (`rgba(15, 42, 86, 0.06)` / Tailwind `shadow-sm` ke `shadow-md` saat hover) disertai garis tepi tipis `border-light-outline-variant`.
- **Sticky Header:** Latar putih solid (`bg-light-surface-container-lowest`) dengan `sticky top-0 z-50`, garis bawah `border-b border-light-outline-variant`, dan `shadow-sm`.

### Shapes (Border Radius)

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `sm` | `4px` | Sudut aksen kecil |
| `DEFAULT` (`rounded`) | `8px` | Tombol (primary, secondary, icon, submit search) |
| `md` | `12px` | Kolom pencarian (`searchbar`), kotak ikon dalam kartu |
| `lg` | `16px` | Kartu program studi, kartu berita, kartu statistik |
| `xl` | `24px` | Kontainer/panel hero besar |
| `full` | `9999px` | Badge jenjang pendidikan, filter chip, input chip |

### Motion & Micro-interaction

| Token | Duration | Delay | Timing Function | Penggunaan |
| --- | --- | --- | --- | --- |
| `state-change` | `150ms` | `0ms` | `ease-out` | Hover tombol, fokus input, perubahan filter/warna |
| `surface-enter` | `250ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | Kemunculan permukaan / dropdown saran |
| `surface-exit` | `150ms` | `0ms` | `cubic-bezier(0.3, 0, 1, 1)` | Penutupan permukaan / dropdown |

**Aturan Gerakan:**
- Elevasi hover kartu hanya menganimasikan `transform` (`-translate-y-0.5`), bayangan, dan warna border — tidak mengubah dimensi tata letak.
- Wajib menghormati `prefers-reduced-motion` dan menghindari animasi *looping* dekoratif.

---

## 5. Aturan Konten & Bahasa (Voice & Content Strategy)

- **Bahasa:** Bahasa Indonesia baku yang profesional, hangat, dan informatif (*academic & welcoming*); hindari jargon pemasaran berlebihan.
- **Kapitalisasi:** *Sentence case* untuk paragraf/deskripsi; *Title Case* untuk nama program studi, judul berita, dan item navigasi utama.
- **Label CTA:** Gunakan kata kerja yang jelas tujuannya (`"Jelajahi Kampus"`, `"Pendaftaran Mahasiswa Baru"`, `"Lihat Detail"`, `"Selengkapnya"`).
- **Format Angka & Tanggal:** Pemisah ribuan menggunakan titik (contoh: `5.240+`, `240+`) dan format tanggal lengkap Indonesia (contoh: `18 November 2026`).

---

## 6. Aturan Komponen (Component Rules)

Seluruh komponen mengikuti token warna `light-*` (dan `dark-*` untuk dark mode), aksesibilitas semantik (ARIA label, `focus-visible:ring-2 focus-visible:ring-light-secondary`), serta durasi transisi `duration-state-change`.

### A. Navigation Shell (Header & Footer)
- **Sticky Header:** Menggunakan `<header class="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-sm">`.
- **Footer Institusi:** Menggunakan `<footer class="bg-light-primary-container text-light-on-primary border-t border-light-outline-variant">` dengan dominasi biru dongker (`#0F2A56`).

### B. Breadcrumb (`breadcrumb`)
- Menggunakan elemen `<nav aria-label="Breadcrumb">` dan `<ol>` dengan tipografi `font-body text-body-sm text-light-on-surface-variant`.
- Item aktif ditandai `aria-current="page"` dengan warna `text-light-primary font-semibold`.
- **Varian:**
  1. `breadcrumb-standard`: Pemisah menggunakan karakter `/` berwarna `text-light-outline`.
  2. `breadcrumb-with-icon`: Item awal memiliki ikon `home` (`text-light-secondary`) dan pemisah menggunakan ikon `chevron_right` (`text-light-outline`).

### C. Button (`button`)
- Semua tombol interaktif wajib memiliki state fokus `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2` dan `rounded` (`8px`).
- **Varian:**
  1. `button-primary`: `px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm` (`label-lg`).
  2. `button-secondary` (Outline): `px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container hover:border-light-secondary`.
  3. `button-primary-disabled`: `px-6 py-3 rounded bg-light-surface-container-high text-light-outline cursor-not-allowed` dengan atribut `disabled`.
  4. `button-icon`: Tombol persegi `w-10 h-10 rounded` dengan border `border-light-outline-variant`, `aria-label` wajib diisi, hover `bg-light-secondary-container text-light-secondary`.
  5. `button-with-icon`: `px-5 py-2.5 rounded bg-light-secondary text-light-on-secondary hover:bg-light-primary` dengan celah `gap-2` dan ikon `arrow_forward`.

### D. Card (`card`)
- Semua kartu menggunakan latar `bg-light-surface-container-lowest`, radius `rounded-lg` (`16px`), `border border-light-outline-variant`, `shadow-sm`, dan padding konten `p-6`.
- **Varian:**
  1. `card-elevated` (Statistik/Info): Menggunakan `<article>` dengan `flex flex-col gap-3`, ikon container `w-11 h-11 rounded-md bg-light-secondary-container text-light-secondary`, serta angka `display-md` dengan `tabular-nums`.
  2. `card-action` (Program Studi): Menggunakan `<article>` dengan `flex flex-col justify-between gap-5 h-full`, `hover:shadow-md hover:border-light-secondary`. Header memuat kotak ikon `w-12 h-12 rounded-md` dan lencana jenjang `rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-sm`. Footer dipisah garis `pt-4 border-t border-light-outline-variant` berisi tautan aksi `Lihat Detail`.
  3. `card-interactive` (Berita/Artikel): Dibungkus `<a class="group ... overflow-hidden flex flex-col h-full">` dengan thumbnail `w-full h-48 bg-light-surface-container-high`, label tanggal `text-label-sm text-light-secondary`, dan judul `group-hover:text-light-secondary`.
  4. `card-interactive-2` (Panel Aksi): `<div role="button" tabindex="0">` dengan `hover:border-light-secondary` dan `focus-visible:ring-2 focus-visible:ring-light-secondary`.

### E. Chip (`chip`)
- Selalu berbentuk kapsul penuh (`rounded-full`) dengan teks `font-label text-label-md`.
- **Varian:**
  1. `chip-filter-active`: `aria-pressed="true"`, `px-4 py-2 rounded-full bg-light-primary text-light-on-primary`.
  2. `chip-action` (Filter non-aktif): `aria-pressed="false"`, `px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:border-light-secondary hover:text-light-on-secondary-container`.
  3. `chip-input` (Tag terpilih): `px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container` dengan tombol hapus (`close`) ber-`aria-label` deskriptif.
  4. `chip-with-icon`: `px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-secondary border border-light-outline-variant hover:bg-light-secondary-container` dengan ikon di kiri (`gap-1.5`).

### F. Searchbar (`searchbar`)
- Menggunakan `<form role="search" class="max-w-xl ...">` dengan `bg-light-surface-container-lowest rounded-md border border-light-outline-variant`.
- Input teks memakai `font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:ring-0` dan ikon `search` di sisi kiri (`pl-4`).
- **Varian:**
  1. `searchbar-standard`: Fokus wrapper memakai `focus-within:border-light-secondary focus-within:ring-2 focus-within:ring-light-secondary-container`, dan tombol submit `Cari` diposisikan di kanan (`absolute right-1.5 rounded bg-light-primary text-light-on-primary px-4 py-2`).
  2. `searchbar-with-suggestions`: Input dilengkapi atribut combobox (`role="combobox"`, `aria-expanded`, `aria-autocomplete="list"`, `aria-controls`) dan daftar saran `<ul role="listbox">` dengan `rounded-md border border-light-outline-variant shadow-md py-1`, item opsi `px-4 py-2 hover:bg-light-secondary-container`.
