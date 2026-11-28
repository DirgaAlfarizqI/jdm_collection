export type CarBrand =
  | 'Nissan'
  | 'Toyota'
  | 'Honda'
  | 'Mazda'
  | 'Subaru'
  | 'Mitsubishi';

export type CarEra = '80-an' | '90-an' | '2000-an';

export type CarStatus = 'Daily' | 'Project' | 'Show Car' | 'Dijual';

export interface ModificationCategory {
  category:
    | 'Engine & Drivetrain'
    | 'Suspension & Chassis'
    | 'Brakes & Wheels'
    | 'Aero & Body Kit'
    | 'Interior & Cockpit';
  items: string[];
}

export interface BuildStage {
  stage: string;
  date: string;
  title: string;
  description: string;
}

export interface CarStory {
  acquiredDate: string;
  initialCondition: string;
  restorationProcess: string;
  memorableMoment: string;
}

export interface JdmCar {
  id: string;
  slug: string;
  name: string;
  brand: CarBrand;
  model: string;
  chassisCode: string;
  year: number;
  era: CarEra;
  color: string;
  status: CarStatus;
  priceTag?: string;
  engine: string;
  power: string;
  torque: string;
  transmission: string;
  drivetrain: string;
  weight: string;
  productionNumber: string;
  topSpeed: string;
  zeroToHundred: string;
  shortHighlight: string;
  mainImage: string;
  fallbackImage: string;
  gallery: {
    url: string;
    caption: string;
  }[];
  modifications: ModificationCategory[];
  story: CarStory;
  buildTimeline: BuildStage[];
}

export interface JdmHistoryMilestone {
  era: string;
  yearRange: string;
  subtitle: string;
  title: string;
  highlightModel: string;
  description: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  carSlug: string;
  carLabel: string;
  eventCategory: 'Night Run' | 'Track Day' | 'Car Meet' | 'Garage Build';
  type: 'photo' | 'video';
  imageUrl: string;
  aspect: 'tall' | 'wide' | 'square';
  location: string;
}

export interface JdmEventItem {
  id: string;
  title: string;
  subtitle: string;
  type: 'Car Meet' | 'Touge Run' | 'Pameran';
  date: string;
  location: string;
  status: 'Upcoming' | 'Completed';
  description: string;
  featuredCars: string[];
  image: string;
}

export interface GarageConfig {
  collectionName: string;
  collectionTag: string;
  heroTitle: string;
  heroBackground: string;
  heroVideo: string;
  collectionVideo: string;
  screen3Video: string;
  screen4Video: string;
  screen5Video: string;
  screen6Video: string;
  screen7Video: string;
  ownerName: string;
  ownerRole: string;
  city: string;
  tagline: string;
  ownerPhoto: string;
  ownerFallbackPhoto: string;
  ownerStory: string[];
  garageStats: {
    label: string;
    value: number;
    suffix: string;
  }[];
  garagePhotos: {
    url: string;
    title: string;
    tag: string;
  }[];
  contacts: {
    email: string;
    instagram: string;
    youtube: string;
    tiktok: string;
    whatsapp: string;
    whatsappNumber: string;
  };
  music: {
    title: string;
    artist: string;
    src: string;
  };
}

/**
 * ============================================================================
 * PUSAT KONFIGURASI GARASI & PEMILIK (KURENAI GARAGE)
 * ============================================================================
 */
