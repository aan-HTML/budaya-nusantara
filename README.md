# Budaya Nusantara

Portal web yang memperkenalkan kekayaan budaya **38 provinsi Indonesia**: pakaian adat, rumah adat, upacara adat, dan kuliner khas — dari Sabang sampai Merauke.

## Fitur

- **Peta Indonesia interaktif** di hero section dengan hover tooltip dan klik untuk masuk ke detail provinsi
- **38 provinsi** lengkap dengan empat pilar budaya (pakaian, rumah, upacara, kuliner)
- **Filter berdasarkan region** (Sumatera, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua) dan **search** real-time
- **Halaman detail** per provinsi dengan navigasi prev/next
- **Animasi halus** menggunakan Framer Motion
- **Mobile-first responsive** dengan navbar adaptif
- **Palet warna Nusantara**: merah bata, emas, cream, hijau tropis

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (animasi)
- Lucide React (ikon)
- Plus Jakarta Sans + Playfair Display (typography)

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (prerenders 38 province pages)
npm run start    # start production server
npm run lint
```

## Struktur

```
src/
├── app/
│   ├── layout.tsx                 # root + navbar/footer
│   ├── page.tsx                   # homepage (hero + sections)
│   ├── globals.css                # palette, fonts, base styles
│   └── provinsi/[slug]/page.tsx   # halaman detail provinsi
├── components/
│   ├── Navbar.tsx                 # sticky transparan → solid saat scroll
│   ├── Hero.tsx                   # hero + IndonesiaMap + stats
│   ├── IndonesiaMap.tsx           # peta SVG interaktif (client)
│   ├── CulturePillars.tsx         # 4 pilar budaya
│   ├── ProvinceGrid.tsx           # daftar 38 provinsi + filter & search
│   ├── DidYouKnow.tsx             # fakta menarik
│   └── Footer.tsx
└── data/
    ├── provinces.ts               # data 38 provinsi
    └── mapPaths.json              # SVG path tiap provinsi (dari Simplemaps)
```

## Atribusi

- Peta SVG: [Simplemaps Indonesia](https://simplemaps.com/svg/country/id) — gratis untuk penggunaan komersial.
