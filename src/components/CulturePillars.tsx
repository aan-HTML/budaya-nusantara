"use client";

import { motion } from "framer-motion";
import { Shirt, HousePlus, Flame, Utensils } from "lucide-react";

const PILLARS = [
  {
    icon: Shirt,
    title: "Pakaian Adat",
    desc: "Setiap helai kain bercerita: tenun, songket, batik, hingga ulos — busana yang menjaga jati diri.",
    accent: "from-primary/15 to-primary/0",
    iconBg: "bg-primary",
  },
  {
    icon: HousePlus,
    title: "Rumah Adat",
    desc: "Rumah Gadang, Joglo, Tongkonan, Honai, Betang — arsitektur yang berbicara tentang alam dan adat.",
    accent: "from-gold/20 to-gold/0",
    iconBg: "bg-gold-deep",
  },
  {
    icon: Flame,
    title: "Upacara Adat",
    desc: "Ngaben, Rambu Solo', Tabuik, Bakar Batu — ritus yang menjaga hubungan manusia, alam, dan leluhur.",
    accent: "from-green/20 to-green/0",
    iconBg: "bg-green",
  },
  {
    icon: Utensils,
    title: "Kuliner Nusantara",
    desc: "Rendang, Gudeg, Pempek, Papeda — rempah dan kearifan dapur yang menyatukan cita rasa nusantara.",
    accent: "from-primary/10 to-primary/0",
    iconBg: "bg-primary-deep",
  },
];

export default function CulturePillars() {
  return (
    <section id="pilar" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <div className="section-divider"><span>Pilar Budaya</span></div>
          <h2 className="font-display mt-4 text-3xl md:text-5xl leading-tight">
            Empat <span className="text-primary">jendela</span> untuk mengenal
            Indonesia.
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Kami memilih empat pilar yang paling kasat mata dalam kehidupan
            sehari-hari masyarakat Indonesia — sebagai pintu masuk untuk
            memahami kekayaan budaya tiap provinsi.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-line bg-bg-soft/60 p-7 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent} opacity-60 group-hover:opacity-100 transition`}
                />
                <div className="relative">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.iconBg} text-bg shadow-lg`}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display mt-5 text-xl text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