export const garageConfig: GarageConfig = {
  collectionName: "KURENAI GARAGE",
  collectionTag: "JDM LEGENDS COLLECTION",
  heroTitle: "LEGENDS NEVER DIE",
  heroBackground: "./images/hero-jdm-bg.jpg",
  heroVideo: "./video/hero_1.mp4",
  collectionVideo: "./video/collection_bg.mp4",
  screen3Video: "./video/supra_mk4.mp4",
  screen4Video: "./video/silvia_s13.mp4",
  screen5Video: "./video/skyline_gtr34.mp4",
  screen6Video: "./video/honda_nsx.mp4",
  screen7Video: "./video/mazda_rx7.mp4",
  ownerName: "Dirga Alfarizq Ilhamsyah",
  ownerRole: "JDM Collector, Tuning Builder & Automotive Curator",
  city: "Medan, Indonesia",
  tagline: "Dibangun dengan kecepatan, dirawat dengan cinta.",
  ownerPhoto: "./images/foto-owner.jpg",
  ownerFallbackPhoto: "./profile-placeholder.svg",
  ownerStory: [
    "Kecintaan saya terhadap dunia Japanese Domestic Market (JDM) bermula dari deru mesin 6-silinder segaris dan lengkingan rotary di lintasan malam. Bagi saya, mobil JDM era 80-an hingga 2000-an bukan sekadar alat transportasi, melainkan mahakarya mekanis yang memiliki jiwa.",
    "Kurenai Garage lahir sebagai ruang kurasi dan restorasi untuk menjaga kondisi sasis-sasis ikonik agar tetap murni, fungsional, dan siap melibas tikungan kapan saja.",
    "Setiap baut yang dikencangkan, setiap penyetelan ECU, hingga pemilihan velg forged dilakukan dengan filosofi OEM+ dan period-correct tuning—menghormati warisan budaya otomotif Jepang."
  ],
  garageStats: [
    { label: "Tahun Mengoleksi", value: 8, suffix: " Thn" },
    { label: "Event & Touge Meet", value: 42, suffix: "+" },
    { label: "Dekade Fokus", value: 3, suffix: " Era" },
    { label: "Restorasi Selesai", value: 12, suffix: "+" }
  ],
  garagePhotos: [
    {
      url: "./images/hero-jdm-bg.jpg",
      title: "Dawn Lineup — A80, AE86 & BNR34",
      tag: "MAIN SHOWCASE"
    },
    {
      url: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
      title: "Kurenai Tuning Bay & Dyno Cell",
      tag: "WORKSHOP BAY 01"
    },
    {
      url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80",
      title: "Midnight Parking Area Preparation",
      tag: "NIGHT STORAGE"
    },
    {
      url: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
      title: "Forged Wheel & Telemetry Wall",
      tag: "PARTS VAULT"
    }
  ],
  contacts: {
    email: "dirga.kurenai@jdmgarage.id",
    instagram: "https://instagram.com/dirgaalfarizq",
    youtube: "https://youtube.com/@kurenaigarage",
    tiktok: "https://tiktok.com/@kurenaigarage",
    whatsapp: "https://wa.me/6281234567890",
    whatsappNumber: "+62 812-3456-7890"
  },
  // File audio di folder public/audio/lagu.mpeg
  music: {
    title: "Tokyo Midnight Drift",
    artist: "Kurenai Garage Soundtrack",
    src: "./audio/lagu.mpeg"
  }
};

/**
 * ============================================================================
 * DATA KOLEKSI MOBIL JDM (DIKOSONGKAN AGAR ANDA BISA MENAMBAHKAN SENDIRI)
 *
 * Anda dapat menambahkan mobil baru dengan 2 cara:
 * 1. Langsung lewat tombol "+ Tambah Mobil Baru" di halaman website, ATAU
 * 2. Menambahkan objek mobil ke dalam array `carsData` di bawah ini mengikuti template komentar.
 * ============================================================================
 */
