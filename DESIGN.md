# DESIGN.md — Panduan Sistem Desain & Antarmuka

Dokumen ini menjadi patokan resmi desain antarmuka untuk **DB Sync Engine SSH** sekaligus *blueprint* portabel yang dapat dipakai ulang di proyek desktop/web lain (Vue + Tailwind CSS / CSS Variables).

---

## 1. Filosofi & Prinsip Desain

- **Desktop-First High-Density:** Kontrol standar ringkas (tinggi `28px`, radius `4px–8px`, font `12px`) agar informasi teknis, tabel, dan log tetap padat dan mudah dipindai tanpa ruang kosong berlebihan.
- **Kontras Jelas & Status Semantik:** Sidebar gelap permanen (`#0b132b`) sebagai jangkar navigasi, dipadukan dengan area kerja adaptif (Light / Dark mode) dan warna status yang tegas (`success`, `warning`, `danger`, `info`).
- **Aksesibilitas & Kenyamanan:** Mendukung `:focus-visible` dengan ring fokus konsisten, `prefers-reduced-motion`, `prefers-color-scheme: dark`, serta *override* manual via atribut `:root[data-theme="dark"]` / `:root[data-theme="light"]`.
- **Modular & Anti-Duplikasi:** Ikuti pendekatan *Atomic Design* (`atoms/`, `molecules/`, `organisms/`) dan pecah stylesheet per domain fitur (<250 baris per file CSS).

---

## 2. Design Tokens (`src/styles/variables.css`)

### A. Tipografi

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--font-sans` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` | UI umum, label, tombol, judul |
| `--font-mono` | `'JetBrains Mono', 'Fira Code', Menlo, Monaco, Consolas, monospace` | Host/port, nama tabel, jumlah baris, log terminal, badge angka |

**Skala Ukuran Umum:**
- Judul utama (`main-title`): `0.9375rem` (`15px`), `font-weight: 700`, `letter-spacing: -0.01em`
- Judul modal (`modal-title`): `1.125rem` (`18px`), `font-weight: 700`
- Kontrol & input standar: `12px` (`0.75rem`)
- Badge & metadata padat: `11px` (`0.6875rem`)

### B. Palet Warna

#### 1. Sidebar (Gelap Permanen)
- `--bg-sidebar`: `#0b132b`
- `--bg-sidebar-card`: `#14213d`
- `--bg-sidebar-card-hover`: `#1c2d54`
- `--bg-sidebar-active`: `#0e7548`
- `--text-sidebar-primary`: `#ffffff`
- `--text-sidebar-muted`: `#94a3b8`
- `--sidebar-border`: `rgba(255, 255, 255, 0.08)`

#### 2. Brand & Aksi Utama
- `--primary-green`: `#0e7548`
- `--primary-green-hover`: `#064d32`
- `--primary-green-active`: `#043b26`
- `--primary-green-light`: `#e8f5ee` *(Dark: `rgba(16, 185, 129, 0.14)`)*
- `--primary-green-rgb`: `14, 117, 72`

#### 3. Surface, Border, & Teks (Light vs Dark)

| Token | Light Mode | Dark Mode (`[data-theme="dark"]` / `prefers-color-scheme: dark`) |
| :--- | :--- | :--- |
| `--bg-main` | `#f8fafc` | `#0f172a` |
| `--bg-card` | `#ffffff` | `#1e293b` |
| `--bg-card-hover` | `#f1f5f9` | `#293548` |
| `--bg-subtle` | `#f1f5f9` | `#1e293b` |
| `--border-color` | `#e2e8f0` | `#334155` |
| `--border-hover` | `#cbd5e1` | `#475569` |
| `--border-focus` | `#168f5b` | `#10b981` |
| `--text-primary` | `#0f172a` | `#f8fafc` |
| `--text-secondary` | `#475569` | `#cbd5e1` |
| `--text-muted` | `#64748b` | `#94a3b8` |
| `--text-disabled` | `#94a3b8` | `#64748b` |
| `--text-on-primary` | `#ffffff` | `#ffffff` |

