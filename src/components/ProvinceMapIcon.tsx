// src/components/ProvinceMapIcon.tsx
import mapPaths from "@/data/mapPaths.json";

const SLUG_TO_CODE: Record<string, string> = {
  "aceh": "IDAC",
  "sumatera-utara": "IDSU",
  "sumatera-barat": "IDSB",
  "riau": "IDRI",
  "kepulauan-riau": "IDKR",
  "jambi": "IDJA",
  "bengkulu": "IDBE",
  "sumatera-selatan": "IDSS",
  "bangka-belitung": "IDBB",
  "lampung": "IDLA",
  "banten": "IDBT",
  "dki-jakarta": "IDJK",
  "jawa-barat": "IDJB",
  "jawa-tengah": "IDJT",
  "diy-yogyakarta": "IDYO",
  "jawa-timur": "IDJI",
  "kalimantan-barat": "IDKB",
  "kalimantan-tengah": "IDKT",
  "kalimantan-selatan": "IDKS",
  "kalimantan-timur": "IDKI",
  "kalimantan-utara": "IDKU",
  "sulawesi-utara": "IDSA",
  "gorontalo": "IDGO",
  "sulawesi-tengah": "IDST",
  "sulawesi-barat": "IDSR",
  "sulawesi-selatan": "IDSN",
  "sulawesi-tenggara": "IDSG",
  "bali": "IDBA",
  "nusa-tenggara-barat": "IDNB",
  "nusa-tenggara-timur": "IDNT",
  "maluku": "IDMA",
  "maluku-utara": "IDMU",
  "papua-barat": "IDPB",
  "papua": "IDPA",
  // 4 provinsi baru Papua → fallback ke terdekat
  "papua-barat-daya": "IDPB",
  "papua-tengah": "IDPA",
  "papua-pegunungan": "IDPA",
  "papua-selatan": "IDPA",
};

// Bounding box dihitung otomatis dari path masing-masing provinsi
const VIEWBOXES: Record<string, string> = {
  "IDAC": "41.5 12.7 72.6 85.3",
  "IDSU": "82.0 44.8 74.9 104.6",
  "IDSB": "112.3 112.3 72.2 91.5",
  "IDRI": "141.4 79.3 82.1 80.0",
  "IDKR": "205.7 35.3 122.6 115.6",
  "IDJA": "162.1 144.6 75.6 48.3",
  "IDBE": "160.4 174.1 62.2 72.7",
  "IDSS": "181.0 163.2 87.3 72.6",
  "IDBB": "241.5 159.3 70.6 42.7",
  "IDLA": "211.5 204.1 53.5 51.2",
  "IDBT": "241.3 246.3 40.6 30.4",
  "IDJK": "272.3 249.9 14.0 14.4",
  "IDJB": "266.2 247.0 57.8 45.9",
  "IDJT": "309.1 245.4 69.9 55.7",
  "IDYO": "338.7 279.8 23.9 20.8",
  "IDJI": "356.5 243.3 106.0 68.8",
  "IDKB": "311.7 88.6 117.4 110.2",
  "IDKT": "352.8 115.2 108.1 93.3",
  "IDKS": "423.1 156.7 52.8 76.7",
  "IDKI": "412.6 78.7 111.5 105.9",
  "IDKU": "426.8 42.8 90.2 72.9",
  "IDSA": "596.9 19.6 88.1 112.9",
  "IDGO": "558.6 109.5 54.3 22.4",
  "IDST": "525.5 103.0 95.1 99.1",
  "IDSR": "511.1 146.3 30.0 62.3",
  "IDSN": "522.9 166.2 57.1 118.7",
  "IDSG": "552.8 186.5 71.4 70.8",
  "IDBA": "425.8 289.7 33.1 23.9",
  "IDNB": "453.2 290.2 74.7 28.5",
  "IDNT": "514.6 289.9 131.2 65.3",
  "IDMA": "649.9 184.8 188.2 118.8",
  "IDMU": "620.7 77.7 112.3 109.1",
  "IDPB": "727.8 108.5 117.8 114.5",
  "IDPA": "817.2 142.2 141.3 176.5",
};

interface ProvinceMapIconProps {
  slug: string;
  className?: string;
}

export default function ProvinceMapIcon({ slug, className }: ProvinceMapIconProps) {
  const code = SLUG_TO_CODE[slug];
  const entry = code ? (mapPaths as Record<string, { name: string; d: string }>)[code] : null;
  const viewBox = code ? VIEWBOXES[code] : null;

  if (!entry?.d || !viewBox) {
    // Fallback: blob generik
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path d="M50 18 C28 18 14 34 14 54 C14 72 30 84 50 84 C70 84 86 72 86 54 C86 34 72 18 50 18Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={entry.name}
    >
      <path d={entry.d} />
    </svg>
  );
}