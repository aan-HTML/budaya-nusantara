"use client";

import Link from "next/link";
import { useMemo, useState, useEffect, useRef } from "react";
import { ArrowRight, Search, Compass } from "lucide-react";
import { provinces, regions, type Province, type Region } from "@/data/provinces";
import ProvinceMapIcon from "@/components/ProvinceMapIcon";

type Filter = "Semua" | Region;
const FILTERS: Filter[] = ["Semua", ...regions];
const AUTO_SCROLL_INTERVAL = 3000; // ms between each scroll step
const PAUSE_AFTER_TOUCH = 2500;    // ms to pause after user swipes

export default function ProvinceGrid() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [query, setQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return provinces
      .filter((p) => filter === "Semua" || p.region === filter)
      .filter((p) => {
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.capital.toLowerCase().includes(q) ||
          p.makanan.name.toLowerCase().includes(q) ||
          p.pakaianAdat.name.toLowerCase().includes(q) ||
          p.rumahAdat.name.toLowerCase().includes(q) ||
          p.upacaraAdat.name.toLowerCase().includes(q)
        );
      });
  }, [filter, query]);

  // Auto-scroll carousel on mobile
  useEffect(() => {
    if (!isMobile || list.length < 5) return;

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const el = carouselRef.current;
      if (!el || Date.now() < pauseUntilRef.current) return;

      const firstCard = el.querySelector("[data-card]") as HTMLElement | null;
      const cardWidth = firstCard ? firstCard.offsetWidth + 16 : 320; // 16 = gap-4
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (el.scrollLeft >= maxScroll - cardWidth / 2) {
        // Snap back to start without animation, then it'll smoothly scroll forward next tick
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, AUTO_SCROLL_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [isMobile, list]);

  // Reset scroll position when list/filter changes
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }
  }, [list]);

  const handleTouchStart = () => {
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_TOUCH + AUTO_SCROLL_INTERVAL;
  };

  return (
    <section id="provinsi" className="relative bg-bg-soft/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="section-divider"><span>Daftar Provinsi</span></div>
            <h2 className="font-display mt-4 text-3xl md:text-5xl leading-tight">
              38 provinsi, 38{" "}
              <span className="text-primary">cerita budaya.</span>
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Cari berdasarkan nama provinsi, ibu kota, atau bahkan nama
              makanan dan rumah adat.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari provinsi, ibu kota, atau kuliner…"
              className="w-full rounded-full border border-line bg-bg pl-11 pr-4 py-3 text-sm placeholder:text-muted/80 outline-none focus:border-gold focus:ring-4 focus:ring-gold/15 transition"
            />
          </div>
        </div>

        {/* Region filter chips */}
        <div className="mt-7 flex gap-2 overflow-x-auto scroll-chips -mx-5 px-5 md:mx-0 md:px-0 pb-1">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm border transition-all ${
                  active
                    ? "bg-ink text-bg border-ink shadow-md"
                    : "bg-bg text-ink-soft border-line hover:border-gold hover:text-gold-deep"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {list.length === 0 ? (
          <div className="mt-16 flex flex-col items-center text-center text-muted">
            <Compass size={28} className="text-gold-deep" />
            <p className="mt-3 text-sm">
              Tidak ada provinsi yang cocok. Coba kata kunci lain.
            </p>
          </div>
        ) : isMobile ? (
          /* ── Mobile: center-peek carousel ── */
          <div
            ref={carouselRef}
            onTouchStart={handleTouchStart}
            className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4"
            style={{
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
              /* padding kiri-kanan supaya card pertama & terakhir bisa di-center */
              paddingLeft: "calc(50% - 42vw)",
              paddingRight: "calc(50% - 42vw)",
            }}
          >
            {list.map((p) => (
              <div
                key={p.slug}
                data-card
                className="shrink-0 snap-center w-[84vw] max-w-[320px]"
              >
                <ProvinceCard p={p} />
              </div>
            ))}
          </div>
        ) : (
          /* ── Desktop: equal-height grid ── */
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
            {list.map((p) => (
              <ProvinceCard key={p.slug} p={p} />
            ))}
          </div>
        )}

        {/* Dot indicator on mobile */}
        {isMobile && list.length >= 5 && (
          <p className="mt-3 text-center text-[11px] text-muted tracking-wide">
            Geser untuk melihat semua · Gulir otomatis
          </p>
        )}
      </div>
    </section>
  );
}

function ProvinceCard({ p }: { p: Province }) {
  return (
    <Link
      href={`/provinsi/${p.slug}`}
      className="group flex flex-col h-full overflow-hidden rounded-3xl border border-line bg-bg p-5 hover:-translate-y-1 hover:shadow-xl hover:border-gold/60 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-soft to-gold p-2.5">
          <ProvinceMapIcon
            slug={p.slug}
            className="h-full w-full text-amber-800/70"
          />
        </div>
        <span className="rounded-full bg-bg-soft px-2.5 py-1 text-[10px] tracking-wider uppercase text-muted">
          {p.region.split(" ")[0]}
        </span>
      </div>

      <h3 className="font-display mt-4 text-xl text-ink leading-snug">
        {p.name}
      </h3>
      <p className="text-xs text-muted mt-0.5">Ibukota · {p.capital}</p>

      <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
        <Pill label="Pakaian" value={p.pakaianAdat.name} />
        <Pill label="Rumah" value={p.rumahAdat.name} />
        <Pill label="Upacara" value={p.upacaraAdat.name} />
        <Pill label="Kuliner" value={p.makanan.name} />
      </div>

      {/* Push "Lihat detail" to bottom of card */}
      <div className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
        Lihat detail
        <ArrowRight size={14} />
      </div>
    </Link>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-bg-soft px-3 py-2 leading-tight">
      <div className="text-[9px] tracking-[0.18em] uppercase text-muted">{label}</div>
      <div className="mt-0.5 text-ink line-clamp-1">{value}</div>
    </div>
  );
}