export const carsData: JdmCar[] = [
  /* CONTOH TEMPLATE (Hapus tanda komentar untuk mengaktifkan atau gunakan tombol + Tambah Mobil di web):
  {
    id: "car-1",
    slug: "nissan-skyline-gtr-r34",
    name: "Nissan Skyline GT-R V-Spec",
    brand: "Nissan",
    model: "Skyline GT-R (R34)",
    chassisCode: "BNR34",
    year: 1999,
    era: "90-an",
    color: "Athlete Silver",
    status: "Show Car",
    engine: "2.6L RB26DETT Twin-Turbo Inline-6",
    power: "640 HP",
    torque: "665 Nm",
    transmission: "6-Speed Manual",
    drivetrain: "AWD",
    weight: "1,510 kg",
    productionNumber: "#0418",
    topSpeed: "312 km/h",
    zeroToHundred: "3.3 detik",
    shortHighlight: "RB26DETT N1 Block • HKS GTIII-RS • Nismo Z-Tune Aero",
    mainImage: "./images/hero-jdm-bg.jpg",
    fallbackImage: "./images/hero-jdm-bg.jpg",
    gallery: [
      { url: "./images/hero-jdm-bg.jpg", caption: "Tampilan utama unit" }
    ],
    modifications: [
      {
        category: "Engine & Drivetrain",
        items: ["HKS Twin Turbo Kit", "Tomei Titanium Exhaust"]
      }
    ],
    story: {
      acquiredDate: "2023",
      initialCondition: "Kondisi standar pabrik terawat.",
      restorationProcess: "Restorasi penuh mesin dan kaki-kaki.",
      memorableMoment: "Perjalanan malam perdana setelah restorasi selesai."
    },
    buildTimeline: [
      {
        stage: "STAGE 01",
        date: "2023",
        title: "Akuisisi & Restorasi Awal",
        description: "Inspeksi menyeluruh sasis dan mesin."
      }
    ]
  }
  */
];

/**
 * ============================================================================
 * SEJARAH JDM (TIMELINE HORIZONTAL EDUKATIF: ERA 70-AN HINGGA SEKARANG)
 * ============================================================================
 */
export const jdmHistoryData: JdmHistoryMilestone[] = [
  {
    era: "1970s",
    yearRange: "1969 — 1979",
    subtitle: "KELAHIRAN LEGENDA MOTORSPORT",
    title: "Hakosuka, Kenmeri & Fairlady Z (S30)",
    highlightModel: "Skyline 2000GT-R (KPGC10)",
    description:
      "Lahirnya identitas sport Jepang di lintasan balap Fuji Speedway. Mesin S20 DOHC 6-silinder pada Skyline 'Hakosuka' mencetak 50 kemenangan beruntun dan meletakkan fondasi julukan 'Godzilla'."
  },
  {
    era: "1980s",
    yearRange: "1980 — 1988",
    subtitle: "BUDAYA TOUGE & HACHIROKU",
    title: "Revolusi AE86 & Lahirnya Drift Culture",
    highlightModel: "Sprinter Trueno AE86 & RX-7 FC3S",
    description:
      "Di jalanan pegunungan Jepang, bobot ringan dan keseimbangan sasis AE86 melahirkan teknik mengemudi drift modern yang menginspirasi budaya otomotif dunia."
  },
  {
    era: "1989 — 1995",
    yearRange: "1989 — 1995",
    subtitle: "ERA EMAS 280 PS",
    title: "Gentlemen's Agreement & Dominasi Grup A",
    highlightModel: "BNR32 GT-R, NSX NA1 & RX-7 FD3S",
    description:
      "Tahun 1989 mengubah dunia otomotif: R32 GT-R dengan sistem ATTESA AWD dan RB26 menyapu bersih balap Grup A, sementara NSX membuktikan supercar sasis aluminium bisa nyaman dikendarai setiap hari."
  },
  {
    era: "1996 — 2002",
    yearRange: "1996 — 2002",
    subtitle: "PUNCAK TUNING & HIGHWAY RUNNERS",
    title: "Ikon Abadi: BNR34, Supra 2JZ & Evo/STI",
    highlightModel: "BNR34 GT-R & Supra JZA80",
    description:
      "Puncak rekayasa mekanis analog-digital Jepang. Blok besi 2JZ-GTE dan RB26DETT mampu menahan tenaga lebih dari 1.000 HP, menjadikan budaya tuning Jepang melegenda di seluruh dunia."
  },
  {
    era: "2007 — Kini",
    yearRange: "2007 — Sekarang",
    subtitle: "WARISAN KOLEKTOR GLOBAL",
    title: "Dari Jalanan Menuju Koleksi Klasik Dunia",
    highlightModel: "R35 GT-R & Restomod Heritage",
    description:
      "Kini mobil-mobil JDM era 80-an dan 90-an menjadi benda koleksi bernilai tinggi di seluruh dunia. Garasi kurasi seperti Kurenai Garage hadir untuk merawat keaslian dan jiwa mekanisnya."
  }
];

