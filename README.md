# Nine Coffee & Space

Website satu halaman untuk Nine Coffee & Space, dibangun dengan React + Vite + Tailwind CSS.

## Struktur Folder

```
nine-coffee-space/
├── index.html                     # Entry HTML
├── package.json                   # Dependencies & scripts
├── vite.config.js                 # Konfigurasi Vite
├── tailwind.config.js             # Konfigurasi Tailwind CSS
├── postcss.config.js              # Konfigurasi PostCSS
├── public/                        # Aset statis (favicon, dll)
└── src/
    ├── main.jsx                   # Titik masuk React
    ├── App.jsx                    # Komponen root
    ├── index.css                  # Import Tailwind
    └── components/
        └── NineCoffeeSpace.jsx    # Komponen halaman utama (hero, menu, galeri, lokasi, dll)
```

## Cara Menjalankan

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan mode development:
   ```bash
   npm run dev
   ```
   Lalu buka `http://localhost:5173` di browser.

3. Build untuk produksi:
   ```bash
   npm run build
   ```
   Hasil build ada di folder `dist/`.

## Catatan

- Logo Nine Coffee & Space sudah disematkan langsung di dalam `NineCoffeeSpace.jsx` sebagai data URI (base64), jadi tidak perlu file gambar terpisah.
- Nomor WhatsApp dan tautan sosial media (Instagram, TikTok) bisa diubah di bagian `WHATSAPP_NUMBER` dan `SOCIAL` pada `NineCoffeeSpace.jsx`.
- Alamat di bagian "Lokasi" masih placeholder — ganti dengan alamat lengkap yang sebenarnya.
