"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const IndonesiaMap = dynamic(() => import("./IndonesiaMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center text-muted text-sm animate-pulse">
      Memuat peta…
    </div>
  ),
});

const STATS = [
  { value: "38", label: "Provinsi" },
  { value: "1.340+", label: "Suku Bangsa" },
  { value: "718", label: "Bahasa Daerah" },
  { value: "17.000+", label: "Pulau" },
];

function AnimatedCounter({ target, duration = 2000 }: { target: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Parse target value, remove + and dots
  const numericTarget = parseInt(target.replace(/[+\.]/g, ""));

  useEffect(() => {
    if (!hasAnimated && ref.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setHasAnimated(true);
            const start = 0;
            const end = numericTarget;
            const startTime = Date.now();

            const animate = () => {
              const now = Date.now();
              const progress = Math.min((now - startTime) / duration, 1);
              const current = Math.floor(start + (end - start) * progress);
              setCount(current);

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };

            requestAnimationFrame(animate);
          }
        },
        { threshold: 0.5 }
      );

      observer.observe(ref.current);
      return () => observer.disconnect();
    }
  }, [hasAnimated, numericTarget, duration]);

  // Format count back to original format
  const formatCount = (num: number) => {
    if (target.includes(".")) {
      return num.toLocaleString("id-ID");
    }
    return num.toString();
  };

  const displayValue = hasAnimated ? formatCount(count) : "0";

  return (
    <div ref={ref} className="font-display text-3xl md:text-4xl text-primary leading-none">
      {displayValue}{target.includes("+") ? "+" : ""}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="peta"
      className="relative overflow-hidden batik-bg pt-28 md:pt-32 pb-12 md:pb-16"
    >
      {/* decorative ornaments */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-bg/70 backdrop-blur px-4 py-1.5 text-[11px] tracking-[0.22em] uppercase text-gold-deep">
            <Sparkles size={12} className="text-gold" />
            Bhinneka Tunggal Ika
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display mt-6 text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-ink"
        >
          Jelajahi <span className="shimmer-text">Budaya</span>
          <br className="hidden sm:block" /> dari{" "}
          <span className="text-primary">Sabang</span> hingga{" "}
          <span className="text-primary">Merauke</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-5 max-w-2xl text-center text-base md:text-lg text-ink-soft leading-relaxed"
        >
          Mengenal lebih dekat <strong>38 provinsi Indonesia</strong> melalui
          pakaian adat, rumah adat, upacara tradisional, dan kuliner khas yang
          menjadi identitas Nusantara.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="#provinsi"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-bg px-6 py-3 text-sm font-medium shadow-lg shadow-primary/25 hover:bg-primary-deep transition-colors"
          >
            Lihat 38 Provinsi
            <ArrowRight size={16} />
          </Link>
          <Link
            href="#pilar"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 backdrop-blur px-6 py-3 text-sm font-medium text-ink hover:border-gold hover:text-gold-deep transition-colors"
          >
            Pilar Budaya
          </Link>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-12 md:mt-16 rounded-3xl border border-line bg-bg/60 backdrop-blur-sm p-3 md:p-6 shadow-[0_30px_80px_-40px_rgba(31,26,23,0.35)]"
        >
          <IndonesiaMap />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line bg-bg/70 backdrop-blur px-5 py-4 text-center"
            >
              <AnimatedCounter target={s.value} />
              <div className="mt-1.5 text-[11px] tracking-[0.2em] uppercase text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}