#### 4. Terminal / Log Surface (Gelap Permanen)
- `--terminal-bg`: `#0b1120`
- `--terminal-surface`: `#1e293b`
- `--terminal-border`: `#334155`
- `--terminal-text`: `#f8fafc`

#### 5. Status Semantik

| Status | Base | Background (Light / Dark) | Border (Light / Dark) | Text (Light / Dark) |
| :--- | :--- | :--- | :--- | :--- |
| **Success** | `--success-green`: `#10b981` | `#ecfdf5` / `rgba(16, 185, 129, 0.12)` | `#a7f3d0` / `rgba(16, 185, 129, 0.35)` | `#15803d` / `#6ee7b7` |
| **Warning** | `--warning-amber`: `#f59e0b` | `#fffbeb` / `rgba(245, 158, 11, 0.12)` | `#fde68a` / `rgba(245, 158, 11, 0.35)` | `#92400e` / `#fcd34d` |
| **Danger** | `--danger-red`: `#ef4444` | `#fef2f2` / `rgba(239, 68, 68, 0.12)` | `#fecaca` / `rgba(239, 68, 68, 0.35)` | `#b91c1c` / `#fca5a5` |
| **Info** | `--info-blue`: `#3b82f6` | `#eff6ff` / `rgba(59, 130, 246, 0.12)` | `#bfdbfe` / `rgba(59, 130, 246, 0.35)` | `#1e40af` / `#93c5fd` |

### C. Radius & Elevasi (Shadow)

- `--radius-sm`: `4px` *(tombol standar, input, badge)*
- `--radius-md`: `6px` *(komponen menengah, card kecil)*
- `--radius-lg`: `8px` *(panel, tabel wrapper)*
- `--radius-xl`: `12px` *(modal dialog)*
- `--shadow-sm`: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- `--shadow-md`: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`
- `--shadow-lg`: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`

---

## 3. Tata Letak & Pola Komponen

### A. App Shell (`.app-container`)
- **Viewport-Locked:** `width: 100vw; height: 100vh; overflow: hidden;` sehingga scroll hanya terjadi di area konten/tabel internal.
- **Sidebar (`.sidebar`):** Lebar default `240px` (`min-width: 240px`), bisa diciutkan (*collapsed*) menjadi `48px` dengan transisi `0.22s cubic-bezier(0.4, 0, 0.2, 1)` dan *resize handle* di sisi kanan.
- **Main Panel (`.main-panel`):** `flex: 1; min-width: 0; padding: 1rem 1.25rem;` (pada layar `<= 640px` mengecil menjadi `0.75rem`).
- **Header (`.main-header`):** Menyajikan `header-title-group` (judul + subtitle mono) di kiri dan `header-actions` (`gap: 0.375rem`) di kanan.

### B. Kontrol Standar (`28px` Height System)
Seluruh kontrol primer berbagi tinggi dan font yang seragam agar sejajar sempurna dalam toolbar:
- **Elemen:** `.btn-primary`, `.btn-secondary`, `.btn-refresh`, `.btn-danger`, `.btn-icon`, `.form-input`, `.form-select`, `.search-input`, `.template-select`, `.limit-input`
- **Spesifikasi:** `height: 28px`, `font-size: 12px`, `border-radius: 4px`, `box-sizing: border-box`
- **Varian Tombol (`BaseButton.vue`):**
  - `primary`: Aksi utama (*Start Sync*, *Save*) dengan `--primary-green`
  - `secondary` / `refresh`: Aksi sekunder dengan `--bg-card` dan border `--border-hover`
  - `danger`: Outline merah (`--danger-red`) untuk aksi destruktif ringan
  - `icon`: Kotak `28px x 28px` untuk tombol ikon (*Settings*, *Add*, *Close*)
  - State wajib: `:hover:not(:disabled)`, `:active:not(:disabled)`, `:disabled` (`opacity: 0.5`), dan `isLoading`

