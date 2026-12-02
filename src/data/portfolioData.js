import topEightCertificate from "../assets/certificate/Sertifikat TOP 8 Finalists Final Project Batch 7 - Divany Pangestika.pdf";
import pcapCertificate from "../assets/certificate/DivanyPangestika-PCAP Struktur Da-certificate.pdf";
import sefcCertificate from "../assets/certificate/divany-pangestika-certificate-attendance-sefc23.pdf";
import sqlCertificate from "../assets/certificate/clmsCertificate (1).pdf";
import cvFile from "../assets/file/CV Divany (Bahasa Indonesia) Terbaru.pdf";

export const portfolioData = {
  profile: {
    name: "Divany Pangestika",
    role: "Software Engineer",
    headline: "Web Developer",
    location: "Pringsewu, Lampung",
    email: "divanypangestika@gmail.com",
    github: "https://github.com/dyvaniest",
    linkedin: "https://www.linkedin.com/in/divany-pangestika",
    cv: cvFile,
    summary:
      "Lulusan S1 Teknik Informatika Universitas Lampung yang berorientasi pada hasil, berpengalaman merancang RESTful API yang skalabel dengan Golang dan membangun antarmuka web responsif menggunakan React.js serta Tailwind CSS.",
    about:
      "Lulusan S1 Teknik Informatika Universitas Lampung dengan spesialisasi Rekayasa Perangkat Lunak dan fokus pengembangan aplikasi full-stack. Terbiasa membangun sistem dari perancangan basis data relasional (PostgreSQL, MySQL), pengembangan RESTful API (Golang/Gin), integrasi front-end (React.js), hingga otomasi pengolahan data berbasis Python.",
  },
  education: [
    {
      institution: "Universitas Lampung",
      program: "Sarjana Teknik Informatika",
      period: "2022 – 2026",
      location: "Bandar Lampung, Lampung",
      detail: "IPK 3.96 / 4.00",
    },
  ],
  projects: [
    {
      title: "Sistem Informasi Balai Veteriner Lampung (SI-BVET)",
      category: "Backend",
      featured: true,
      role: "Backend Developer (Freelancer)",
      url: "https://sibvet-lampung.online",
      description:
        "Sistem digitalisasi layanan pengajuan pengujian sampel laboratorium untuk meningkatkan efisiensi layanan bagi pengguna jasa dan staf lab. Mencakup RESTful API pengajuan sampel, pelacakan status, penagihan (billing), verifikasi pembayaran, penerbitan hasil laboratorium, notifikasi, manajemen berkas, impor/ekspor data, serta keamanan autentikasi JWT dan otorisasi berbasis peran (RBAC).",
      stack: [
        "Golang",
        "Gin",
        "PostgreSQL",
        "JWT",
        "REST API",
        "Ginkgo & Gomega",
        "Grafana k6",
      ],
    },
    {
      title: "Sistem Magang BPS Kabupaten Pringsewu",
      category: "Frontend",
      featured: true,
      role: "Frontend Developer (Staf IT Magang)",
      url: "https://sistem-magang-bps-pringsewu.web.app",
      description:
        "Aplikasi web untuk mendigitalisasi proses pendaftaran, seleksi, dan pengelolaan administrasi peserta magang di BPS Kabupaten Pringsewu dengan antarmuka modern, intuitif, dan responsif.",
      stack: ["React.js", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    },
    {
      title: "Automation Tools Sensus Ekonomi (SE) 2026 – FASIH BPS",
      category: "Data & Automation",
      role: "Asisten Pranata Komputer (BPS Kabupaten Pesawaran)",
      url: null,
      badge: "Internal Government Tool",
      description:
        "Pengembangan dan pemeliharaan skrip otomasi berbasis Python untuk mempercepat penginputan serta perbaikan anomali data hasil Sensus Ekonomi 2026 pada platform FASIH BPS.",
      stack: ["Python", "Data Automation", "SQL"],
    },
    {
      title: "Pembuatan Video Company Profile BPS Kabupaten Pringsewu",
      category: "Kreatif & Publikasi",
      role: "Proyek kreatif & publikasi",
      url: "https://youtu.be/jvy7_E_taEE?si=gf5z02S2_KlTtjOi",
      linkLabel: "Tonton Video",
      description:
        "Pembuatan video company profile untuk BPS Kabupaten Pringsewu.",
      stack: ["Video Company Profile"],
    },
    {
      title:
        "Pembuatan Cover Kecamatan Dalam Angka (KCDA) 2025 Kabupaten Pringsewu",
      category: "Kreatif & Publikasi",
      role: "Proyek kreatif & publikasi",
      url: "https://pringsewukab.bps.go.id/id/publication?keyword=kecamatan+dalam+angka+2025&sort=latest",
      linkLabel: "Lihat Publikasi",
      description:
        "Pembuatan cover publikasi Kecamatan Dalam Angka (KCDA) 2025 Kabupaten Pringsewu.",
      stack: ["Desain Sampul", "Publikasi Statistik"],
    },
    {
      title: "Pembuatan Booklet Statistik Keamanan Kabupaten Pringsewu 2024",
      category: "Kreatif & Publikasi",
      role: "Proyek kreatif & publikasi",
      url: "https://pringsewukab.bps.go.id/id/publication/2025/10/30/f72b3bc5d75b9a87df29bd96/booklet-statistik-keamanan-kabupaten-pringsewu-2024.html",
      linkLabel: "Lihat Publikasi",
      description:
        "Pembuatan booklet Statistik Keamanan Kabupaten Pringsewu tahun 2025.",
      stack: ["Desain Booklet", "Publikasi Statistik"],
    },
  ],
  experience: [
    {
      organization: "BPS Kabupaten Pesawaran",
      position: "Asisten Pranata Komputer (Magang)",
      period: "Sep 2026 – Mar 2027",
      type: "work",
      details: [
        "Mengembangkan, menjalankan, dan memelihara automation tools berbasis Python untuk proses penginputan dan perbaikan data anomali Sensus Ekonomi (SE) 2026 pada aplikasi FASIH BPS.",
        "Mengolah dan memperbaiki data spasial titik bangunan Satuan Lingkungan Setempat (SLS) menggunakan QGIS untuk pemutakhiran peta wilayah statistik.",
        "Berpartisipasi dalam perencanaan pengembangan sistem antrean digital untuk meningkatkan efektivitas layanan Pelayanan Statistik Terpadu (PST).",
      ],
    },
    {
      organization: "Balai Veteriner Lampung",
      position: "Backend Developer (Freelancer)",
      period: "Jan – Agu 2026",
      type: "work",
      details: [
        "Mengembangkan back-end Sistem Informasi Balai Veteriner Lampung (SI-BVET) menggunakan Golang dan Gin untuk mendigitalisasi alur pengajuan uji sampel, pelacakan status, billing, verifikasi pembayaran, hasil lab, dan notifikasi.",
        "Menerapkan autentikasi JWT, otorisasi berbasis peran (RBAC), manajemen berkas, serta impor/ekspor data.",
        "Melakukan unit testing menggunakan Ginkgo & Gomega serta performance/load testing menggunakan Grafana k6 dengan metode Rapid Application Development (RAD).",
      ],
    },
    {
      organization: "BPS Kabupaten Pringsewu",
      position: "Staf IT (Magang)",
      period: "Juni – Agu 2025",
      type: "work",
      details: [
        "Mengembangkan front-end Sistem Magang BPS Kabupaten Pringsewu untuk digitalisasi pendaftaran dan pengelolaan program magang.",
        "Mendesain sampul publikasi Kecamatan Dalam Angka 2025, membuat video profil institusi, serta menyusun konten visual dan komunikasi digital BPS.",
      ],
    },
    {
      organization: "Ruangguru CAMP",
      position: "Peserta Program Fullstack Golang & AI",
      period: "Sept – Des 2024",
      type: "training",
      details: [
        "Mengikuti program pengembangan aplikasi end-to-end menggunakan HTML, CSS, Chakra UI, Node.js, ReactJS, Golang, unit testing, concurrency, PostgreSQL, serta dasar Machine Learning.",
      ],
    },
    {
      organization:
        "Himpunan Mahasiswa Teknik Elektro (Himatro), Universitas Lampung",
      position: "Anggota Divisi Hubungan Masyarakat",
      period: "2023 – 2024",
      type: "organization",
      details: [
        "Mengelola komunikasi resmi WhatsApp Himatro antara anggota dan pihak eksternal serta menjalin 5 kerja sama baru dengan organisasi eksternal.",
      ],
    },
  ],
  skillGroups: [
    {
      title: "Frontend",
      icon: "code",
      skills: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Figma",
      ],
    },
    {
      title: "Backend & Database",
      icon: "database",
      skills: ["Golang (Gin)", "RESTful API", "SQL", "PostgreSQL", "MySQL"],
    },
    {
      title: "Data & Tools",
      icon: "terminal",
      skills: ["Python", "GitHub"],
    },
  ],
  softSkills: [
    "Komunikasi efektif",
    "Kerja sama tim",
    "Manajemen proyek",
    "Analitis & pemecahan masalah",
  ],
  languages: ["Bahasa Indonesia", "Bahasa Inggris"],
  certifications: [
    {
      name: "Top 8 Finalist of Final Project - Studi Independen Kampus Merdeka X Ruangguru CAMP Batch 7",
      issuer: "Ruangguru",
      year: "2024",
      document: topEightCertificate,
    },
    {
      name: "Database Programming with SQL",
      issuer: "Oracle Academy",
      year: "2023",
      document: sqlCertificate,
    },
    {
      name: "PCAP: Programming Essentials in Python",
      issuer: "Cisco Academy",
      year: "2023",
      document: pcapCertificate,
    },
    {
      name: "Software Engineering Fundamental Course",
      issuer: "RevoU",
      year: "2023",
      document: sefcCertificate,
    },
  ],
};
