export type PastelTone = "blush" | "butter" | "sage";

export interface ProfileConfig {
  monogram: string;
  fullName: string;
  role: string;
  bio: string;
  location: string;
  statusBadge: string;
  polaroidCaption: string;
  profileImage: string;
  email: string;
  socials: {
    github?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  category: "Praktik Kerja Lapangan" | "Organisasi" | "Pelatihan";
  role: string;
  organization: string;
  summary: string;
  accent: PastelTone;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  tag: string;
  accent: PastelTone;
  tilt: "left" | "right";
}

export interface SkillItem {
  name: string;
  tone: PastelTone;
  hoverTilt: "left" | "right";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: PastelTone;
  items: SkillItem[];
}

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  repoUrl?: string;
  demoUrl?: string;
  badge?: string;
  year?: string;
  category?: string;
}

export const PROFILE: ProfileConfig = {
  monogram: "Nadia Miranti",
  fullName: "Nadia Miranti",
  role: "Junior Web Developer & UI/UX Enthusiast",
  bio: "Siswa kelas 12 di SMKN 6 Kota Tangerang Selatan yang sedang menjalani Praktik Kerja Lapangan (PKL) periode 14 Desember – 19 Maret. Tertarik merancang antarmuka web yang estetis sekaligus membangun aplikasi fungsional dari sisi frontend hingga backend.",
  location: "SMKN 6 Kota Tangerang Selatan",
  statusBadge: "Currently: PKL Student (Des 2026 – Mar 2027)",
  polaroidCaption: "Nadia Miranti — SMKN 6 Tangsel",
  profileImage: "/images/profile.jpg",
  email: "nadiamiranti68@gmail.com",
  socials: {
    github: "https://github.com/Nadia-miranti",
    instagram: "https://www.instagram.com/naddiaaa.m?evlk=aGJkankydzV4N3Zj",
  },
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "pkl-magang",
    period: "14 Desember – 19 Maret",
    category: "Praktik Kerja Lapangan",
    role: "Siswa Magang",
    organization: "Praktik Kerja Lapangan (PKL)",
    summary:
      "Menjalani program magang industri untuk mengasah keterampilan pengembangan antarmuka web, kolaborasi tim, serta implementasi fitur aplikasi dari sisi frontend hingga backend.",
    accent: "blush",
  },
  {
    id: "deutsch-club",
    period: "SMKN 6 Kota Tangerang Selatan",
    category: "Organisasi",
    role: "Wakil Ketua Eskul",
    organization: "Ekstrakurikuler Bahasa Jerman (Deutsch Club)",
    summary:
      "Membantu mengoordinasikan kegiatan rutin ekstrakurikuler, menyusun materi pengenalan bahasa dan budaya Jerman, serta mendukung kekompakan anggota.",
    accent: "butter",
  },
  {
    id: "cloud-computing",
    period: "Pelatihan Teknis",
    category: "Pelatihan",
    role: "Peserta Pelatihan Dasar Komputasi Awan",
    organization: "Pelatihan Cloud Computing",
    summary:
      "Mempelajari konsep dasar infrastruktur cloud, pengelolaan layanan web, serta praktik penerapan aplikasi agar siap dijalankan di lingkungan daring.",
    accent: "sage",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "bnsp-jwd",
    title: "Sertifikasi Kompetensi Junior Web Developer",
    issuer: "BNSP / Serkom",
    tag: "Sertifikasi Profesi",
    accent: "blush",
    tilt: "left",
  },
  {
    id: "aws-cloud",
    title: "Pelatihan Dasar AWS Cloud Computing",
    issuer: "Cloud Fundamentals",
    tag: "Pelatihan Cloud",
    accent: "butter",
    tilt: "right",
  },
  {
    id: "ukbi-toeic",
    title: "Uji Kemahiran Berbahasa Indonesia (UKBI) & TOEIC",
    issuer: "Kompetensi Bahasa",
    tag: "Bahasa & Literasi",
    accent: "sage",
    tilt: "left",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "Bahasa pemrograman & framework untuk membangun aplikasi web",
    accent: "blush",
    items: [
      { name: "HTML", tone: "blush", hoverTilt: "left" },
      { name: "CSS", tone: "butter", hoverTilt: "right" },
      { name: "JavaScript", tone: "sage", hoverTilt: "left" },
      { name: "PHP", tone: "blush", hoverTilt: "right" },
      { name: "Laravel", tone: "butter", hoverTilt: "left" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Pengelolaan struktur data dan relasi tabel aplikasi",
    accent: "butter",
    items: [{ name: "MySQL", tone: "sage", hoverTilt: "right" }],
  },
  {
    id: "uiux-office",
    title: "UI/UX & Office Tools",
    subtitle: "Perancangan desain antarmuka serta dokumentasi kerja",
    accent: "sage",
    items: [
      { name: "Figma", tone: "blush", hoverTilt: "left" },
      { name: "Canva", tone: "butter", hoverTilt: "right" },
      { name: "Microsoft Word", tone: "sage", hoverTilt: "left" },
      { name: "Microsoft Excel", tone: "blush", hoverTilt: "right" },
    ],
  },
];

/**
 * Daftar proyek sekolah Nadia Miranti.
 * Catatan gambar: `adminpagelaundry.jpeg` dan `aquarium.png` berasal langsung dari folder `images/`.
 * Untuk LuxuryCar Rental dan SCRAPIFY tersedia ilustrasi mockup lokal di `public/images/` yang dapat diganti kapan saja.
 */
export const PROJECTS: ProjectItem[] = [
  {
    title: "Sistem Laundry",
    description:
      "Aplikasi web manajemen operasional dan transaksi layanan laundry.",
    image: "/images/adminpagelaundry.jpeg",
    techStack: ["HTML", "CSS", "PHP", "Laravel", "MySQL"],
    repoUrl: "https://github.com/Nadia-miranti/Sistem-Laundry",
    category: "Web App",
  },
  {
    title: "Aquarium Pixel",
    description:
      "Simulasi akuarium interaktif bergaya pixel-art berbasis web.",
    image: "/images/aquarium.png",
    techStack: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Nadia-miranti/Aquarium-Pixel",
    category: "Interactive Web",
  },
  {
    title: "LuxuryCar Rental",
    description:
      "Sistem pemesanan dan manajemen penyewaan kendaraan berbasis web.",
    image: "/images/luxurycar-rental.svg",
    techStack: ["PHP", "Laravel", "MySQL", "JavaScript"],
    repoUrl: "https://github.com/Nadia-miranti/LuxuryCar-Rental",
    category: "Web App",
  },
  {
    title: "SCRAPIFY",
    description:
      "Aplikasi inspirasi visual bergaya Pinterest hasil proyek kolaborasi tim.",
    image: "/images/scrapify-collab.svg",
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    repoUrl: "https://github.com/Berlyana49/SCRAPIFY",
    badge: "Collab Project",
    category: "Visual App",
  },
];