### C. Modal & Overlay (`.modal-overlay`, `.modal-content`)
- **Backdrop:** `rgba(15, 23, 42, 0.6)` + `backdrop-filter: blur(4px)`, `z-index: 1000`
- **Container:** `width: 92%`, `max-width: 980px`, `max-height: 90vh`, `border-radius: var(--radius-xl)`
- **Struktur 3 Bagian:** `.modal-header` (border-bottom), `.modal-body` (`flex: 1 1 0%; overflow-y: auto`), `.modal-footer` (latar `--bg-main`, border-top, aksi rata kanan).

### D. Status Badge (`.status-badge`)
- Inline-flex, `padding: 2px 7px`, `border-radius: 4px`, `font-size: 11px`, `font-weight: 600`.
- Varian kelas: `.completed`, `.aborted`, `.partial`, `.cancelled`, `.failed`.

### E. Scrollbar Overlay Halus
- Menggunakan scrollbar tipis (`5px`) yang transparan saat diam dan muncul saat elemen memiliki kelas `.is-scrolling` (`rgba(148, 163, 184, 0.55)`).

---

## 4. Arsitektur File CSS & Komponen

### Struktur Direktori UI
```text
src/
├── components/
│   ├── atoms/          # BaseBadge.vue, BaseButton.vue, BaseCheckbox.vue, ThemeToggleButton.vue
│   ├── molecules/      # SearchBar.vue, DeleteProfileDialog.vue, SidebarContextMenu.vue
│   └── *.vue           # Organisms / Feature Views (Sidebar, TableView, HistoryView, Modals)
└── styles/
    ├── main.css        # Entry point: @import "tailwindcss" + seluruh modul CSS
    ├── variables.css   # Seluruh design tokens (Light & Dark)
    ├── base.css        # Reset, scrollbar, focus-visible, reduced-motion
    ├── layout.css      # App shell, main-panel, main-header
    ├── buttons.css     # Standar kontrol 28px & varian tombol
    └── [feature].css   # Satu file per fitur (forms, tables, sidebar, modals, status, dll.)
```

### Aturan Penulisan Gaya
1. **Gunakan Token & Tailwind Terlebih Dahulu:** Jangan menulis warna hex atau ukuran acak secara langsung di komponen; gunakan CSS variables dari `variables.css` atau utility Tailwind.
2. **Batas Ukuran File:** Jaga setiap file CSS dan komponen Vue tetap ringkas (~150–250 baris). Pecah jika mulai membengkak.
3. **Reuse First:** Selalu cek `src/components/atoms/` dan `src/components/molecules/` sebelum membuat komponen UI baru; perluas lewat `props` jika butuh variasi baru.

---

## 5. Panduan Adopsi untuk Projek Lain

Jika ingin memakai sistem desain ini di proyek baru:

1. **Salin Fondasi Token:** Salin `src/styles/variables.css` dan `src/styles/base.css` sebagai basis tema Light/Dark serta perilaku aksesibilitas (`focus-visible`, `reduced-motion`, custom scrollbar).
2. **Sesuaikan Brand Color:** Cukup ubah `--primary-green*` (atau ganti nama menjadi `--brand-primary*`) serta `--bg-sidebar*` sesuai identitas proyek baru.
3. **Pertahankan Skala Kontrol:** Gunakan patokan tinggi kontrol seragam (`28px` untuk aplikasi desktop padat, atau naikkan menjadi `36px–40px` untuk aplikasi web umum) agar seluruh tombol, input, dan dropdown sejajar konsisten.
4. **Adopsi Struktur Komponen:** Mulai dengan membuat komponen `atoms/` (`BaseButton`, `BaseBadge`, `BaseCheckbox`) yang mengonsumsi token dari `variables.css` sebelum menyusun halaman.
