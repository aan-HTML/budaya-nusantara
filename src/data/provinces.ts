export type TribePillar = {
  name: string;
  description: string;
  image: string; // Wikimedia Commons Special:FilePath URL
};

export type Tribe = {
  name: string;
  overview: string;
  pakaianAdat: TribePillar;
  rumahAdat: TribePillar;
  upacaraAdat: TribePillar;
  makanan: TribePillar;
};

export type Region =
  | "Sumatera"
  | "Jawa"
  | "Kalimantan"
  | "Sulawesi"
  | "Bali & Nusa Tenggara"
  | "Maluku & Papua";

export type Province = {
  /** URL slug, kebab-case */
  slug: string;
  /** Display name */
  name: string;
  /** Capital city */
  capital: string;
  /** Region grouping */
  region: Region;
  /** Map polygon ID from src/data/mapPaths.json. May be null for new pemekaran provinces. */
  mapId: string | null;
  /** When the province formally joined the Republic */
  established: number;
  /** One-paragraph cultural overview */
  overview: string;
  /** Traditional clothing */
  pakaianAdat: { name: string; description: string };
  /** Traditional house */
  rumahAdat: { name: string; description: string };
  /** Traditional ceremony */
  upacaraAdat: { name: string; description: string };
  /** Iconic local food */
  makanan: { name: string; description: string };
  /** Famous fact / fun trivia */
  fact: string;
  /** Accent emoji used as visual marker */
  emoji: string;
  /** Sub-ethnic groups with their own cultural pillars */
  tribes?: Tribe[];
};

