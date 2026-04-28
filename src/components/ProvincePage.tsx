import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Shirt, HousePlus, Flame, Utensils, Sparkles, MapPin, Users } from "lucide-react";
import { provinces, getProvinceBySlug } from "@/data/provinces";
import TribeTabs from "@/components/TribeTabs";

export function generateStaticParams() {
  return provinces.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const p = getProvinceBySlug(slug);
  if (!p) return { title: "Provinsi tidak ditemukan" };
  return {
    title: `${p.name} — Budaya Nusantara`,
    description: p.overview,
  };
}

export default async function ProvincePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const p = getProvinceBySlug(slug);
  if (!p) notFound();

  const idx = provinces.findIndex((x) => x.slug === slug);
  const prev = provinces[(idx - 1 + provinces.length) % provinces.length];
  const next = provinces[(idx + 1) % provinces.length];

  const cards: Array<{
    icon: typeof Shirt;
    title: string;
    name: string;
    desc: string;
    accent: string;
    iconBg: string;
  }> = [
    {
      icon: Shirt,
      title: "Pakaian Adat",
      name: p.pakaianAdat.name,
      desc: p.pakaianAdat.description,
      accent: "from-primary/15 to-primary/0",
      iconBg: "bg-primary",
    },
    {
      icon: HousePlus,
      title: "Rumah Adat",
      name: p.rumahAdat.name,
      desc: p.rumahAdat.description,
      accent: "from-gold/20 to-gold/0",
      iconBg: "bg-gold-deep",
    },
    {
      icon: Flame,
      title: "Upacara Adat",
      name: p.upacaraAdat.name,
      desc: p.upacaraAdat.description,
      accent: "from-green/20 to-green/0",
      iconBg: "bg-green",
    },
    {
      icon: Utensils,
      title: "Kuliner Khas",
      name: p.makanan.name,
      desc: p.makanan.description,
      accent: "from-primary/10 to-primary/0",
      iconBg: "bg-primary-deep",
    },
  ];

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden batik-bg pt-28 md:pt-36 pb-14">
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 md:px-8">
          <Link
            href="/#provinsi"
            className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-primary"
          >
            <ArrowLeft size={14} /> Kembali ke daftar provinsi
          </Link>

          <div className="mt-6 flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-gold-deep">
            <span>{p.region}</span>
            <span className="text-line-strong">·</span>
            <span>Berdiri {p.established}</span>
          </div>

          <h1 className="font-display mt-3 text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ink">
            {p.name}
          </h1>
          <div className="mt-2 inline-flex items-center gap-2 text-ink-soft">
            <MapPin size={14} className="text-primary" />
            <span>Ibukota · {p.capital}</span>
          </div>

          <p className="mt-6 max-w-3xl text-lg text-ink-soft leading-relaxed">
            {p.overview}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-bg/70 backdrop-blur px-5 py-3 text-sm">
            <span className="text-2xl leading-none">{p.emoji}</span>
            <span className="text-ink-soft">
              <strong className="text-ink">Tahukah kamu?</strong> {p.fact}
            </span>
          </div>
        </div>
      </header>

      {/* Pillars / Tribes */}
      <section className="mx-auto max-w-5xl px-5 md:px-8 py-12 md:py-16">
        {p.tribes && p.tribes.length > 0 ? (
          <>
            <div className="section-divider">
              <span className="flex items-center gap-2">
                <Users size={14} />
                Suku-Suku di {p.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-muted">
              {p.tribes.length} suku utama · Pilih suku untuk melihat budayanya
            </p>
            <div className="mt-7">
              <TribeTabs tribes={p.tribes} />
            </div>
          </>
        ) : (
          <>
            <div className="section-divider"><span>Empat Pilar Budaya</span></div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {cards.map((c) => {
                const Icon = c.icon;
                return (
                  <article
                    key={c.title}
                    className={`relative overflow-hidden rounded-3xl border border-line bg-bg p-7`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${c.accent}`}
                    />
                    <div className="relative">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${c.iconBg} text-bg shadow-lg`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="mt-5 text-[11px] tracking-[0.22em] uppercase text-gold-deep">
                        {c.title}
                      </div>
                      <h3 className="font-display mt-1 text-2xl text-ink">
                        {c.name}
                      </h3>
                      <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                        {c.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Fun fact ribbon */}
      <section className="mx-auto max-w-5xl px-5 md:px-8 py-6">
        <div className="rounded-3xl bg-ink text-bg p-7 md:p-10 grid md:grid-cols-[auto,1fr] gap-5 md:gap-8 items-start">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-ink shrink-0">
            <Sparkles size={22} />
          </div>
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-gold-soft">
              Cerita pendek dari {p.name}
            </div>
            <h3 className="font-display text-2xl md:text-3xl mt-2 leading-snug">
              {p.fact}
            </h3>
            <p className="mt-3 text-bg/70 text-sm">
              Tradisi seperti{" "}
              <span className="text-gold">{p.upacaraAdat.name}</span> dan
              busana{" "}
              <span className="text-gold">{p.pakaianAdat.name}</span> menjadi
              cara masyarakat {p.name} menjaga warisan leluhur tetap hidup di
              tengah modernitas.
            </p>
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <nav className="mx-auto max-w-5xl px-5 md:px-8 py-12 grid gap-3 sm:grid-cols-2">
        <Link
          href={`/provinsi/${prev.slug}`}
          className="group rounded-2xl border border-line bg-bg p-5 hover:border-gold transition"
        >
          <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-muted">
            <ArrowLeft size={12} /> Sebelumnya
          </div>
          <div className="font-display text-xl mt-1 group-hover:text-primary transition">
            {prev.emoji} {prev.name}
          </div>
        </Link>
        <Link
          href={`/provinsi/${next.slug}`}
          className="group rounded-2xl border border-line bg-bg p-5 text-right hover:border-gold transition"
        >
          <div className="flex items-center justify-end gap-2 text-xs tracking-wider uppercase text-muted">
            Selanjutnya <ArrowRight size={12} />
          </div>
          <div className="font-display text-xl mt-1 group-hover:text-primary transition">
            {next.name} {next.emoji}
          </div>
        </Link>
      </nav>
    </article>
  );
}