"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { provinces } from "@/data/provinces";

const PICK_SLUGS = [
  "sumatera-barat",
  "diy-yogyakarta",
  "sulawesi-selatan",
  "bali",
  "papua",
  "sumatera-utara",
];

export default function DidYouKnow() {
  const facts = PICK_SLUGS.map(
    (slug) => provinces.find((p) => p.slug === slug)!
  ).filter(Boolean);

  return (
    <section id="tahukah" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <div className="section-divider"><span>Tahukah Kamu?</span></div>
          <h2 className="font-display mt-4 text-3xl md:text-5xl leading-tight">
            Fakta menarik dari{" "}
            <span className="text-primary">Nusantara.</span>
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Cuplikan singkat yang mungkin belum kamu tahu — dari kuliner
            terenak dunia hingga warisan budaya UNESCO.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {facts.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-bg to-bg-soft p-6"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/15 blur-2xl" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-gold">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.22em] uppercase text-gold-deep">
                    {p.region}
                  </div>
                  <h3 className="font-display text-xl text-ink mt-1">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                    {p.fact}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
