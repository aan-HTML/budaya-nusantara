"use client";

import { useState } from "react";
import { Shirt, HousePlus, Flame, Utensils, ImageOff } from "lucide-react";
import type { Tribe } from "@/data/provinces";

const PILLARS = [
  {
    key: "pakaianAdat" as const,
    label: "Pakaian Adat",
    icon: Shirt,
    accentFrom: "from-primary/10",
    iconBg: "bg-primary",
  },
  {
    key: "rumahAdat" as const,
    label: "Rumah Adat",
    icon: HousePlus,
    accentFrom: "from-gold/15",
    iconBg: "bg-gold-deep",
  },
  {
    key: "upacaraAdat" as const,
    label: "Upacara Adat",
    icon: Flame,
    accentFrom: "from-green/15",
    iconBg: "bg-green",
  },
  {
    key: "makanan" as const,
    label: "Kuliner Khas",
    icon: Utensils,
    accentFrom: "from-primary/8",
    iconBg: "bg-primary-deep",
  },
];

function PillarCard({
  pillar,
  tribe,
}: {
  pillar: (typeof PILLARS)[number];
  tribe: Tribe;
}) {
  const item = tribe[pillar.key];
  const Icon = pillar.icon;
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`relative overflow-hidden rounded-3xl border border-line bg-bg`}
    >
      {/* Photo */}
      <div className="relative h-52 w-full overflow-hidden bg-bg-soft">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
            <ImageOff size={28} strokeWidth={1.5} />
            <span className="text-xs">Foto belum tersedia</span>
          </div>
        )}
        {/* Label overlay */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] tracking-[0.18em] uppercase font-medium text-bg ${pillar.iconBg} shadow`}
          >
            <Icon size={10} />
            {pillar.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative bg-gradient-to-b ${pillar.accentFrom} to-transparent p-5`}
      >
        <h4 className="font-display text-xl text-ink">{item.name}</h4>
        <p className="mt-2 text-sm text-ink-soft leading-relaxed">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function TribeTabs({ tribes }: { tribes: Tribe[] }) {
  const [active, setActive] = useState(0);
  const tribe = tribes[active];

  return (
    <div>
      {/* Tribe selector tabs */}
      <div className="flex flex-wrap gap-2">
        {tribes.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActive(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
              i === active
                ? "bg-primary text-bg shadow-md shadow-primary/25 scale-[1.02]"
                : "border border-line bg-bg text-ink-soft hover:border-gold hover:text-gold-deep"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* Tribe overview */}
      <p className="mt-6 text-base text-ink-soft leading-relaxed border-l-2 border-gold pl-4">
        {tribe.overview}
      </p>

      {/* Pillar cards */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {PILLARS.map((pillar) => (
          <PillarCard key={pillar.key} pillar={pillar} tribe={tribe} />
        ))}
      </div>
    </div>
  );
}