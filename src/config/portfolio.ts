export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Tools';
  level: string;
  color: string;
  iconKey: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: 'Web App' | 'Cloud & AI' | 'Mobile & IoT';
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  category: string;
  badgeColor: string;
}

export interface JdmHeroConfig {
  subtitleEn: string;
  subtitleJp: string;
  kanjiMain: string;
  kanjiMeaning: string;
  expresswayTag: string;
  backdropImage: string;
  carLeftImage: string;
  carLeftMobileImage: string;
  carRightImage: string;
  carRightMobileImage: string;
  carLeftModel: string;
  carLeftSpec: string;
  carRightModel: string;
  carRightSpec: string;
  neonSigns: {
    id: string;
    jp: string;
    label: string;
    accent: 'red' | 'warm';
  }[];
  ctaPrimary: {
    label: string;
    href: string;
  };
  ctaSecondary: {
    label: string;
    href: string;
  };
}

export interface PortfolioConfig {
  identity: {
    name: string;
    shortName: string;
    nim: string;
    role: string;
    roles: string[];
    campus: string;
    faculty: string;
    cardPhoto: string;
    aboutPhoto: string;
    fallbackPhoto: string;
    lanyardText: string;
    status: string;
    location: string;
    cvUrl: string;
    qrCodeUrl: string;
    shortBio: string;
    aboutStory: string[];
  };
  jdmHero: JdmHeroConfig;
  stats: StatItem[];
  socials: SocialLinks;
  skills: SkillItem[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  certificates: CertificateItem[];
}

/**
 * ============================================================================
 * PUSAT KONFIGURASI DATA PORTOFOLIO
 * Edit seluruh informasi identitas, foto, skill, proyek, dan kontak di sini!
 * ============================================================================
 */
export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: "Dirga Alfarizq Ilhamsyah",
    shortName: "DIRGA.DEV",
    nim: "INFORMATIKA",
    role: "Mahasiswa Informatika & Web Developer",
    roles: [
      "Mahasiswa Informatika",
      "Full-Stack Web Developer",
      "Cloud & DevOps Enthusiast",
      "UI/UX Engineering Crafter"
    ],
    campus: "Universitas Satya Terra Bhinneka",
    faculty: "Program Studi Informatika",
    // Aset foto utama sesuai spesifikasi:
    // Simpan foto kartu di public/images/foto-kartu.jpg & foto about di public/images/foto-about.jpg
    // Jika file belum tersedia, komponen otomatis menggunakan fallbackPhoto (/profile-placeholder.svg)
    cardPhoto: "./images/foto-kartu.jpg",
    aboutPhoto: "./images/foto-about.jpg",
    fallbackPhoto: "./profile-placeholder.svg",
    lanyardText: "INFORMATIKA",
    status: "Open for Internship & Freelance",
    location: "Medan, Indonesia",
    cvUrl: "#contact",
    qrCodeUrl: "https://linkedin.com/in/dirga-alfarizq-ilhamsyah",
    shortBio:
      "Mahasiswa Informatika di Universitas Satya Terra Bhinneka yang berfokus pada pengembangan aplikasi web modern, arsitektur cloud-native, dan antarmuka interaktif berperforma tinggi. Senang mengubah baris kode menjadi solusi digital yang elegan dan berdampak.",
    aboutStory: [
      "Saya adalah mahasiswa Informatika di Universitas Satya Terra Bhinneka yang memiliki ketertarikan mendalam pada rekayasa perangkat lunak modern, khususnya ekosistem React, TypeScript, dan komputasi awan (Cloud Computing).",
      "Selama masa perkuliahan, saya aktif membangun berbagai proyek nyata mulai dari platform aplikasi web kampus, sistem terdistribusi berbasis cloud, hingga eksplorasi visual interaktif berbasis WebGL/Three.js.",
      "Bagi saya, perangkat lunak yang hebat tidak hanya bekerja dengan cepat dan aman di balik layar, tetapi juga memberikan pengalaman visual yang intuitif, berkarakter kuat, dan berkesan bagi penggunanya."
    ]
  },

  jdmHero: {
    subtitleEn: "WELCOME TO MY PORTFOLIO",
    subtitleJp: "ようこそ",
    kanjiMain: "情報",
    kanjiMeaning: "INFORMATIKA // SHUTO C1 LOOP",
    expresswayTag: "首都高速都心環状線 • TOKYO NIGHT EXPRESSWAY",
    // Aset Gambar HD (Otomatis fallback ke SVG custom jika file belum ada di public/images/)
    backdropImage: "./images/tokyo-night.webp",
    carLeftImage: "./images/car-left.webp",
    carLeftMobileImage: "./images/car-left-1200.webp",
    carRightImage: "./images/car-right.webp",
    carRightMobileImage: "./images/car-right-1200.webp",
    // Opsi A: Era 90-an Klasik (Skyline GT-R R34 Merah Darah & Supra A80 Hitam Aksen Merah)
    carLeftModel: "SKYLINE R34 SPEC-V",
    carLeftSpec: "TWIN-TURBO // BLOOD RED",
    carRightModel: "SUPRA A80RZ",
    carRightSpec: "2JZ-GTE // OBSIDIAN CRIMSON",
    neonSigns: [
      { id: "neon-1", jp: "ポートフォリオ", label: "PORTFOLIO", accent: "red" },
      { id: "neon-2", jp: "ようこそ", label: "WELCOME", accent: "warm" },
      { id: "neon-3", jp: "情報工学", label: "INFORMATICS ENG.", accent: "red" },
      { id: "neon-4", jp: "情報", label: "INFORMATIKA", accent: "warm" }
    ],
    ctaPrimary: {
      label: "Lihat Proyek",
      href: "#projects"
    },
    ctaSecondary: {
      label: "Unduh CV",
      href: "#contact"
    }
  },

  stats: [
    { label: "Semester & IPK 3.92", value: 5, suffix: "+" },
    { label: "Proyek Selesai", value: 24, suffix: "+" },
    { label: "Teknologi Dikuasai", value: 18, suffix: "+" },
    { label: "Kontribusi & Commit", value: 850, suffix: "+" }
  ],

  socials: {
    email: "dirga.alfarizq@students.satyaterrabhinneka.ac.id",
    github: "https://github.com/dirgaalfarizq",
    linkedin: "https://linkedin.com/in/dirga-alfarizq-ilhamsyah",
    instagram: "https://instagram.com/dirgaalfarizq"
  },

  skills: [
    { name: "React / Next.js", category: "Frontend", level: "Advanced", color: "#E11D2E", iconKey: "react" },
    { name: "TypeScript", category: "Frontend", level: "Advanced", color: "#F43F5E", iconKey: "typescript" },
    { name: "Tailwind CSS", category: "Frontend", level: "Advanced", color: "#FB7185", iconKey: "tailwind" },
    { name: "Three.js / R3F", category: "Frontend", level: "Intermediate", color: "#E11D2E", iconKey: "three" },
    { name: "Framer Motion", category: "Frontend", level: "Advanced", color: "#F43F5E", iconKey: "motion" },
    { name: "Node.js & Express", category: "Backend", level: "Advanced", color: "#E11D2E", iconKey: "node" },
    { name: "Go (Golang)", category: "Backend", level: "Intermediate", color: "#FB7185", iconKey: "go" },
    { name: "PostgreSQL & Prisma", category: "Backend", level: "Advanced", color: "#F43F5E", iconKey: "database" },
    { name: "Docker & Kubernetes", category: "Cloud & DevOps", level: "Intermediate", color: "#E11D2E", iconKey: "docker" },
    { name: "AWS / GCP Cloud", category: "Cloud & DevOps", level: "Intermediate", color: "#FB7185", iconKey: "cloud" },
    { name: "CI/CD GitHub Actions", category: "Cloud & DevOps", level: "Advanced", color: "#F43F5E", iconKey: "git" },
    { name: "Python & FastAPI", category: "Backend", level: "Intermediate", color: "#E11D2E", iconKey: "python" }
  ],

  projects: [
    {
      id: "proj-1",
      title: "CloudOps — Autonomous Container Dashboard",
      description:
        "Platform monitoring klaster container dan deployment otomatis berbasis Cloud dengan visualisasi telemetri real-time via WebSockets dan prediksi beban berbasis AI.",
      category: "Cloud & AI",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      tags: ["React", "TypeScript", "Go", "Docker", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    },
    {
      id: "proj-2",
      title: "SimakNext — Portal Akademik Kampus Modern",
      description:
        "Redesain dan rekayasa ulang sistem informasi akademik mahasiswa dengan fitur jadwal interaktif, analitik IPK, serta notifikasi jadwal kuliah real-time.",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    },
    {
      id: "proj-3",
      title: "NeuroNote AI — Asisten Riset & Jurnal Informatika",
      description:
        "Aplikasi ringkasan paper ilmiah dan pencatatan cerdas berbasis LLM dengan pencarian vektor semantik untuk membantu mahasiswa menyusun tinjauan pustaka.",
      category: "Cloud & AI",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
      tags: ["React", "Python", "FastAPI", "OpenAI SDK", "Tailwind"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      featured: true
    },
    {
      id: "proj-4",
      title: "AeroSense IoT — Smart Campus Air & Energy Grid",
      description:
        "Sistem pemantauan kualitas udara dan konsumsi daya gedung laboratorium kampus berbasis sensor ESP32, protokol MQTT, dan dashboard analitik web.",
      category: "Mobile & IoT",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
      tags: ["IoT", "MQTT", "React", "Node.js", "InfluxDB"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: "proj-5",
      title: "CodeArena — Real-time Collaborative IDE",
      description:
        "Code editor kolaboratif di browser untuk latihan algoritma dan struktur data bersama teman sekelas dengan eksekusi sandbox multi-bahasa.",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
      tags: ["React", "WebRTC", "Monaco Editor", "Node.js", "Redis"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: "proj-6",
      title: "FinTrack — Smart Student Expense Tracker",
      description:
        "Aplikasi PWA pengelola anggaran mahasiswa dengan fitur pemindaian struk belanja otomatis menggunakan OCR dan visualisasi grafik pengeluaran bulanan.",
      category: "Mobile & IoT",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
      tags: ["PWA", "TypeScript", "React", "Supabase", "Chart.js"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    }
  ],

  timeline: [
    {
      id: "edu-1",
      type: "education",
      role: "S1 Informatika (Computer Science)",
      organization: "Universitas Satya Terra Bhinneka",
      period: "2022 — Sekarang (Semester 5)",
      location: "Medan, Indonesia",
      description:
        "Fokus pada Rekayasa Perangkat Lunak, Komputasi Awan (Cloud Computing), dan Sistem Terdistribusi.",
      highlights: [
        "Aktif dalam pengembangan perangkat lunak dan riset teknologi kampus.",
        "Membangun berbagai proyek aplikasi web modern dan arsitektur cloud."
      ]
    },
    {
      id: "exp-1",
      type: "experience",
      role: "Cloud & Full-Stack Engineering Intern",
      organization: "PT Nusantara Digital Cloud",
      period: "Agu 2025 — Sekarang",
      location: "Indonesia (Hybrid)",
      description:
        "Mengembangkan dashboard internal manajemen microservice dan mengoptimalkan pipeline CI/CD untuk mempercepat waktu rilis produksi.",
      highlights: [
        "Meningkatkan performa loading dashboard analitik sebesar 42% melalui code-splitting dan memoization React.",
        "Mengotomatisasi deployment container menggunakan Docker dan GitHub Actions."
      ]
    },
    {
      id: "exp-2",
      type: "experience",
      role: "Asisten Laboratorium Pemrograman Web & Jaringan",
      organization: "Program Studi Informatika",
      period: "Jan 2024 — Jul 2025",
      location: "Kampus Utama",
      description:
        "Membimbing mahasiswa dalam praktikum struktur data, pengembangan web modern, dan arsitektur jaringan komputer.",
      highlights: [
        "Menyusun modul praktikum React, REST API, dan containerization dasar.",
        "Menjadi mentor proyek akhir mahasiswa tingkat program studi."
      ]
    },
    {
      id: "exp-3",
      type: "experience",
      role: "Lead Frontend Developer (Project Based)",
      organization: "Komunitas Developer Mahasiswa",
      period: "Sep 2023 — Agu 2024",
      location: "On-Campus",
      description:
        "Memimpin tim developer mahasiswa dalam membangun platform komunitas dan penyelenggaraan workshop teknologi tahunan.",
      highlights: [
        "Mengadakan 6 sesi hands-on workshop TypeScript, Tailwind CSS, dan Git.",
        "Merancang sistem registrasi event dengan 1.500+ peserta aktif."
      ]
    }
  ],

  certificates: [
    {
      id: "cert-1",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      credentialId: "AWS-CCP-994821",
      credentialUrl: "https://aws.amazon.com/verification",
      category: "Cloud Computing",
      badgeColor: "#E11D2E"
    },
    {
      id: "cert-2",
      title: "Juara 1 Hackathon Nasional — Smart City & AI",
      issuer: "Kementerian Komunikasi & Digital / Gemastik",
      date: "2025",
      credentialId: "GEMASTIK-XVII-01",
      credentialUrl: "https://example.com",
      category: "Kompetisi",
      badgeColor: "#FB7185"
    },
    {
      id: "cert-3",
      title: "Bangkit Academy Graduate — Cloud Computing Distinction",
      issuer: "Google, GoTo, Traveloka",
      date: "2024",
      credentialId: "BANGKIT-CC-2024-88",
      credentialUrl: "https://example.com",
      category: "Kampus Merdeka",
      badgeColor: "#F43F5E"
    },
    {
      id: "cert-4",
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Meta (Coursera)",
      date: "2024",
      credentialId: "META-FE-77319",
      credentialUrl: "https://coursera.org",
      category: "Web Development",
      badgeColor: "#E11D2E"
    },
    {
      id: "cert-5",
      title: "Finalis Competitive Programming ICPC Asia",
      issuer: "ICPC Foundation",
      date: "2023",
      credentialId: "ICPC-ID-2023",
      credentialUrl: "https://icpc.global",
      category: "Algoritma",
      badgeColor: "#FB7185"
    }
  ]
};