/**
 * ============================================================================
 * DATA GALERI MASONRY
 * ============================================================================
 */
export const galleryData: GalleryMediaItem[] = [
  {
    id: "gal-1",
    title: "Trio JDM Legends at Mount Fuji Dawn (JZA80, AE86, BNR34)",
    carSlug: "trio-lineup",
    carLabel: "Trio Lineup",
    eventCategory: "Track Day",
    type: "photo",
    imageUrl: "./images/hero-jdm-bg.jpg",
    aspect: "wide",
    location: "Mount Fuji Viewpoint"
  },
  {
    id: "gal-2",
    title: "Midnight Highway Run",
    carSlug: "skyline-r34",
    carLabel: "Skyline BNR34",
    eventCategory: "Night Run",
    type: "photo",
    imageUrl: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80",
    aspect: "tall",
    location: "Expressway Loop"
  },
  {
    id: "gal-3",
    title: "Single-Turbo Dyno Pull Session",
    carSlug: "supra-a80",
    carLabel: "Supra JZA80",
    eventCategory: "Garage Build",
    type: "video",
    imageUrl: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
    aspect: "square",
    location: "Kurenai Garage Dyno Cell"
  },
  {
    id: "gal-4",
    title: "Rotary Spirit Under Red Neon Rain",
    carSlug: "rx7-fd3s",
    carLabel: "RX-7 FD3S",
    eventCategory: "Car Meet",
    type: "photo",
    imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    aspect: "tall",
    location: "Midnight Parking Area"
  }
];

/**
 * ============================================================================
 * DATA EVENT & MEETUP
 * ============================================================================
 */
export const eventsData: JdmEventItem[] = [
  {
    id: "evt-1",
    title: "Kurenai Midnight Meet & Tribute Run",
    subtitle: "NIGHT GATHERING & SHOWCASE",
    type: "Car Meet",
    date: "14 Desember 2026 • 21:00 WIB",
    location: "Kurenai Garage Courtyard & City Loop",
    status: "Upcoming",
    description:
      "Pertemuan malam eksklusif pecinta mobil JDM era 80-an dan 90-an. Sesi diskusi restorasi mesin, pameran koleksi garasi, dan rolling shot malam hari.",
    featuredCars: ["BNR34 GT-R", "Supra JZA80", "Trueno AE86"],
    image: "./images/hero-jdm-bg.jpg"
  },
  {
    id: "evt-2",
    title: "Highland Touge Morning Run",
    subtitle: "MOUNTAIN PASS CONVOY",
    type: "Touge Run",
    date: "18 Oktober 2026 • 05:30 WIB",
    location: "Jalur Pegunungan Berastagi / Highland Pass",
    status: "Completed",
    description:
      "Konvoi pagi menyusuri jalanan berliku pegunungan bersama komunitas mobil sport Jepang klasik, ditutup dengan sesi kopi pagi dan fotografi lanskap.",
    featuredCars: ["Trueno AE86", "RX-7 FD3S", "NSX NA1"],
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "evt-3",
    title: "Golden Era JDM Motorsport Showcase",
    subtitle: "TIME ATTACK & HERITAGE EXHIBITION",
    type: "Pameran",
    date: "24 Agustus 2026 • 10:00 WIB",
    location: "Main Exhibition Hall — Booth A01 (Kurenai Garage)",
    status: "Completed",
    description:
      "Pameran kurasi teknologi motorsport Jepang yang menampilkan restorasi sasis dan mesin ikonik era 90-an.",
    featuredCars: ["BNR34 GT-R", "Evo IX MR CT9A", "Supra JZA80"],
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80"
  }
];
