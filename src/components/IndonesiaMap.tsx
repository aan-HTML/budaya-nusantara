"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import mapPaths from "@/data/mapPaths.json";
import { provinces, getProvinceByMapId } from "@/data/provinces";

type MapPaths = Record<string, { name: string; d: string }>;
const PATHS = mapPaths as MapPaths;

// Approximate label coordinates (in the SVG's 1000x368 viewBox) for callouts
const LABEL_POINTS: Record<string, { x: number; y: number }> = {
  IDAC: { x: 110, y: 90 },
  IDSU: { x: 165, y: 130 },
  IDRI: { x: 215, y: 165 },
  IDSB: { x: 195, y: 175 },
  IDJA: { x: 245, y: 195 },
  IDBE: { x: 250, y: 220 },
  IDSS: { x: 295, y: 215 },
  IDLA: { x: 320, y: 240 },
  IDBB: { x: 320, y: 200 },
  IDKR: { x: 290, y: 145 },
  IDJK: { x: 360, y: 250 },
  IDBT: { x: 350, y: 250 },
  IDJB: { x: 380, y: 250 },
  IDJT: { x: 410, y: 255 },
  IDYO: { x: 425, y: 270 },
  IDJI: { x: 460, y: 260 },
  IDBA: { x: 510, y: 270 },
  IDNB: { x: 545, y: 270 },
  IDNT: { x: 605, y: 285 },
  IDKB: { x: 380, y: 175 },
  IDKT: { x: 430, y: 200 },
  IDKS: { x: 475, y: 215 },
  IDKI: { x: 500, y: 165 },
  IDKU: { x: 510, y: 110 },
  IDSA: { x: 615, y: 130 },
  IDGO: { x: 605, y: 155 },
  IDST: { x: 600, y: 180 },
  IDSR: { x: 580, y: 215 },
  IDSN: { x: 605, y: 245 },
  IDSG: { x: 635, y: 230 },
  IDMU: { x: 720, y: 145 },
  IDMA: { x: 730, y: 230 },
  IDPB: { x: 800, y: 165 },
  IDPA: { x: 880, y: 200 },
};

export default function IndonesiaMap() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number } | null>(null);

  const items = useMemo(
    () =>
      Object.entries(PATHS).map(([id, p]) => {
        const prov = getProvinceByMapId(id);
        return {
          id,
          name: prov?.name ?? p.name,
          slug: prov?.slug,
          region: prov?.region ?? "",
          d: p.d,
          capital: prov?.capital ?? "",
          emoji: prov?.emoji ?? "📍",
        };
      }),
    []
  );

  const hoveredItem = hovered ? items.find((i) => i.id === hovered) : null;

  const onMove = (e: React.MouseEvent<SVGPathElement>) => {
    const svg = (e.currentTarget.ownerSVGElement || null) as SVGSVGElement | null;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setTooltip({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleClick = (slug?: string) => {
    if (!slug) return;
    router.push(`/provinsi/${slug}`);
  };

  // count of provinces with map polygons available
  const onMap = items.length;
  const total = provinces.length;

  return (
    <div className="relative w-full">
      <div className="relative aspect-[1000/368] w-full">
        {/* glow background behind map */}
        <div
          className="absolute inset-0 rounded-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(212,162,76,0.18), transparent 60%)",
          }}
        />

        <motion.svg
          viewBox="0 0 1000 368"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* soft watermark text */}
          <text
            x="500"
            y="50"
            textAnchor="middle"
            className="font-display"
            fill="rgba(168, 122, 44, 0.18)"
            fontSize="22"
            letterSpacing="6"
          >
            INDONESIA
          </text>

          <g>
            {items.map((it, i) => {
              const regionKey =
                it.region.split(" ")[0] === "Bali"
                  ? "Bali"
                  : it.region.split(" ")[0] === "Maluku"
                  ? "Maluku"
                  : it.region.split(" ")[0] || "Sumatera";
              const isActive = hovered === it.id;
              return (
                <motion.path
                  key={it.id}
                  d={it.d}
                  className={`map-province is-region-${regionKey} ${
                    isActive ? "is-active" : ""
                  }`}
                  onMouseEnter={() => setHovered(it.id)}
                  onMouseLeave={() => {
                    setHovered(null);
                    setTooltip(null);
                  }}
                  onMouseMove={onMove}
                  onClick={() => handleClick(it.slug)}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (i % 10) * 0.04 }}
                />
              );
            })}
          </g>

          {/* pulse dots at capital city positions */}
          <g pointerEvents="none">
            {items.map((it) => {
              const lp = LABEL_POINTS[it.id];
              if (!lp) return null;
              return (
                <g key={`dot-${it.id}`}>
                  <circle
                    cx={lp.x}
                    cy={lp.y}
                    r={hovered === it.id ? 4 : 1.6}
                    fill="#8b2e2e"
                    style={{ transition: "r 200ms ease" }}
                  />
                  {hovered === it.id && (
                    <circle
                      cx={lp.x}
                      cy={lp.y}
                      r={6}
                      fill="none"
                      stroke="#8b2e2e"
                      strokeOpacity="0.6"
                    >
                      <animate
                        attributeName="r"
                        from="4"
                        to="14"
                        dur="1.2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="0.6"
                        to="0"
                        dur="1.2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </g>
        </motion.svg>

        {/* Tooltip */}
        {hoveredItem && tooltip && (
          <div
            className="pointer-events-none absolute z-10 hidden md:block"
            style={{
              left: `${tooltip.x}%`,
              top: `${tooltip.y}%`,
              transform: "translate(-50%, calc(-100% - 14px))",
            }}
          >
            <div className="rounded-xl bg-ink text-bg shadow-xl px-3.5 py-2.5 text-xs whitespace-nowrap relative">
              <div className="flex items-center gap-2">
                <span className="text-base leading-none">{hoveredItem.emoji}</span>
                <div>
                  <div className="font-semibold text-bg">{hoveredItem.name}</div>
                  <div className="text-bg/60 text-[10px] tracking-wider uppercase">
                    {hoveredItem.capital
                      ? `Ibukota · ${hoveredItem.capital}`
                      : hoveredItem.region}
                  </div>
                </div>
              </div>
              <div className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 h-3 w-3 rotate-45 bg-ink" />
            </div>
          </div>
        )}
      </div>

      {/* Helper hint */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
          Arahkan kursor / sentuh provinsi untuk melihat info, klik untuk
          jelajahi.
        </div>
        <div>
          {onMap} dari {total} provinsi tersedia di peta · sisanya hasil
          pemekaran 2022 (lihat daftar di bawah)
        </div>
      </div>
    </div>
  );
}
