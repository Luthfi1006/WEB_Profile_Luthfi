/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Images are imported as ES modules so that CRA 5 resolves them to URLs.
// (Do not use require() for assets here — it returns a module object on CRA 5.)
import logoUpgris from "./assets/images/logos/upgris.svg";
import logoSma from "./assets/images/logos/sma.svg";
import logoSmp from "./assets/images/logos/smp.svg";
import logoSd from "./assets/images/logos/sd.svg";
import logoLms from "./assets/images/logos/lms.svg";
import logoStegolab from "./assets/images/logos/stegolab.svg";
import logoBandeng from "./assets/images/logos/bandeng.svg";
import logoKkl from "./assets/images/logos/kkl.svg";
import logoGdg from "./assets/images/logos/gdg.svg";

import projectWebgis from "./assets/images/projects/webgis-hero.png";
import projectLms from "./assets/images/projects/lms/QA-UI-01-dashboard.png";
import projectStegolab from "./assets/images/projects/stegolab.png";
import projectBandeng from "./assets/images/projects/bandeng.png";
import projectKkl from "./assets/images/projects/kkl.svg";
import projectCrypto from "./assets/images/projects/crypto.svg";
import projectKamus from "./assets/images/projects/kamus.svg";
import projectInventory from "./assets/images/projects/inventory.svg";
import projectChatbot from "./assets/images/projects/chatbot.png";
import projectLandingpage from "./assets/images/projects/landingpage.png";
import projectEcoharvest from "./assets/images/projects/ecoharvest.png";
import projectKalkulator from "./assets/images/projects/kalkulator.svg";
import projectNumerik from "./assets/images/projects/numerik.svg";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 1800 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Luthfi Abdullah",
  title: "Hi, I'm Muhamad Luthfi Abdullah",
  subTitle: emoji(
    "Mahasiswa Informatika di Universitas PGRI Semarang 🎓 yang senang membangun aplikasi web, mengolah data spasial dengan GIS, dan mengeksplorasi keamanan informasi. Berbasis di Semarang & Pekalongan, Jawa Tengah."
  ),
  // Direct-download form of the public Google Drive CV file.
  // Update the Drive file to update the resume shown on the site.
  resumeLink:
    "https://drive.google.com/uc?export=download&id=1rQweJKyhXWFSP50-sgEIJqOmXp-IzKry",
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Luthfi1006",
  gmail: "luthfiabdullahmuhamad@gmail.com",
  instagram: "https://instagram.com/mluthfi_1006",
  whatsapp: "https://wa.me/62895333227653",
  // linkedin, gitlab, facebook, twitter, medium, stackoverflow, kaggle are also supported
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "MAHASISWA INFORMATIKA YANG SENANG MEMBANGUN WEB, SISTEM, DAN ANALISIS SPASIAL",
  skills: [
    emoji(
      "⚡ Membangun aplikasi web full-stack — dari REST API (Node.js / Go) hingga antarmuka React, Nuxt, dan Tailwind"
    ),
    emoji(
      "⚡ Mengolah data spasial dan membuat peta interaktif dengan QGIS dan OpenLayers"
    ),
    emoji(
      "⚡ Menulis utilitas desktop (Python) serta firmware sistem embedded berbasis ESP32"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "PHP",
      fontAwesomeClassname: "fab fa-php"
    },
    {
      skillName: "Bootstrap",
      fontAwesomeClassname: "fab fa-bootstrap"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "MySQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "QGIS",
      fontAwesomeClassname: "fas fa-map-marked-alt"
    },
    {
      skillName: "Cisco Packet Tracer",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "ESP32 / IoT",
      fontAwesomeClassname: "fas fa-microchip"
    },
    {
      skillName: "Flutter",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Universitas PGRI Semarang",
      logo: logoUpgris,
      subHeader: "S1 Informatika",
      duration: "September 2024 - Sekarang",
      desc: "Fokus pada pengembangan web, rekayasa perangkat lunak, sistem informasi geografis, dan keamanan informasi.",
      descBullets: [
        "Terlibat dalam proyek tim pengembangan LMS kampus (Team Membangun Negeri)",
        "Menyusun penelitian analisis spasial kepadatan penduduk Kabupaten Pekalongan 2024"
      ]
    },
    {
      schoolName: "SMA Fuhiyah Mranggen, Demak",
      logo: logoSma,
      subHeader: "MIPA (Matematika dan Ilmu Pengetahuan Alam)",
      duration: "2021 - 2024",
      desc: "Menempuh jurusan MIPA dengan penekanan pada matematika dan sains, sekaligus mulai mendalami dasar pemrograman secara mandiri."
    },
    {
      schoolName: "SMPN 1 Sragi, Pekalongan",
      logo: logoSmp,
      subHeader: "Sekolah Menengah Pertama",
      duration: "2018 - 2021",
      desc: "Menyelesaikan pendidikan menengah pertama dengan ketertarikan awal pada perangkat komputer."
    },
    {
      schoolName: "SDN 01 Sumublor",
      logo: logoSd,
      subHeader: "Sekolah Dasar",
      duration: "2012 - 2018",
      desc: "Pendidikan dasar selama enam tahun."
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Web Frontend", //Insert stack or technology you have experience in
      progressPercentage: "80%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Python & OOP",
      progressPercentage: "78%"
    },
    {
      Stack: "GIS & Analisis Spasial",
      progressPercentage: "75%"
    },
    {
      Stack: "Backend & REST API",
      progressPercentage: "72%"
    },
    {
      Stack: "Database (SQL)",
      progressPercentage: "68%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Backend, QA & Dokumentasi",
      company: "E-Learning Kampus (Team Membangun Negeri)",
      companylogo: logoLms,
      date: "2026",
      desc: "Pengembangan sistem manajemen pembelajaran daring untuk kampus, mulai dari perancangan basis data hingga pengujian.",
      descBullets: [
        "Menyusun REST API (Node.js, Express, Prisma, PostgreSQL) dengan autentikasi JWT dan validasi Zod",
        "Menerapkan aturan presensi digital dan gatekeeping kehadiran minimal 70% untuk kelayakan UAS",
        "Menyusun dokumen kebutuhan (SRS/PRD) serta skenario pengujian QA"
      ]
    },
    {
      role: "Security & Backend Engineer",
      company: "StegoLab — Laboratorium Steganografi Citra",
      companylogo: logoStegolab,
      date: "2026",
      desc: "Proyek tim mata kuliah Keamanan Siber: aplikasi web interaktif untuk menyembunyikan dan mengaudit ketahanan pesan pada citra digital.",
      descBullets: [
        "Mengimplementasikan mode LSB (spatial) dan Robust (DCT 8x8 + QIM + Reed-Solomon)",
        "Menambahkan enkripsi payload AES-256-GCM dengan kunci berbasis PBKDF2",
        "Membangun Robustness Lab yang menguji 13 jenis serangan dan menghitung MSE/PSNR/SSIM"
      ]
    },
    {
      role: "Firmware & Web Dashboard Developer",
      company: "VIP Bandeng Sorter (ESP32)",
      companylogo: logoBandeng,
      date: "2026",
      desc: "Proyek tim berupa sistem sortir ikan bandeng otomatis dengan mikrokontroler ESP32 sebagai unit utama dan dashboard web real-time.",
      descBullets: [
        "Membaca jarak objek dengan sensor ultrasonik HC-SR04 untuk klasifikasi Grade A/B",
        "Mengendalikan dua servo sebagai aktuator pemindah ikan",
        "Membangun dashboard web (glassmorphism) dengan grafik distribusi dan ekspor CSV"
      ]
    },
    {
      role: "Web Developer",
      company: "KKL Informatika UPGRIS 2026",
      companylogo: logoKkl,
      date: "2026",
      desc: "Website dokumentasi kegiatan Kuliah Kerja Lapangan program studi Informatika beserta panel admin pengelolaan konten.",
      descBullets: [
        "Membangun halaman publik: hero, linimasa itinerary, galeri, dan video",
        "Membuat panel admin untuk CRUD destinasi, galeri, dan moderasi feedback pengunjung"
      ]
    },
    {
      role: "Frontend Developer (Tim)",
      company: "GDG UNIKA — Chatbot & Landing Page",
      companylogo: logoGdg,
      date: "2026",
      desc: "Kontribusi pada kegiatan Google Developer Groups UNIKA: membuat prototipe antarmuka chatbot dan landing page produk UMKM.",
      descBullets: [
        "Membangun UI chatbot pemesanan dengan knowledge base berbasis JavaScript",
        "Merancang landing page bertema premium beserta struktur navigasinya"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Proyek & Karya",
  subtitle: "PROYEK AKADEMIK, TIM, DAN PRIBADI YANG PERNAH SAYA KERJAKAN",
  projects: [
    {
      image: projectWebgis,
      projectName: "WebGIS Kabupaten Pekalongan",
      projectDesc:
        "(Proyek individu) WebGIS analisis spasial pola persebaran kepadatan penduduk dan jumlah murid SMP di 19 kecamatan Kabupaten Pekalongan 2024 — peta tematik Natural Breaks 5 kelas, uji korelasi Pearson & Spearman, analisis kuadran, dashboard statistik, dan ekspor CSV.",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://luthfi1006.github.io/WEB_GIS/"
        },
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/WEB_GIS"
        }
      ]
    },
    {
      image: projectLms,
      projectName: "E-Learning Kampus (LMS)",
      projectDesc:
        "(Proyek tim · Peran: backend, QA & dokumentasi) Sistem manajemen pembelajaran daring dengan tiga peran (Admin/Dosen/Mahasiswa): 16 pertemuan per kelas, presensi digital berbasis state machine, tugas & kuis interaktif, gatekeeping kehadiran ≥70%, rekap nilai, dan audit trail.",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://rpl-lms.vercel.app"
        },
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/rpl-lms"
        }
      ]
    },
    {
      image: projectStegolab,
      projectName: "StegoLab — Steganografi & Uji Ketahanan Citra",
      projectDesc:
        "(Proyek tim · Peran: engine & pengujian) Laboratorium steganografi citra: mode LSB (spatial) dan Robust (DCT + QIM + Reed-Solomon), enkripsi AES-256-GCM, Bitplane Viewer 8 lapisan, serta Robustness Lab dengan 13 jenis serangan dan metrik MSE/PSNR/SSIM.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/stego-cyber"
        }
      ]
    },
    {
      image: projectBandeng,
      projectName: "Automated Bandeng Sorter (ESP32)",
      projectDesc:
        "(Proyek tim · Peran: firmware & dashboard) Sistem sortir ikan bandeng otomatis berbasis ESP32: sensor ultrasonik HC-SR04 mengukur ukuran, dua servo memilah Grade A/B, lalu dashboard web real-time menampilkan counter, grafik distribusi, dan ekspor CSV.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/Sortir_bandeng"
        }
      ]
    },
    {
      image: projectKkl,
      projectName: "KKL Informatika UPGRIS 2026",
      projectDesc:
        "(Proyek tim · Peran: pengembangan web) Website dokumentasi Kuliah Kerja Lapangan beserta panel admin untuk CRUD profil, destinasi, galeri, video, dan moderasi feedback pengunjung.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/kkl-informatika-upgris-2026"
        }
      ]
    },
    {
      image: projectCrypto,
      projectName: "Classical Cryptography Visualizer",
      projectDesc:
        "(Proyek individu) Aplikasi desktop Python dengan GUI Tkinter untuk Caesar cipher dan Double Columnar Transposition, dilengkapi visualisasi matriks dan trace langkah per langkah proses enkripsi serta dekripsi.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/cyber-security-scripts"
        }
      ]
    },
    {
      image: projectKamus,
      projectName: "Simple Bilingual Dictionary (Kamus EN–ID)",
      projectDesc:
        "(Proyek individu) Aplikasi kamus interaktif berbasis Python & PyQt5: menerjemahkan kata maupun kalimat, menambah entri baru, menyimpan daftar favorit, dan mengekspor ke TXT. Dibundel menjadi executable standalone.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/simple-bilingual-dictionary"
        }
      ]
    },
    {
      image: projectInventory,
      projectName: "Simple Inventory (Flutter)",
      projectDesc:
        "(Proyek individu) Aplikasi manajemen inventaris multiplatform: autentikasi Firebase, CRUD barang real-time dengan Cloud Firestore per pengguna, dan dashboard ringkasan.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/simple_inventory-flutter"
        }
      ]
    },
    {
      image: projectChatbot,
      projectName: "Ngab Blenger Chatbot",
      projectDesc:
        "(Proyek tim GDG UNIKA) Prototipe antarmuka chatbot untuk pemesanan dan FAQ kuliner — menjawab otomatis pertanyaan seputar lokasi, jam buka, menu, harga, pengiriman, dan promo melalui knowledge base JavaScript.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/GDG-UNIKA"
        }
      ]
    },
    {
      image: projectLandingpage,
      projectName: "Dani Bakery Landing Page",
      projectDesc:
        "(Proyek tim GDG UNIKA) Landing page bertema premium cokelat dengan hero persuasif, grid value proposition, dan navbar sticky yang responsif.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/Luthfi1006/GDG-UNIKA"
        }
      ]
    },
    {
      image: projectEcoharvest,
      projectName: "EcoHarvest Digital",
      projectDesc:
        "(Proyek individu, tugas kuliah) Company profile bertema IoT & AI pertanian: beranda dengan sapaan otomatis sesuai waktu, halaman layanan, galeri, dan form kontak."
    },
    {
      image: projectKalkulator,
      projectName: "Kalkulator Mini (Scientific)",
      projectDesc:
        "(Proyek individu) Kalkulator ilmiah bergaya dark mode: operasi trigonometri dalam derajat, akar, tanda kurung otomatis, serta evaluasi ekspresi yang di-sandbox tanpa builtins."
    },
    {
      image: projectNumerik,
      projectName: "Metode Numerik",
      projectDesc:
        "(Proyek individu, tugas kuliah) Implementasi Python untuk mencari akar persamaan non-linear: metode Newton-Raphson, Regula-Falsi, dan tabulasi nilai fungsi pada interval tertentu."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji("I LOVE TO SHARE MY LIMITED KNOWLEDGE 😅"),
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Silakan unduh CV saya",
  display: true // Set true after resumeLink is filled in
};

const contactInfo = {
  title: emoji("Hubungi Saya ☎️"),
  subtitle:
    "Ada proyek, tawaran kolaborasi, atau sekadar ingin menyapa? Kirim pesan ya!",
  number: "+62 895-3332-2765-3",
  email_address: "luthfiabdullahmuhamad@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
