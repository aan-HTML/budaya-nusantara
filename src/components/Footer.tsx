import Link from "next/link";
import { Heart, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line bg-ink text-bg">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <span className="font-display text-lg leading-none">B</span>
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg">
                Budaya <span className="text-gold">Nusantara</span>
              </div>
              <div className="text-[10px] tracking-[0.22em] text-gold-soft uppercase -mt-0.5">
                Sabang · Merauke
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-bg/70 leading-relaxed max-w-sm">
            Sebuah portal sederhana untuk mengenal kekayaan budaya 38 provinsi
            Indonesia — dari pakaian adat, rumah adat, upacara, hingga kuliner.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-gold uppercase">
            Jelajahi
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/#peta" className="text-bg/80 hover:text-gold">Peta Indonesia</Link></li>
            <li><Link href="/#provinsi" className="text-bg/80 hover:text-gold">Daftar Provinsi</Link></li>
            <li><Link href="/#pilar" className="text-bg/80 hover:text-gold">Pilar Budaya</Link></li>
            <li><Link href="/#tahukah" className="text-bg/80 hover:text-gold">Tahukah Kamu</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-gold uppercase">
            Tentang Proyek
          </h4>
          <p className="mt-4 text-sm text-bg/70 leading-relaxed">
            Konten bersifat edukatif dan dapat dikembangkan komunitas. Data peta
            menggunakan SVG dari Simplemaps (lisensi komersial gratis).
          </p>
          <div className="mt-4 flex items-center gap-3 text-bg/70">
            <MapPin size={16} className="text-gold" />
            <span className="text-sm">Indonesia · 38 Provinsi</span>
          </div>
        </div>
      </div>

      <div className="border-t border-bg/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bg/60">
          <div>
            © {new Date().getFullYear()} Budaya Nusantara. Bhinneka Tunggal Ika.
          </div>
          <div className="flex items-center gap-2">
            Dibuat dengan
            <Heart size={12} className="text-primary-soft fill-primary-soft" />
            oleh Aan untuk Indonesia
          </div>
        </div>
      </div>
    </footer>
  );
}
