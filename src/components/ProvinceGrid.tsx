"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Compass } from "lucide-react";
import { provinces, regions, type Region } from "@/data/provinces";
import ProvinceMapIcon from "@/components/ProvinceMapIcon";

type Filter = "Semua" | Region;
const FILTERS: Filter[] = ["Semua", ...regions];

export default function ProvinceGrid() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [query, setQuery] = useState("");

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
        <div className="mt-7 flex gap-2 overflow-x-auto scroll-chips -mx-5 px-5 md:mx-0 md:px-0">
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

        {/* Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.4) }}
            >
              <Link
                href={`/provinsi/${p.slug}`}
                className="group relative block overflow-hidden rounded-3xl border border-line bg-bg p-5 hover:-translate-y-1 hover:shadow-xl hover:border-gold/60 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-soft to-gold p-2.5">
                    <ProvinceMapIcon
                      slug={p.slug}
                      className="h-full w-full text-amber-800/70"
                    />
                  </div>
                  <span className="rounded-full bg-bg-soft px-2.5 py-1 text-[10px] tracking-wider uppercase text-muted">
                    {p.region}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl text-ink leading-snug">
                  {p.name}
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  Ibukota · {p.capital}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                  <Pill label="Pakaian" value={p.pakaianAdat.name} />
                  <Pill label="Rumah" value={p.rumahAdat.name} />
                  <Pill label="Upacara" value={p.upacaraAdat.name} />
                  <Pill label="Kuliner" value={p.makanan.name} />
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
                  Lihat detail
                  <ArrowRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-16 flex flex-col items-center text-center text-muted">
            <Compass size={28} className="text-gold-deep" />
            <p className="mt-3 text-sm">
              Tidak ada provinsi yang cocok. Coba kata kunci lain.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-bg-soft px-3 py-2 leading-tight">
      <div className="text-[9px] tracking-[0.18em] uppercase text-muted">
        {label}
      </div>
      <div className="mt-0.5 text-ink line-clamp-1">{value}</div>
    </div>
  );
}