export const provinces: Province[] = [
  // ===== SUMATERA =====
  {
    slug: "aceh",
    name: "Aceh",
    capital: "Banda Aceh",
    region: "Sumatera",
    mapId: "IDAC",
    established: 1956,
    overview:
      "Provinsi paling barat Indonesia yang dijuluki Serambi Mekkah, kaya akan tradisi Islam yang berpadu dengan kearifan lokal Melayu pesisir.",
    pakaianAdat: {
      name: "Ulee Balang",
      description:
        "Busana kebesaran kaum bangsawan Aceh dengan sulaman emas, ditutup tudung berhias dan rencong di pinggang.",
    },
    rumahAdat: {
      name: "Rumoh Aceh",
      description:
        "Rumah panggung kayu tinggi tanpa paku dengan ukiran khas, dirancang tahan gempa dan sirkulasi udara tropis.",
    },
    upacaraAdat: {
      name: "Peusijuek",
      description:
        "Ritual tepung tawar untuk memohon berkah pada momen penting seperti pernikahan, kelulusan, atau pindah rumah.",
    },
    makanan: {
      name: "Mie Aceh",
      description:
        "Mie kuning tebal yang ditumis dengan bumbu kari pekat, daging atau seafood, biasanya disajikan dengan emping dan acar.",
    },
    fact: "Aceh adalah satu-satunya provinsi yang menerapkan hukum syariah secara resmi.",
    emoji: "🕌",
  },
  {
    slug: "sumatera-utara",
    name: "Sumatera Utara",
    capital: "Medan",
    region: "Sumatera",
    mapId: "IDSU",
    established: 1948,
    overview:
      "Tanah Batak yang membentang dari pesisir Melayu hingga Danau Toba, rumah bagi banyak suku dengan tradisi musik dan kain tenun yang kuat.",
    pakaianAdat: {
      name: "Ulos",
      description:
        "Kain tenun sakral Batak yang ditenun dengan benang katun dan diberi makna filosofis dalam setiap motifnya.",
    },
    rumahAdat: {
      name: "Rumah Bolon",
      description:
        "Rumah panggung besar khas Batak Toba dengan atap melengkung menyerupai punggung kerbau, dihiasi gorga warna merah-hitam-putih.",
    },
    upacaraAdat: {
      name: "Mangulosi",
      description:
        "Tradisi memberikan ulos kepada keluarga sebagai simbol restu, perlindungan, dan kasih sayang antar generasi.",
    },
    makanan: {
      name: "Bika Ambon",
      description:
        "Kue manis bertekstur berserat dari Medan, dibuat dengan tape singkong dan santan, beraroma daun pandan dan jeruk purut.",
    },
    fact: "Danau Toba adalah danau vulkanik terbesar di dunia, terbentuk dari letusan supervolcano sekitar 74.000 tahun lalu.",
    emoji: "🏞️",
  },
  {
    slug: "sumatera-barat",
    name: "Sumatera Barat",
    capital: "Padang",
    region: "Sumatera",
    mapId: "IDSB",
    established: 1957,
    overview:
      "Negeri Minangkabau yang menganut sistem matrilineal, terkenal dengan masakan pedas berempah dan arsitektur beratap gonjong.",
    pakaianAdat: {
      name: "Bundo Kanduang",
      description:
        "Busana perempuan Minang dengan tingkuluak tanduak menyerupai atap rumah gadang, melambangkan kewibawaan ibu.",
    },
    rumahAdat: {
      name: "Rumah Gadang",
      description:
        "Rumah panjang dengan atap bertingkat menyerupai tanduk kerbau, sebagai pusat kehidupan keluarga matrilineal.",
    },
    upacaraAdat: {
      name: "Tabuik",
      description:
        "Festival tahunan di Pariaman untuk memperingati gugurnya Husain bin Ali, ditutup dengan menghanyutkan tabuik ke laut.",
    },
    makanan: {
      name: "Rendang",
      description:
        "Daging sapi dimasak lambat dalam santan dan rempah hingga kering dan beraroma kuat, dinobatkan UNESCO sebagai warisan kuliner.",
    },
    fact: "Rendang pernah dinobatkan sebagai makanan terenak di dunia versi CNN.",
    emoji: "🍛",
  },
  {
    slug: "riau",
    name: "Riau",
    capital: "Pekanbaru",
    region: "Sumatera",
    mapId: "IDRI",
    established: 1957,
    overview:
      "Pusat kebudayaan Melayu pesisir timur Sumatera, di mana pantun, syair, dan tarian Zapin tetap hidup di tengah modernisasi.",
    pakaianAdat: {
      name: "Teluk Belanga",
      description:
        "Busana Melayu pria berupa baju longgar dengan kain samping, dipadukan tanjak sebagai penutup kepala bermartabat.",
    },
    rumahAdat: {
      name: "Selaso Jatuh Kembar",
      description:
        "Rumah panggung Melayu dengan dua selasar di kanan-kiri rumah induk, sebagai tempat berkumpul keluarga besar.",
    },
    upacaraAdat: {
      name: "Bakar Tongkang",
      description:
        "Ritual tahunan masyarakat Tionghoa-Melayu di Bagansiapiapi, membakar replika tongkang sebagai ungkapan syukur.",
    },
    makanan: {
      name: "Gulai Ikan Patin",
      description:
        "Ikan patin segar dimasak dalam kuah santan kuning berempah dengan asam kandis, khas tepi sungai Kampar.",
    },
    fact: "Bahasa Melayu Riau adalah salah satu sumber utama Bahasa Indonesia modern.",
    emoji: "🌊",
  },
  {
    slug: "kepulauan-riau",
    name: "Kepulauan Riau",
    capital: "Tanjung Pinang",
    region: "Sumatera",
    mapId: "IDKR",
    established: 2002,
    overview:
      "Gugusan pulau di Selat Malaka yang menjadi titik pertemuan budaya Melayu, Tionghoa, India, dan modernitas Singapura.",
    pakaianAdat: {
      name: "Kebaya Labuh",
      description:
        "Kebaya panjang khas Melayu Kepri dengan kerah cekak musang, anggun untuk perempuan dewasa.",
    },
    rumahAdat: {
      name: "Rumah Belah Bubung",
      description:
        "Rumah panggung kayu beratap bumbung lipat di atas air atau pesisir, menyesuaikan iklim laut.",
    },
    upacaraAdat: {
      name: "Tepuk Tepung Tawar",
      description:
        "Doa selamat dengan menabur beras kunyit dan air mawar untuk mengiringi pernikahan atau khatam Al-Qur'an.",
    },
    makanan: {
      name: "Gonggong",
      description:
        "Sejenis siput laut yang direbus dan dicocol dengan sambal asam pedas — makanan ikonik kota Tanjung Pinang.",
    },
    fact: "Pulau Penyengat menyimpan naskah Gurindam Dua Belas karya Raja Ali Haji.",
    emoji: "🐚",
  },
  {
    slug: "jambi",
    name: "Jambi",
    capital: "Jambi",
    region: "Sumatera",
    mapId: "IDJA",
    established: 1957,
    overview:
      "Tanah Sepucuk Jambi Sembilan Lurah dengan jejak Kerajaan Melayu Kuno, batik khas, dan suku pedalaman Anak Dalam.",
    pakaianAdat: {
      name: "Baju Kurung Tanggung",
      description:
        "Baju kurung Melayu dengan sulaman benang emas, dilengkapi kain songket dan selempang.",
    },
    rumahAdat: {
      name: "Rumah Kajang Lako",
      description:
        "Rumah panggung berbentuk persegi panjang dengan atap melengkung khas Suku Bathin, beratap ijuk.",
    },
    upacaraAdat: {
      name: "Besale",
      description:
        "Ritual penyembuhan tradisional Suku Anak Dalam yang dipimpin dukun untuk memohon kesembuhan dari roh leluhur.",
    },
    makanan: {
      name: "Tempoyak",
      description:
        "Daging durian yang difermentasi, dimasak dengan ikan patin atau gulai, beraroma tajam khas pedalaman Sumatera.",
    },
    fact: "Candi Muaro Jambi adalah kompleks candi Buddha terluas di Asia Tenggara.",
    emoji: "🏛️",
  },
  {
    slug: "bengkulu",
    name: "Bengkulu",
    capital: "Bengkulu",
    region: "Sumatera",
    mapId: "IDBE",
    established: 1968,
    overview:
      "Provinsi pesisir barat dengan jejak kolonial Inggris, perpaduan budaya Rejang, Serawai, dan Melayu, serta bunga raksasa Rafflesia.",
    pakaianAdat: {
      name: "Baju Kurung Bengkulu",
      description:
        "Baju kurung beludru merah dengan sulaman emas, melambangkan keagungan adat Rejang dan Melayu Bengkulu.",
    },
    rumahAdat: {
      name: "Rumah Bubungan Lima",
      description:
        "Rumah panggung beratap melengkung lima sisi dengan tangga depan, mencerminkan struktur sosial keluarga.",
    },
    upacaraAdat: {
      name: "Tabot",
      description:
        "Festival 1–10 Muharram untuk mengenang gugurnya Hasan-Husain, ditutup dengan melarung tabot ke laut.",
    },
    makanan: {
      name: "Pendap",
      description:
        "Ikan dibumbui kelapa parut dan cabai, dibungkus daun talas, lalu direbus berjam-jam hingga meresap.",
    },
    fact: "Bunga Rafflesia arnoldii — bunga terbesar di dunia — pertama kali ditemukan di Bengkulu pada 1818.",
    emoji: "🌺",
  },
  {
    slug: "sumatera-selatan",
    name: "Sumatera Selatan",
    capital: "Palembang",
    region: "Sumatera",
    mapId: "IDSS",
    established: 1946,
    overview:
      "Bumi Sriwijaya, kerajaan maritim Buddha terbesar di Asia Tenggara, dengan warisan songket emas dan Sungai Musi yang membelah Palembang.",
    pakaianAdat: {
      name: "Aesan Gede",
      description:
        "Busana pengantin Palembang serba emas dengan mahkota Aesan, melambangkan kejayaan zaman Sriwijaya.",
    },
    rumahAdat: {
      name: "Rumah Limas",
      description:
        "Rumah panggung kayu unglen dengan atap limas dan lantai bertingkat, lambang tata krama bertamu.",
    },
    upacaraAdat: {
      name: "Sedekah Rame",
      description:
        "Tradisi gotong royong masyarakat Palembang membersihkan kampung dan menggelar doa bersama menjelang panen.",
    },
    makanan: {
      name: "Pempek",
      description:
        "Adonan ikan dan sagu dikukus atau digoreng, disajikan dengan kuah cuko hitam pedas-asam-manis.",
    },
    fact: "Jembatan Ampera dibangun tahun 1962 dan dulunya bagian tengahnya bisa diangkat untuk dilewati kapal besar.",
    emoji: "🌉",
  },
  {
    slug: "bangka-belitung",
    name: "Kepulauan Bangka Belitung",
    capital: "Pangkalpinang",
    region: "Sumatera",
    mapId: "IDBB",
    established: 2000,
    overview:
      "Pulau timah dengan pantai berbatu granit ikonik, perpaduan budaya Melayu dan Tionghoa peranakan yang harmonis.",
    pakaianAdat: {
      name: "Paksian",
      description:
        "Busana pengantin perempuan dengan mahkota Paksian dan baju kurung beludru, dipengaruhi gaya Tionghoa-Arab.",
    },
    rumahAdat: {
      name: "Rumah Rakit",
      description:
        "Rumah terapung di sungai/pesisir yang ditambatkan ke daratan, hunian khas masyarakat sungai dan laut.",
    },
    upacaraAdat: {
      name: "Buang Jong",
      description:
        "Ritual Suku Sawang melepas perahu kecil berisi sesaji ke laut untuk memohon keselamatan para nelayan.",
    },
    makanan: {
      name: "Mie Bangka",
      description:
        "Mie kuning kering dengan topping ayam, baso ikan, kecap, dan kuah kaldu terpisah — gaya peranakan khas.",
    },
    fact: "Pantai Tanjung Tinggi di Belitung menjadi lokasi syuting film Laskar Pelangi.",
    emoji: "🏖️",
  },
  {
    slug: "lampung",
    name: "Lampung",
    capital: "Bandar Lampung",
    region: "Sumatera",
    mapId: "IDLA",
    established: 1964,
    overview:
      "Gerbang Sumatera dengan budaya Pepadun dan Saibatin, kain tapis bersulam emas, dan ikon Gajah Way Kambas.",
    pakaianAdat: {
      name: "Tulang Bawang",
      description:
        "Busana adat Pepadun dengan mahkota Siger emas berlekuk sembilan, simbol gunung dan pemujaan leluhur.",
    },
    rumahAdat: {
      name: "Nuwo Sesat",
      description:
        "Balai pertemuan adat berbentuk panggung beratap ijuk, tempat para penyimbang bermusyawarah.",
    },
    upacaraAdat: {
      name: "Cakak Pepadun",
      description:
        "Upacara penobatan gelar adat dengan menaiki pepadun (singgasana kayu), sebagai simbol kewibawaan.",
    },
    makanan: {
      name: "Seruit",
      description:
        "Ikan bakar (biasanya baung atau patin) yang dicampur sambal terasi, tempoyak, dan mangga muda — disantap ramai-ramai.",
    },
    fact: "Way Kambas adalah salah satu lokasi konservasi gajah Sumatera tertua di Indonesia.",
    emoji: "🐘",
  },
  // ===== JAWA =====
  {
    slug: "banten",
    name: "Banten",
    capital: "Serang",
    region: "Jawa",
    mapId: "IDBT",
    established: 2000,
    overview:
      "Tanah Kesultanan Banten dengan tradisi Debus, masyarakat Baduy yang memilih hidup selaras alam, dan pesisir Anyer.",
    pakaianAdat: {
      name: "Pangsi",
      description:
        "Setelan baju dan celana hitam longgar yang dikenakan jawara Banten, sederhana namun gagah.",
    },
    rumahAdat: {
      name: "Sulah Nyanda",
      description:
        "Rumah panggung Suku Baduy dari kayu, bambu, dan ijuk — dibangun tanpa paku selaras prinsip pikukuh.",
    },
    upacaraAdat: {
      name: "Seba Baduy",
      description:
        "Tradisi tahunan masyarakat Baduy berjalan kaki ke ibukota provinsi untuk menyerahkan hasil bumi sebagai bentuk silaturahmi.",
    },
    makanan: {
      name: "Sate Bandeng",
      description:
        "Daging bandeng yang dilumat, dibumbui, lalu dimasukkan kembali ke kulit ikan dan dibakar — manis gurih khas Serang.",
    },
    fact: "Suku Baduy Dalam menolak listrik, kendaraan bermotor, dan sekolah formal demi menjaga adat.",
    emoji: "🌿",
  },
  {
    slug: "dki-jakarta",
    name: "DKI Jakarta",
    capital: "Jakarta",
    region: "Jawa",
    mapId: "IDJK",
    established: 1961,
    overview:
      "Ibukota Indonesia, melting pot budaya Betawi, peranakan, dan perantauan Nusantara yang dinamis dan kosmopolitan.",
    pakaianAdat: {
      name: "Sadaria & Kebaya Encim",
      description:
        "Pria mengenakan baju koko Sadaria dengan peci, perempuan kebaya encim peranakan dipadu kain batik betawi.",
    },
    rumahAdat: {
      name: "Rumah Kebaya",
      description:
        "Rumah Betawi beratap pelana berlipat menyerupai lipatan kebaya, dengan teras luas untuk menerima tamu.",
    },
    upacaraAdat: {
      name: "Palang Pintu",
      description:
        "Tradisi pernikahan Betawi berupa adu pantun dan pencak silat di depan pintu rumah pengantin perempuan.",
    },
    makanan: {
      name: "Kerak Telor",
      description:
        "Beras ketan dimasak dengan telur ayam/bebek, ebi, dan serundeng kelapa — dipanggang langsung di anglo arang.",
    },
    fact: "Jakarta pernah berganti nama lima kali: Sunda Kelapa, Jayakarta, Batavia, Djakarta, hingga Jakarta.",
    emoji: "🏙️",
  },
  {
    slug: "jawa-barat",
    name: "Jawa Barat",
    capital: "Bandung",
    region: "Jawa",
    mapId: "IDJB",
    established: 1950,
    overview:
      "Tanah Pasundan dengan budaya Sunda yang halus, pegunungan sejuk, dan tradisi musik angklung yang mendunia.",
    pakaianAdat: {
      name: "Pangsi & Kebaya Sunda",
      description:
        "Pria pangsi hitam dengan ikat kepala iket, perempuan kebaya berenda dipadu kain batik mega mendung.",
    },
    rumahAdat: {
      name: "Imah Julang Ngapak",
      description:
        "Rumah panggung Sunda dengan atap melebar di sisi seperti burung julang yang sedang mengepak.",
    },
    upacaraAdat: {
      name: "Seren Taun",
      description:
        "Upacara syukuran panen padi tahunan masyarakat Sunda, terutama di Cigugur Kuningan, dengan arak-arakan padi.",
    },
    makanan: {
      name: "Karedok",
      description:
        "Salad sayuran mentah seperti kacang panjang, mentimun, dan tauge dengan saus kacang segar — versi lalapan asli Sunda.",
    },
    fact: "Angklung diakui UNESCO sebagai Warisan Budaya Takbenda Dunia pada 2010.",
    emoji: "🎋",
  },
  {
    slug: "jawa-tengah",
    name: "Jawa Tengah",
    capital: "Semarang",
    region: "Jawa",
    mapId: "IDJT",
    established: 1950,
    overview:
      "Pusat peradaban Mataram Kuno hingga Kasunanan Surakarta, rumah Borobudur, batik, dan filosofi Jawa yang adiluhung.",
    pakaianAdat: {
      name: "Beskap & Kebaya Jawa",
      description:
        "Pria mengenakan beskap dengan blangkon dan keris, perempuan kebaya panjang dipadu kain jarik bermotif batik.",
    },
    rumahAdat: {
      name: "Joglo",
      description:
        "Rumah berbentuk piramida dengan empat soko guru di tengah, melambangkan empat penjuru mata angin dan kosmologi Jawa.",
    },
    upacaraAdat: {
      name: "Sekaten",
      description:
        "Perayaan Maulid Nabi di Keraton Surakarta dan Yogyakarta, ditandai gamelan Sekaten dan grebeg gunungan.",
    },
    makanan: {
      name: "Lumpia Semarang",
      description:
        "Kulit lumpia berisi rebung, telur, dan udang/ayam, hasil akulturasi kuliner Tionghoa-Jawa.",
    },
    fact: "Candi Borobudur adalah candi Buddha terbesar di dunia, dibangun pada abad ke-9.",
    emoji: "🛕",
  },
  {
    slug: "diy-yogyakarta",
    name: "DI Yogyakarta",
    capital: "Yogyakarta",
    region: "Jawa",
    mapId: "IDYO",
    established: 1950,
    overview:
      "Daerah Istimewa yang dipimpin Sultan, jantung budaya Jawa dengan keraton, batik, gamelan, dan jiwa pelajar.",
    pakaianAdat: {
      name: "Kebaya Yogya",
      description:
        "Kebaya panjang hitam atau putih dengan kain jarik motif parang, dipadu sanggul tekuk yang anggun.",
    },
    rumahAdat: {
      name: "Joglo Mataram",
      description:
        "Joglo bergaya Mataram dengan dalem, pendapa, dan pringgitan — tata ruang yang mencerminkan hierarki Jawa.",
    },
    upacaraAdat: {
      name: "Grebeg Maulud",
      description:
        "Arak-arakan gunungan hasil bumi dari Keraton ke Masjid Gedhe, lalu diperebutkan masyarakat sebagai berkah.",
    },
    makanan: {
      name: "Gudeg",
      description:
        "Nangka muda dimasak lambat dalam santan dan gula merah hingga manis legit, disajikan dengan ayam, telur, dan krecek.",
    },
    fact: "Yogyakarta adalah satu-satunya provinsi yang dipimpin oleh seorang Sultan sebagai Gubernur.",
    emoji: "👑",
  },
  {
    slug: "jawa-timur",
    name: "Jawa Timur",
    capital: "Surabaya",
    region: "Jawa",
    mapId: "IDJI",
    established: 1950,
    overview:
      "Tanah arek-arek Suroboyo, Reog Ponorogo, Tengger di Bromo, dan Madura — perpaduan keberanian dan tradisi yang kaya.",
    pakaianAdat: {
      name: "Pesa'an",
      description:
        "Setelan pria Madura: kaos belang merah-putih, celana hitam longgar, dan ikat pinggang sebagai simbol keberanian.",
    },
    rumahAdat: {
      name: "Joglo Sinom",
      description:
        "Joglo bertingkat tiga atap dengan ukiran khas Jawa Timur, mengakomodasi keluarga besar.",
    },
    upacaraAdat: {
      name: "Kasada",
      description:
        "Suku Tengger melempar hasil bumi ke kawah Bromo sebagai persembahan kepada Sang Hyang Widhi.",
    },
    makanan: {
      name: "Rawon",
      description:
        "Sup daging sapi berkuah hitam pekat dari kluwek, gurih dan kaya rempah — sajian khas Surabaya.",
    },
    fact: "Reog Ponorogo memiliki topeng Singa Barong yang beratnya bisa mencapai 50 kg.",
    emoji: "🦁",
  },
  // ===== KALIMANTAN =====
  {
    slug: "kalimantan-barat",
    name: "Kalimantan Barat",
    capital: "Pontianak",
    region: "Kalimantan",
    mapId: "IDKB",
    established: 1957,
    overview:
      "Tanah khatulistiwa dengan keberagaman Melayu, Dayak, dan Tionghoa, dialiri Sungai Kapuas — sungai terpanjang di Indonesia.",
    pakaianAdat: {
      name: "King Baba & King Bibinge",
      description:
        "Busana Dayak dari kulit kayu kapuo dengan hiasan bulu burung enggang dan manik-manik, ringan namun sarat makna.",
    },
    rumahAdat: {
      name: "Rumah Panjang",
      description:
        "Rumah panjang bersama Suku Dayak yang dapat menampung puluhan keluarga, dengan satu atap dan beranda panjang.",
    },
    upacaraAdat: {
      name: "Naik Dango",
      description:
        "Pesta syukur panen padi Dayak Kanayatn dengan menaikkan padi ke dango (lumbung) dan ritual adat.",
    },
    makanan: {
      name: "Bubur Pedas Sambas",
      description:
        "Bubur dari beras tumbuk dengan beragam sayuran dan rempah, gurih hangat khas Melayu Sambas.",
    },
    fact: "Tugu Khatulistiwa di Pontianak menjadi salah satu titik di mana matahari tepat di atas kepala dua kali setahun.",
    emoji: "🌴",
  },
  {
    slug: "kalimantan-tengah",
    name: "Kalimantan Tengah",
    capital: "Palangka Raya",
    region: "Kalimantan",
    mapId: "IDKT",
    established: 1957,
    overview:
      "Provinsi terluas dengan rimba Borneo, sungai-sungai besar, dan jantung budaya Dayak Ngaju yang spiritual.",
    pakaianAdat: {
      name: "Pakaian Adat Dayak Ngaju",
      description:
        "Rompi kulit kayu dengan ikat kepala bulu enggang, dipadu lawung dan mandau di pinggang.",
    },
    rumahAdat: {
      name: "Betang",
      description:
        "Rumah panjang panggung khas Dayak yang bisa mencapai 150 meter, simbol kebersamaan dan kehidupan komunal.",
    },
    upacaraAdat: {
      name: "Tiwah",
      description:
        "Upacara sakral Dayak Ngaju mengantar arwah leluhur ke Lewu Tatau, melibatkan tarian, musik, dan persembahan.",
    },
    makanan: {
      name: "Juhu Singkah",
      description:
        "Sayur umbut rotan muda dimasak dengan ikan baung dan terong asam, pahit-segar khas pedalaman.",
    },
    fact: "Tanjung Puting adalah pusat rehabilitasi orangutan terbesar di dunia.",
    emoji: "🦧",
  },
  {
    slug: "kalimantan-selatan",
    name: "Kalimantan Selatan",
    capital: "Banjarbaru",
    region: "Kalimantan",
    mapId: "IDKS",
    established: 1956,
    overview:
      "Tanah Banjar yang dikenal religius, dengan pasar terapung di Sungai Barito dan kerajinan kain sasirangan.",
    pakaianAdat: {
      name: "Babaju Kun Galung Pacinan",
      description:
        "Busana pengantin Banjar yang dipengaruhi gaya Tionghoa dan Arab, dengan mahkota emas berhias bunga.",
    },
    rumahAdat: {
      name: "Bubungan Tinggi",
      description:
        "Rumah Banjar dengan atap menjulang tinggi nyaris vertikal di atas, simbol kewibawaan dan kebesaran.",
    },
    upacaraAdat: {
      name: "Baayun Maulid",
      description:
        "Tradisi mengayun bayi dalam kain saat peringatan Maulid Nabi, sebagai doa keselamatan dan keberkahan.",
    },
    makanan: {
      name: "Soto Banjar",
      description:
        "Soto ayam berkuah bening kekuningan dengan perkedel, ketupat, dan taburan suun — beraroma kayu manis dan cengkeh.",
    },
    fact: "Pasar Terapung Lok Baintan masih beroperasi setiap pagi sejak ratusan tahun lalu.",
    emoji: "🛶",
  },
  {
    slug: "kalimantan-timur",
    name: "Kalimantan Timur",
    capital: "Samarinda",
    region: "Kalimantan",
    mapId: "IDKI",
    established: 1956,
    overview:
      "Lokasi Ibu Kota Nusantara baru, kaya energi dan budaya Dayak Kenyah, Kutai, serta Banjar pesisir.",
    pakaianAdat: {
      name: "Ta'a & Sapei Sapaq",
      description:
        "Busana Dayak Kenyah dengan rompi manik-manik dan rok khas, lengkap dengan anting telinga panjang.",
    },
    rumahAdat: {
      name: "Lamin",
      description:
        "Rumah panggung panjang Dayak Kenyah yang dapat menampung 100 jiwa, dihiasi ukiran totem khas.",
    },
    upacaraAdat: {
      name: "Erau",
      description:
        "Pesta budaya Kerajaan Kutai Kartanegara dengan ritual belian, tarian, dan perang kembang.",
    },
    makanan: {
      name: "Nasi Bekepor",
      description:
        "Nasi Kutai dimasak dengan ikan asin, rempah, dan minyak sayur, biasanya disajikan dalam ketel.",
    },
    fact: "Ibu Kota Nusantara (IKN) sedang dibangun di Penajam Paser Utara, Kaltim.",
    emoji: "🏗️",
  },
  {
    slug: "kalimantan-utara",
    name: "Kalimantan Utara",
    capital: "Tanjung Selor",
    region: "Kalimantan",
    mapId: "IDKU",
    established: 2012,
    overview:
      "Provinsi termuda di Kalimantan, berbatasan langsung dengan Malaysia, kaya budaya Dayak Tidung, Bulungan, dan Tahol.",
    pakaianAdat: {
      name: "Baju Tidung",
      description:
        "Busana adat Tidung dengan kain sulam emas dan hiasan kepala khas pesisir Sebatik.",
    },
    rumahAdat: {
      name: "Baloy",
      description:
        "Rumah panggung Suku Tidung yang luas dengan empat ruang utama untuk fungsi adat berbeda.",
    },
    upacaraAdat: {
      name: "Iraw Tengkayu",
      description:
        "Pesta adat Suku Tidung di Tarakan, melarung padaw tuju dulung sebagai bentuk syukur kepada laut.",
    },
    makanan: {
      name: "Tudai",
      description:
        "Sejenis kerang besar dari pesisir Bulungan, dibakar atau dimasak bumbu pedas — kekayaan kuliner laut Kaltara.",
    },
    fact: "Kaltara adalah provinsi termuda di Indonesia hingga pemekaran Papua tahun 2022.",
    emoji: "🌅",
  },
  // ===== SULAWESI =====
  {
    slug: "sulawesi-utara",
    name: "Sulawesi Utara",
    capital: "Manado",
    region: "Sulawesi",
    mapId: "IDSA",
    established: 1964,
    overview:
      "Bumi Nyiur Melambai dengan budaya Minahasa, Sangihe, dan Talaud, terkenal akan kuliner pedas dan bawah laut Bunaken.",
    pakaianAdat: {
      name: "Wuyang & Kebaya Manado",
      description:
        "Pria mengenakan baju Wuyang dari serat pisang/nanas, perempuan kebaya berenda Eropa-Minahasa.",
    },
    rumahAdat: {
      name: "Walewangko",
      description:
        "Rumah panggung Minahasa dari kayu cempaka tanpa paku, dengan dua tangga depan kembar.",
    },
    upacaraAdat: {
      name: "Pengucapan Syukur",
      description:
        "Pesta panen tahunan Minahasa dengan kebaktian gereja, makan bersama, dan kunjungan antar rumah.",
    },
    makanan: {
      name: "Tinutuan",
      description:
        "Bubur Manado dari labu kuning, jagung, kangkung, kemangi, dan singkong — sehat, hangat, dan ikonik.",
    },
    fact: "Taman Laut Bunaken memiliki lebih dari 70 jenis terumbu karang dan 2.500 spesies ikan.",
    emoji: "🐠",
  },
  {
    slug: "gorontalo",
    name: "Gorontalo",
    capital: "Gorontalo",
    region: "Sulawesi",
    mapId: "IDGO",
    established: 2000,
    overview:
      "Serambi Madinah-nya Indonesia Timur, dengan masyarakat religius dan tradisi adat yang masih kental.",
    pakaianAdat: {
      name: "Bili'u & Mukuta",
      description:
        "Busana pengantin Gorontalo dengan mahkota Bili'u (perempuan) dan Mukuta (pria) berhiaskan emas.",
    },
    rumahAdat: {
      name: "Dulohupa",
      description:
        "Balai musyawarah adat Gorontalo dari kayu, beratap pelana, tempat pengambilan keputusan kerajaan dahulu.",
    },
    upacaraAdat: {
      name: "Tumbilotohe",
      description:
        "Tradisi memasang ribuan lampu minyak menjelang Idul Fitri, menerangi seluruh kampung.",
    },
    makanan: {
      name: "Binte Biluhuta",
      description:
        "Sup jagung dengan ikan cakalang, kelapa parut, dan kemangi — segar manis pedas khas Gorontalo.",
    },
    fact: "Gorontalo memekarkan diri dari Sulawesi Utara pada tahun 2000.",
    emoji: "🕯️",
  },
  {
    slug: "sulawesi-tengah",
    name: "Sulawesi Tengah",
    capital: "Palu",
    region: "Sulawesi",
    mapId: "IDST",
    established: 1964,
    overview:
      "Tanah Kaili dan Lore Lindu dengan patung megalitik kuno, kain Donggala, dan keragaman suku pegunungan.",
    pakaianAdat: {
      name: "Nggembe",
      description:
        "Baju longgar perempuan Kaili dari kain sutra Donggala, dipadu sarung tenun dan sanggul.",
    },
    rumahAdat: {
      name: "Tambi",
      description:
        "Rumah panggung kayu Suku Lore beratap ijuk segitiga curam, terdiri dari satu ruangan luas tanpa sekat.",
    },
    upacaraAdat: {
      name: "Padungku",
      description:
        "Pesta panen masyarakat Pamona dengan tarian dero dan makan bersama hasil bumi.",
    },
    makanan: {
      name: "Kaledo",
      description:
        "Sup tulang sapi berkuah bening pedas asam, disantap dengan ubi kayu rebus — khas Palu.",
    },
    fact: "Lembah Bada di Lore Lindu memiliki ratusan patung megalitik berusia ribuan tahun.",
    emoji: "🗿",
  },
  {
    slug: "sulawesi-barat",
    name: "Sulawesi Barat",
    capital: "Mamuju",
    region: "Sulawesi",
    mapId: "IDSR",
    established: 2004,
    overview:
      "Tanah Mandar yang dikenal sebagai pelaut ulung dengan perahu sandeq, dan tenun sutra warna-warni.",
    pakaianAdat: {
      name: "Pattuqduq Towaine",
      description:
        "Busana adat Mandar dengan baju pokko sutra dan sarung tenun, dipakai dalam tarian Pattuqduq.",
    },
    rumahAdat: {
      name: "Boyang",
      description:
        "Rumah panggung Mandar dengan tangga depan dan ukiran khas, mencerminkan stratifikasi sosial.",
    },
    upacaraAdat: {
      name: "Sayyang Pattu'du",
      description:
        "Arak-arakan kuda menari membawa anak-anak yang khatam Al-Qur'an, diiringi rebana dan pantun Mandar.",
    },
    makanan: {
      name: "Jepa",
      description:
        "Roti pipih dari ubi kayu dan kelapa, dimasak di tungku tanah liat — kuliner pelaut Mandar.",
    },
    fact: "Perahu Sandeq Mandar dikenal sebagai perahu layar tradisional tercepat di Asia Tenggara.",
    emoji: "⛵",
  },
  {
    slug: "sulawesi-selatan",
    name: "Sulawesi Selatan",
    capital: "Makassar",
    region: "Sulawesi",
    mapId: "IDSN",
    established: 1960,
    overview:
      "Tanah Bugis-Makassar dan Toraja, terkenal dengan kapal Phinisi, rumah Tongkonan, dan upacara Rambu Solo' yang megah.",
    pakaianAdat: {
      name: "Baju Bodo",
      description:
        "Baju perempuan Bugis-Makassar berbentuk segi empat tipis, salah satu busana tertua di dunia.",
    },
    rumahAdat: {
      name: "Tongkonan",
      description:
        "Rumah panggung Toraja dengan atap melengkung menyerupai perahu, dihiasi tanduk kerbau dan ukiran pa'.",
    },
    upacaraAdat: {
      name: "Rambu Solo'",
      description:
        "Upacara pemakaman Toraja yang berlangsung berhari-hari dengan ratusan kerbau sebagai persembahan menuju Puya.",
    },
    makanan: {
      name: "Coto Makassar",
      description:
        "Sup daging dan jeroan sapi berkuah kacang dengan rempah lengkap, disantap dengan ketupat atau buras.",
    },
    fact: "Kapal Phinisi diakui UNESCO sebagai Warisan Budaya Takbenda Dunia pada 2017.",
    emoji: "⛵",
  },
  {
    slug: "sulawesi-tenggara",
    name: "Sulawesi Tenggara",
    capital: "Kendari",
    region: "Sulawesi",
    mapId: "IDSG",
    established: 1964,
    overview:
      "Bumi Anoa dan kerajaan Buton, kaya pulau eksotis Wakatobi dan tradisi Tolaki, Muna, serta Buton.",
    pakaianAdat: {
      name: "Babu Nggawi",
      description:
        "Busana adat Tolaki perempuan dengan baju pendek dan sarung tenun, dipadu mahkota emas.",
    },
    rumahAdat: {
      name: "Banua Tada",
      description:
        "Rumah panggung Suku Buton dari kayu, dirancang tanpa paku dan tahan gempa.",
    },
    upacaraAdat: {
      name: "Posuo",
      description:
        "Ritual pingitan gadis Buton selama beberapa hari sebagai persiapan menuju kedewasaan.",
    },
    makanan: {
      name: "Sinonggi",
      description:
        "Bubur sagu kenyal Suku Tolaki, disantap dengan kuah ikan kuning dan sayur.",
    },
    fact: "Kepulauan Wakatobi merupakan salah satu pusat segitiga karang dunia.",
    emoji: "🐢",
  },
  // ===== BALI & NUSA TENGGARA =====
  {
    slug: "bali",
    name: "Bali",
    capital: "Denpasar",
    region: "Bali & Nusa Tenggara",
    mapId: "IDBA",
    established: 1958,
    overview:
      "Pulau Dewata dengan agama Hindu Bali yang menyatu dalam kehidupan, pura di setiap sudut, dan seni yang adiluhung.",
    pakaianAdat: {
      name: "Payas Agung",
      description:
        "Busana pengantin Bali yang megah dengan mahkota emas berukir, dipakai dalam upacara mapandes dan pernikahan.",
    },
    rumahAdat: {
      name: "Gapura Candi Bentar",
      description:
        "Pintu gerbang khas Bali berbentuk dua candi kembar terbelah, simbol keseimbangan dunia.",
    },
    upacaraAdat: {
      name: "Ngaben",
      description:
        "Upacara kremasi Hindu Bali untuk membebaskan roh dari raga menuju moksa, dengan bade tinggi yang diarak.",
    },
    makanan: {
      name: "Babi Guling",
      description:
        "Babi dipanggang utuh dengan bumbu base genep, kulit garing dan daging beraroma rempah Bali.",
    },
    fact: "Bali memiliki lebih dari 20.000 pura, dijuluki Pulau Seribu Pura.",
    emoji: "🌺",
    tribes: [
      {
        name: "Bali",
        overview:
          "Suku Bali mayoritas memeluk Hindu Dharma yang berpadu erat dengan tradisi lokal. Kehidupan sehari-hari diwarnai upacara adat, seni, dan filosofi Tri Hita Karana — keselarasan manusia dengan Tuhan, sesama, dan alam.",
        pakaianAdat: {
          name: "Payas Agung",
          description:
            "Busana pengantin Bali paling megah: mahkota emas berukir, kain songket bersulam benang emas, dan selendang sutra. Dipakai dalam upacara mapandes (potong gigi) dan pernikahan adat.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Payas_Agung_Bali.jpg",
        },
        rumahAdat: {
          name: "Gapura Candi Bentar",
          description:
            "Gerbang khas arsitektur Bali: dua menara kembar terbelah simetris tanpa penghubung di atas, melambangkan dualitas dunia yang seimbang — positif dan negatif, sekala dan niskala.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Candi_Bentar_Besakih.jpg",
        },
        upacaraAdat: {
          name: "Ngaben",
          description:
            "Upacara kremasi Hindu Bali untuk membebaskan jiwa dari raganya menuju moksa. Jasad diarak dalam bade bertingkat, lalu dibakar bersama lembu atau sarkofagus berbentuk hewan suci.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gede_Putu_Agus_Sunantara_Ngaben_Karangasem,_Bali.jpg",
        },
        makanan: {
          name: "Babi Guling",
          description:
            "Babi muda dipanggang utuh diputar di atas bara dengan olesan bumbu base genep — campuran kunyit, jahe, lengkuas, dan puluhan rempah. Kulitnya garing, dagingnya meresap bumbu.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Babi_Guling_with_Sate_Lilit.JPG",
        },
      },
      {
        name: "Bali Aga",
        overview:
          "Bali Aga (Bali Mula) adalah penduduk asli Bali sebelum pengaruh Majapahit masuk. Mereka menjaga tradisi pra-Hindu yang lebih tua, hidup di desa-desa terpencil seperti Tenganan dan Trunyan dengan adat yang sangat ketat.",
        pakaianAdat: {
          name: "Kain Gringsing",
          description:
            "Kain tenun ganda (double ikat) yang hanya dibuat di Desa Tenganan, Karangasem. Proses pembuatannya bisa memakan waktu bertahun-tahun. Motif geometrisnya diyakini memiliki kekuatan magis pelindung.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gringsing_textile_Bali.jpg",
        },
        rumahAdat: {
          name: "Desa Adat Tenganan",
          description:
            "Desa tertutup Bali Aga di Karangasem dengan tata ruang yang tak berubah selama berabad-abad. Rumah-rumah berjajar simetris menghadap utara-selatan, berpagar batu merah tanpa ornamen berlebihan.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tenganan_village_Bali.jpg",
        },
        upacaraAdat: {
          name: "Mekare-kare (Perang Pandan)",
          description:
            "Ritual tahunan pemuda Tenganan berperang menggunakan daun pandan berduri di tubuh lawan. Darah yang mengalir dipersembahkan kepada Dewa Indra. Peserta tidak menunjukkan rasa sakit sebagai bentuk keteguhan.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Perang_pandan_Tenganan.jpg",
        },
        makanan: {
          name: "Ayam Betutu",
          description:
            "Ayam utuh diisi bumbu base genep yang telah dihaluskan, dibungkus daun pisang berlapis pelepah pinang, lalu dipanggang dalam sekam padi selama 8–12 jam. Rasanya jauh lebih dalam dari babi guling.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayam_betutu.jpg",
        },
      },
    ],
  },
  {
    slug: "nusa-tenggara-barat",
    name: "Nusa Tenggara Barat",
    capital: "Mataram",
    region: "Bali & Nusa Tenggara",
    mapId: "IDNB",
    established: 1958,
    overview:
      "Pulau Lombok dan Sumbawa dengan budaya Sasak, Samawa, dan Mbojo, masjid-masjid kuno, dan Gunung Rinjani.",
    pakaianAdat: {
      name: "Lambung & Pegon",
      description:
        "Perempuan Sasak mengenakan Lambung hitam dengan kain songket, pria mengenakan Pegon dengan sapuk khas.",
    },
    rumahAdat: {
      name: "Uma Lengge",
      description:
        "bangunan berbentuk kerucut tinggi setinggi 5-7 meter dengan atap alang-alang yang menjuntai hingga hampir ke tanah.",
    },
    upacaraAdat: {
      name: "Bau Nyale",
      description:
        "Tradisi tahunan masyarakat Lombok menangkap cacing laut Nyale di pantai Selatan, jelmaan Putri Mandalika.",
    },
    makanan: {
      name: "Ayam Taliwang",
      description:
        "Ayam kampung muda dibakar dengan sambal cabai rawit pedas, biasanya disajikan dengan plecing kangkung.",
    },
    fact: "Suku Sasak Sade masih membersihkan lantai rumah dengan kotoran kerbau hingga kini.",
    emoji: "🌶️",
    tribes: [
      {
        name: "Sasak",
        overview:
          "Suku terbesar di Lombok, mayoritas Muslim dengan tradisi Islam yang berpadu kuat dengan adat pra-Islam. Dikenal dengan tenun songket, tari gandrung, dan tradisi unik melarikan calon istri (merarik) sebagai bagian adat pernikahan.",
        pakaianAdat: {
          name: "Lambung & Pegon",
          description:
            "Perempuan Sasak mengenakan baju Lambung hitam polos berlengan panjang dipadu kain songket warna cerah. Pria memakai baju Pegon (jas hitam) dengan sapuk — ikat kepala khas berbentuk runcing di sisi kiri.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pakaian_adat_Sasak_Lombok.jpg",
        },
        rumahAdat: {
          name: "Bale Tani",
          description:
            "Rumah tradisional rakyat Sasak berbentuk persegi dengan dinding anyaman bambu dan atap alang-alang. Lantainya dilapisi tanah liat yang dicampur abu dan kotoran kerbau — terbukti kuat, tahan rayap, dan nyaman.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_Sasak_Village_Sade_houses.JPG",
        },
        upacaraAdat: {
          name: "Peresean",
          description:
            "Seni pertarungan khas Lombok: dua pria bertelanjang dada saling memukul menggunakan rotan (penjalin) sambil menangkis dengan perisai kulit kerbau (ende). Bukan sekadar olahraga — ini ritual memohon hujan di musim kemarau.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/%22Tari_Peresean%22_Sasak_Tribe.jpg",
        },
        makanan: {
          name: "Ayam Taliwang",
          description:
            "Ayam kampung muda dibelah kupu-kupu lalu dibakar dengan sambal cabai rawit, bawang merah, terasi, dan kencur. Pedas membakar, gurih, dan wajib disajikan bersama plecing kangkung yang segar.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayam_bakar_Taliwang.jpg",
        },
      },
      {
        name: "Samawa",
        overview:
          "Suku Sumbawa mendiami sebagian besar Pulau Sumbawa bagian barat. Dikenal sebagai pelaut ulung dan peternak kerbau tangguh. Bahasa Samawa berbeda jauh dari Sasak, mencerminkan asal-usul budaya yang berbeda.",
        pakaianAdat: {
          name: "Lamung Pene & Deker",
          description:
            "Perempuan Samawa mengenakan baju Lamung Pene berwarna cerah dengan hiasan manik-manik, dipadu sarung tenun bermotif. Pria memakai baju Deker dengan ikat kepala khas dan keris di pinggang.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pakaian_adat_Sumbawa.jpg",
        },
        rumahAdat: {
          name: "Istana Dalam Loka",
          description:
            "Istana kayu khas Kesultanan Sumbawa di Sumbawa Besar, dibangun tanpa paku dengan 99 tiang kayu jati sebagai simbol 99 Asmaul Husna. Dibangun sekitar tahun 1885, kini menjadi museum dan warisan budaya nasional.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dalam_Loka_Sumbawa.jpg",
        },
        upacaraAdat: {
          name: "Barapan Kebo",
          description:
            "Pacuan kerbau khas Sumbawa: dua kerbau ditunggangi joki cilik berlari kencang di sawah berlumpur mengejar tonggak finish. Bukan sekadar perlombaan — ini syukuran panen dan permohonan berkah untuk musim tanam.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Barapan_kebo_Sumbawa.jpg",
        },
        makanan: {
          name: "Sepat",
          description:
            "Sup asam segar khas Sumbawa dari ikan atau daging rebus yang dicampur belimbing wuluh, terong, dan aneka sayuran. Kuahnya bening sedikit asam dan pedas — cocok dimakan saat siang terik.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sepat_Sumbawa.jpg",
        },
      },
      {
        name: "Mbojo",
        overview:
          "Suku Bima (Mbojo) mendiami ujung timur Pulau Sumbawa dan Pulau Sumbawa kecil. Kesultanan Bima pernah menjadi kekuatan besar di kawasan timur Nusantara, meninggalkan tradisi Islam yang kuat dan arsitektur istana yang megah.",
        pakaianAdat: {
          name: "Rimpu",
          description:
            "Cara berpakaian unik perempuan Bima menggunakan dua lembar sarung: satu dililitkan di tubuh, satu menutupi kepala hingga wajah menyerupai cadar. Rimpu Mpida menutup seluruh wajah kecuali mata, Rimpu Colo membuka wajah.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rimpu_Bima.jpg",
        },
        rumahAdat: {
          name: "Uma Lengge",
          description:
            "Rumah tradisional Bima berbentuk kerucut setinggi 5–7 meter dengan atap alang-alang menjuntai hampir ke tanah. Bangunan yang sama berfungsi sebagai lumbung padi di masa lalu — lokasinya di Desa Maria, Wawo.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Uma_Lengge_Bima.jpg",
        },
        upacaraAdat: {
          name: "Hanta U'a Pua",
          description:
            "Ritual tahunan Kesultanan Bima memperingati masuknya Islam ke tanah Bima. Arak-arakan besar membawa payung kebesaran Sultan (Uma Lengge) melalui jalanan kota, diiringi musik tradisional dan doa-doa.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hanta_Ua_Pua_Bima.jpg",
        },
        makanan: {
          name: "Palumara",
          description:
            "Gulai ikan berkuah kuning kemerahan khas Bima dengan bumbu kunyit, cabai merah, asam jawa, dan serai. Ikannya biasanya ikan kakap atau tongkol segar. Disajikan panas dengan nasi jagung atau nasi putih.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Palumara_Bima.jpg",
        },
      },
    ],
  },
  {
    slug: "nusa-tenggara-timur",
    name: "Nusa Tenggara Timur",
    capital: "Kupang",
    region: "Bali & Nusa Tenggara",
    mapId: "IDNT",
    established: 1958,
    overview:
      "Provinsi kepulauan dengan Pulau Komodo, kain tenun ikat warna alam, dan keragaman budaya Manggarai, Sumba, Timor, hingga Flores.",
    pakaianAdat: {
      name: "Tenun Ikat NTT",
      description:
        "Kain tenun ikat khas dengan motif geometris, dilibatkan untuk sarung pria dan baju panjang perempuan.",
    },
    rumahAdat: {
      name: "Mbaru Niang",
      description:
        "Rumah kerucut lima tingkat khas Wae Rebo, terbuat dari kayu dan ijuk — diakui UNESCO sebagai warisan arsitektur.",
    },
    upacaraAdat: {
      name: "Pasola",
      description:
        "Tradisi perang kuda berlempar lembing di Sumba sebagai bagian ritual Marapu untuk kesuburan tanah.",
    },
    makanan: {
      name: "Se'i",
      description:
        "Daging sapi atau babi diasap dengan kayu kosambi selama berjam-jam, beraroma khas dan kering luar lembut dalam.",
    },
    fact: "Komodo (Varanus komodoensis) hanya hidup di Pulau Komodo, Rinca, dan beberapa pulau kecil sekitarnya.",
    emoji: "🐉",
    tribes: [
      {
        name: "Manggarai",
        overview:
          "Suku Manggarai mendiami wilayah barat Flores — dominan di Manggarai, Manggarai Barat, dan Manggarai Timur. Dikenal dengan sistem pembagian lahan melingkar (lingko) yang adil, kain songke bermotif laba-laba, dan seni bela diri Caci.",
        pakaianAdat: {
          name: "Songke",
          description:
            "Kain tenun hitam khas Manggarai dengan motif lawi jara (ekor kuda), ranggong (bunga), dan mata manuk (mata ayam) berwarna merah, kuning, dan putih. Setiap motif punya makna: laba-laba melambangkan sistem lingko tanah.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kain_Songke_Manggarai.jpg",
        },
        rumahAdat: {
          name: "Mbaru Niang",
          description:
            "Rumah adat Wae Rebo berbentuk kerucut berlapis lima, terbuat dari kayu worok dan ijuk rapat. Tingginya mencapai 15 meter. Diakui UNESCO sebagai warisan arsitektur dunia pada 2012 — desa Wae Rebo tersembunyi di pegunungan Flores.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Waerebo_2000_px.jpg",
        },
        upacaraAdat: {
          name: "Caci",
          description:
            "Pertarungan ritual Manggarai: satu pria menyerang dengan cambuk rotan, satu lagi menangkis dengan tameng kulit kerbau dan tongkat. Wajah petarung tidak boleh dilindungi — luka adalah kehormatan, bukan kekalahan.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Manggarai,_Flores_Caci_Dancer1.jpg",
        },
        makanan: {
          name: "Jagung Titi",
          description:
            "Jagung tua disangrai lalu dititi (ditumbuk-gepeng) hingga tipis dan renyah, mirip keripik. Camilan tradisional yang sudah ada sebelum penjajahan — kini menjadi oleh-oleh khas NTT yang dijual hingga keluar daerah.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagung_titi_NTT.jpg",
        },
      },
      {
        name: "Sumba",
        overview:
          "Suku Sumba di Pulau Sumba masih memegang teguh kepercayaan animisme Marapu — pemujaan leluhur dan roh alam. Ini salah satu suku dengan tradisi megalitik (kubur batu besar) yang masih hidup di dunia modern.",
        pakaianAdat: {
          name: "Hinggi & Lau",
          description:
            "Hinggi adalah selendang tenun pria Sumba dengan motif kuda, ayam, naga, dan pahlawan — tiap motif menceritakan status dan klan. Perempuan mengenakan Lau, kain sarung dengan pinggiran berwarna tebal. Pewarnanya dari tanaman alami.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tenun_Tradisional_Sumba.jpg",
        },
        rumahAdat: {
          name: "Uma Mbatangu",
          description:
            "Rumah adat Sumba dengan menara tinggi menjulang yang disebut 'rumah menara'. Fondasinya dari batu megalit besar, atapnya dari alang-alang berlapis tebal. Di bawah rumah digunakan untuk hewan ternak, di atas untuk keluarga dan leluhur.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rumah_adat_Sumba_(Uma_Bbatangu).jpg",
        },
        upacaraAdat: {
          name: "Pasola",
          description:
            "Festival perang kuda ritual Sumba setiap Februari-Maret: ratusan penunggang kuda berpakaian adat saling melempar lembing kayu dari jarak dekat. Darah yang tumpah diyakini menyuburkan tanah untuk musim tanam. Ditentukan oleh munculnya cacing Nyale.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Upacara_adat_Pasola.jpg",
        },
        makanan: {
          name: "Se'i Rusa",
          description:
            "Daging rusa diasap perlahan dengan kayu kosambi khas NTT selama beberapa jam hingga semi-kering. Rasa asapnya dalam, dagingnya lembut di dalam tapi sedikit kering di luar. Biasanya dimakan dengan sambal lu'at (cabai + terasi).",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sei_rusa_Sumba.jpg",
        },
      },
      {
        name: "Timor",
        overview:
          "Suku-suku di Pulau Timor bagian barat (Dawan, Tetun, Helong) memiliki tradisi kain tenun ikat yang kaya simbol, arsitektur bulat unik, dan upacara pertanian yang masih dijaga. Budaya Timor sangat dipengaruhi leluhur dan siklus alam.",
        pakaianAdat: {
          name: "Tais (Tenun Ikat Timor)",
          description:
            "Kain tenun ikat Timor disebut Tais — setiap motif geometris merupakan identitas klan dan wilayah. Warna dominan merah-hitam-putih. Perempuan Dawan mengenakan sarung Tais yang berat dengan pengikat perak di pinggang.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tenun_ikat_Timor_NTT.jpg",
        },
        rumahAdat: {
          name: "Ume Kbubu",
          description:
            "Rumah bulat tradisional suku Dawan berbentuk seperti setengah bola dengan rangka kayu dan atap alang-alang tebal menjuntai hingga tanah. Bentuknya melambangkan rahim ibu — tempat yang hangat dan terlindungi.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ume_kbubu_Timor.jpg",
        },
        upacaraAdat: {
          name: "Fulan Fehan",
          description:
            "Festival budaya tahunan di Belu yang menampilkan seni bela diri berkuda, tarian tradisional, dan pertunjukan tenun langsung. Menjadi ajang pertemuan seluruh klan Timor dan simbol kebangkitan budaya Timor Barat.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fulan_Fehan_Belu.jpg",
        },
        makanan: {
          name: "Se'i Babi",
          description:
            "Versi babi dari Se'i: daging babi diasap dengan kayu kosambi hingga berwarna cokelat kemerahan dan beraroma khas. Ini makanan perayaan dan 'makanan jiwa' bagi masyarakat Timor. Disajikan dengan sambal lu'at dan sayur daun ubi.",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sei_babi_Kupang.jpg",
        },
      },
    ],
  },
  // ===== MALUKU & PAPUA =====
  {
    slug: "maluku",
    name: "Maluku",
    capital: "Ambon",
    region: "Maluku & Papua",
    mapId: "IDMA",
    established: 1958,
    overview:
      "Kepulauan Rempah yang dulu menjadi rebutan dunia, dengan budaya Pela Gandong yang menyatukan Islam dan Kristen.",
    pakaianAdat: {
      name: "Baju Cele",
      description:
        "Baju perempuan Maluku berkotak merah dengan kain salele, dipakai dalam Tari Lenso dan upacara adat.",
    },
    rumahAdat: {
      name: "Baileo",
      description:
        "Balai pertemuan adat panggung tanpa dinding, tempat para tetua membahas urusan kampung.",
    },
    upacaraAdat: {
      name: "Pukul Sapu",
      description:
        "Tradisi tahunan di Negeri Mamala-Morella, pemuda saling memukul dengan sapu lidi sebagai simbol perjuangan.",
    },
    makanan: {
      name: "Papeda",
      description:
        "Bubur sagu putih kenyal yang disantap dengan kuah ikan kuning bumbu kunyit dan kemangi.",
    },
    fact: "Pala dan cengkeh dari Maluku pernah lebih mahal dari emas di Eropa pada abad ke-16.",
    emoji: "🌶️",
  },
  {
    slug: "maluku-utara",
    name: "Maluku Utara",
    capital: "Sofifi",
    region: "Maluku & Papua",
    mapId: "IDMU",
    established: 1999,
    overview:
      "Tanah empat kesultanan: Ternate, Tidore, Bacan, dan Jailolo, dengan jejak rempah dan benteng-benteng kolonial.",
    pakaianAdat: {
      name: "Manteren Lamo",
      description:
        "Busana adat Sultan Ternate dari beludru hitam berhias emas, dengan sarung tenun dan keris.",
    },
    rumahAdat: {
      name: "Sasadu",
      description:
        "Rumah adat Sahu berbentuk segi delapan tanpa dinding, dengan delapan tiang utama bermakna persaudaraan.",
    },
    upacaraAdat: {
      name: "Kololi Kie",
      description:
        "Ritual mengelilingi Gunung Gamalama oleh Kesultanan Ternate sebagai bentuk penghormatan kepada leluhur.",
    },
    makanan: {
      name: "Gohu Ikan",
      description:
        "Sashimi ala Maluku Utara: ikan tuna mentah dibumbui jeruk nipis, kemangi, cabai, dan kacang kenari.",
    },
    fact: "Ternate dan Tidore adalah dua kesultanan rempah yang memengaruhi peta dunia kolonial Eropa.",
    emoji: "🌋",
  },
  {
    slug: "papua-barat",
    name: "Papua Barat",
    capital: "Manokwari",
    region: "Maluku & Papua",
    mapId: "IDPB",
    established: 1999,
    overview:
      "Tanah Kepala Burung dengan Raja Ampat — surga laut dunia, suku-suku pesisir, dan kekayaan biota karang yang fenomenal.",
    pakaianAdat: {
      name: "Ewer",
      description:
        "Busana tradisional Papua dari serat sagu/akar dengan hiasan bulu cendrawasih dan kerang.",
    },
    rumahAdat: {
      name: "Mod Aki Aksa",
      description:
        "Rumah panggung tinggi suku Arfak dengan banyak kaki kayu, dijuluki rumah kaki seribu.",
    },
    upacaraAdat: {
      name: "Tanam Sasi",
      description:
        "Tradisi suku Marind menanam tongkat kayu di kuburan setelah 1000 hari sebagai penghormatan terakhir.",
    },
    makanan: {
      name: "Ikan Bakar Manokwari",
      description:
        "Ikan bakar dengan sambal kacang khas Manokwari yang segar pedas dengan banyak jeruk lemon.",
    },
    fact: "Raja Ampat memiliki 75% spesies karang dunia dalam satu kawasan.",
    emoji: "🐟",
  },
  {
    slug: "papua-barat-daya",
    name: "Papua Barat Daya",
    capital: "Sorong",
    region: "Maluku & Papua",
    mapId: null,
    established: 2022,
    overview:
      "Provinsi pemekaran termuda di tanah Papua, mencakup Kota Sorong dan Kepulauan Raja Ampat — gerbang barat ke surga laut.",
    pakaianAdat: {
      name: "Koteka & Sali",
      description:
        "Pakaian tradisional pria koteka dari labu kering dan perempuan sali dari serat kulit kayu.",
    },
    rumahAdat: {
      name: "Rumah Kaki Seribu",
      description:
        "Rumah panggung Arfak dengan banyak kaki kayu untuk perlindungan dari binatang dan udara dingin pegunungan.",
    },
    upacaraAdat: {
      name: "Munaba",
      description:
        "Pesta adat untuk menyambut tamu kehormatan suku Moi dengan tarian dan persembahan hasil bumi.",
    },
    makanan: {
      name: "Papeda Bungkus",
      description:
        "Papeda yang dimasak dan dibungkus daun forna, disantap dengan ikan kuah kuning.",
    },
    fact: "Papua Barat Daya resmi menjadi provinsi pada 8 Desember 2022, menjadikan Indonesia memiliki 38 provinsi.",
    emoji: "🌅",
  },
  {
    slug: "papua",
    name: "Papua",
    capital: "Jayapura",
    region: "Maluku & Papua",
    mapId: "IDPA",
    established: 1969,
    overview:
      "Bumi Cendrawasih dengan budaya Sentani, Biak, dan suku-suku pesisir, kaya seni ukir dan tarian tifa.",
    pakaianAdat: {
      name: "Koteka & Sali",
      description:
        "Pria mengenakan koteka dari labu kering, perempuan sali dari serat kulit kayu — busana asli pegunungan.",
    },
    rumahAdat: {
      name: "Honai",
      description:
        "Rumah bulat beratap jerami kerucut khas pegunungan Papua, hangat dan tahan dingin tinggi.",
    },
    upacaraAdat: {
      name: "Bakar Batu",
      description:
        "Tradisi memasak babi, ubi, dan sayur dengan batu panas di lubang tanah, simbol persaudaraan suku.",
    },
    makanan: {
      name: "Papeda dengan Ikan Kuah Kuning",
      description:
        "Bubur sagu kenyal disantap dengan ikan tongkol/kakap berkuah kunyit dan kemangi.",
    },
    fact: "Burung Cendrawasih Papua dijuluki Bird of Paradise karena keindahan bulunya yang luar biasa.",
    emoji: "🦜",
  },
  {
    slug: "papua-tengah",
    name: "Papua Tengah",
    capital: "Nabire",
    region: "Maluku & Papua",
    mapId: null,
    established: 2022,
    overview:
      "Provinsi pemekaran 2022 yang mencakup wilayah Nabire, Mimika, dan Paniai, dengan suku Mee, Moni, dan Kamoro.",
    pakaianAdat: {
      name: "Pakaian Adat Kamoro",
      description:
        "Busana dari kulit kayu dan rumput rawa dengan hiasan tulang dan bulu, dipakai dalam tarian adat.",
    },
    rumahAdat: {
      name: "Kariwari",
      description:
        "Rumah segi delapan suku Tobati-Enggros dengan atap kerucut, sebagai tempat pendidikan adat anak laki-laki.",
    },
    upacaraAdat: {
      name: "Wam",
      description:
        "Pesta babi sebagai bentuk perdamaian, persahabatan, dan persatuan suku-suku di pegunungan tengah.",
    },
    makanan: {
      name: "Sate Ulat Sagu",
      description:
        "Ulat dari batang pohon sagu yang dibakar atau ditumis — sumber protein tradisional yang gurih.",
    },
    fact: "Tambang Grasberg di Mimika adalah salah satu tambang emas terbesar di dunia.",
    emoji: "⛰️",
  },
  {
    slug: "papua-pegunungan",
    name: "Papua Pegunungan",
    capital: "Jayawijaya",
    region: "Maluku & Papua",
    mapId: null,
    established: 2022,
    overview:
      "Satu-satunya provinsi tanpa pesisir, mencakup Lembah Baliem dan suku Dani, Lani, Yali yang menjaga adat dengan kuat.",
    pakaianAdat: {
      name: "Holim & Yokal",
      description:
        "Pria suku Dani mengenakan holim (koteka), perempuan yokal — rok serat dengan tas noken di kepala.",
    },
    rumahAdat: {
      name: "Honai",
      description:
        "Rumah bulat beratap jerami untuk laki-laki suku Dani, dilengkapi perapian di tengah.",
    },
    upacaraAdat: {
      name: "Festival Lembah Baliem",
      description:
        "Pesta perang simulasi tahunan antar suku Dani-Lani-Yali, ditutup dengan tarian dan pesta babi.",
    },
    makanan: {
      name: "Hipere",
      description:
        "Ubi jalar yang dimasak dengan teknik bakar batu, makanan pokok masyarakat pegunungan tengah Papua.",
    },
    fact: "Lembah Baliem ditemukan dunia luar baru pada 1938 oleh ekspedisi Richard Archbold.",
    emoji: "🏔️",
  },
  {
    slug: "papua-selatan",
    name: "Papua Selatan",
    capital: "Merauke",
    region: "Maluku & Papua",
    mapId: null,
    established: 2022,
    overview:
      "Provinsi pemekaran selatan Papua dengan suku Marind dan Asmat, terkenal dengan ukiran kayu yang mendunia.",
    pakaianAdat: {
      name: "Pakaian Adat Asmat",
      description:
        "Busana kulit kayu dengan hiasan tulang dan bulu kasuari, dipakai dalam ritual ukir dan tarian.",
    },
    rumahAdat: {
      name: "Jew",
      description:
        "Rumah panjang lelaki suku Asmat sepanjang puluhan meter, sebagai pusat kegiatan adat dan ukir.",
    },
    upacaraAdat: {
      name: "Pesta Bis",
      description:
        "Ritual ukir tiang Bis raksasa oleh suku Asmat untuk mengantarkan arwah leluhur ke alam baka.",
    },
    makanan: {
      name: "Sagu Lempeng",
      description:
        "Sagu dipanggang dalam cetakan tanah liat hingga kering, makanan praktis para pemburu Asmat.",
    },
    fact: "Ukiran kayu Asmat dipajang di museum-museum besar dunia termasuk Metropolitan Museum of Art.",
    emoji: "🪵",
  },
];

export const regions: Region[] = [
  "Sumatera",
  "Jawa",
  "Kalimantan",
  "Sulawesi",
  "Bali & Nusa Tenggara",
  "Maluku & Papua",
];

export const getProvinceBySlug = (slug: string) =>
  provinces.find((p) => p.slug === slug);

export const getProvinceByMapId = (mapId: string) =>
  provinces.find((p) => p.mapId === mapId);