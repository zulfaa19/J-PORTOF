export interface ToolItem {
  name: string
  icon: string | null
}

export interface CarouselSlide {
  id: string
  title: string
  image: string
  ratio: '1:1' | '4:5'
}

export interface PosterItem {
  id: string
  title: string
  desc: string
  image: string
  slot?: string
}

export interface EbookItem {
  id: string
  title: string
  badge: string
  theme: 'light-blue' | 'dark-navy' | 'teal-geo' | 'forest-green'
  coverImage: string
  heyzineUrl: string
  buttonText: string
}

export interface DigitalProject {
  id: string
  label: string
  url: string
  image: string
  screenType: 'marketing' | 'lms' | 'scratch' | 'windmill'
}

export interface CollegeHighlight {
  label: string
  type: 'cert' | 'photo'
}

export interface PinnedWorkItem {
  id: string
  title: string
  subtitle: string
  year: string
  thumb: string
  category: 'personal-color' | 'digital' | 'ebooks'
}

export interface TrackItem {
  id: string
  title: string
  artist: string
  durationSec: number
  durationLabel: string
  coverBg: string
  coverAccent: string
  coverImage: string
  chordHz: number[]
}

export const PORTFOLIO = {
  profile: {
    fullName: 'Isnaini Zulfa Rakhmania',
    shortName: 'Isnaini Zulfa',
    idCardName: 'ISNAINI ZULFA R.',
    program: 'S1 Teknologi Pendidikan',
    university: 'Universitas Negeri Malang',
    universityShort: 'UM',
    city: 'Malang',
    semester: 6,
    gpa: '3,94/4,00',
    gpaShort: '3,94',
    organization: 'Pengurus Himpunan Mahasiswa Departemen Teknologi Pendidikan (HMD TEP)',
    organizationPeriods: '2 periode (2024–2025)',
    photos: {
      favicon: './brand-logo.svg',
      about: './image/tentangsaya.webp',
      skills: './image/skillteknik.webp',
      idCard: './image/idcard.webp',
    },
  },
  about: [
    'Saya merupakan mahasiswa semester 6, S1 Teknologi Pendidikan, Universitas Negeri Malang dengan IPK 3,94/4,00. Memiliki ketertarikan dan pengalaman dalam pengembangan desain pembelajaran, media pembelajaran digital, multimedia interaktif, perancangan website, serta pengembangan konten edukatif melalui berbagai proyek perkuliahan.',
    'Selama masa perkuliahan, saya aktif mengikuti berbagai kegiatan kampus, khususnya kegiatan di tingkat departemen dan fakultas, serta memiliki pengalaman menjadi Pengurus Himpunan Mahasiswa Departemen Teknologi Pendidikan (HMD TEP) selama dua periode. Saya terbiasa bekerja secara terstruktur, bertanggung jawab terhadap tugas, serta mampu mengidentifikasi permasalahan dan mengembangkan ide menjadi solusi.',
  ],
  copywriting: {
    metaDescriptionHome:
      'Portofolio kreatif Isnaini Zulfa Rakhmania — Mahasiswa S1 Teknologi Pendidikan Universitas Negeri Malang.',
    metaDescriptionProjects:
      'Galeri proyek, e-modul Heyzine, desain grafis, LMS, KKN UM-BBM, dan pengalaman kuliah Isnaini Zulfa Rakhmania.',
    heroTitle: 'PORTOFOLIO',
    heroSubtitle: 'A place where ideas become visuals, stories, and experiences.',
    heroPeriod: 'Creative Journey 2024 - 2026',
    teaserHeading: 'Some things I’VE MADE.',
    teaserCopy:
      'Di balik setiap proyek, ada proses belajar, mencoba, dan mengembangkan ide menjadi sesuatu yang nyata. Jelajahi berbagai proyek yang telah saya kembangkan sebagai bentuk eksplorasi ide, kreativitas, dan penerapan teknologi dalam menciptakan solusi yang bermakna.',
    teaserCta: 'Lihat Galeri Project',
    marqueeText: 'Temukan cerita di balik setiap karya saya',
    projectsPageTitle: 'PROJECT DAN PENGALAMAN',
    footerHeading: 'Let’s Create Something Meaningful Together.',
    footerCopy:
      'Setiap proyek dan pengalaman yang saya miliki merupakan bagian dari proses belajar dan pengembangan diri. Dengan bekal pengetahuan, keterampilan, kreativitas, serta pengalaman yang telah saya peroleh, saya siap untuk terus belajar, beradaptasi, dan memberikan kontribusi terbaik.',
  },
  socials: {
    instagram: {
      handle: '@isnainizulfa',
      url: 'https://www.instagram.com/isnainizulfa/',
    },
    linkedin: {
      handle: 'Isnaini Zulfa',
      url: 'https://www.linkedin.com/in/isnaini-zulfa/',
    },
    email: {
      address: 'isnaini.zulfa@gmail.com',
      url: 'mailto:isnaini.zulfa@gmail.com',
    },
  },
  skills: {
    soft: [
      'Communication',
      'Teamwork & Collaboration',
      'Creative Thinking',
      'Problem Solving',
      'Adaptability',
      'Time Management',
      'Initiative & Proactiveness',
      'Self & Fast Learning',
      'Organizational & Coordination',
    ],
    hard: [
      'Graphic Design',
      'Social Media Management',
      'SEO Copywriting',
      'Content Production',
      'Schedule Management',
      'Administrative Management',
      'Instructional Design',
      'Learning Media Development',
      'Multimedia Development',
      'Website Prototyping',
      'Research & Needs Analysis',
    ],
  },
  tools: {
    dataAnalysisAndResearch: [
      { name: 'Google Scholar', icon: null },
      { name: 'Zotero', icon: null },
      { name: 'Claude', icon: null },
      { name: 'Google Spreadsheet', icon: null },
      { name: 'RStudio', icon: null },
    ] as ToolItem[],
    officeAndProductivity: [
      { name: 'Gmail', icon: null },
      { name: 'Google Calendar', icon: null },
      { name: 'Google Drive', icon: null },
      { name: 'Google Docs', icon: null },
      { name: 'Notion', icon: null },
      { name: 'Google Meet', icon: null },
      { name: 'Zoom', icon: null },
      { name: 'Google Spreadsheet', icon: null },
    ] as ToolItem[],
    creativeProduction: [
      { name: 'Figma', icon: null },
      { name: 'Canva', icon: null },
      { name: 'CapCut', icon: './image/icon-capcut.webp' },
      { name: 'VSCodium', icon: './image/icon-vscodium.webp' },
      { name: 'Borland Delphi 7', icon: './image/icon-delphi7.webp' },
      { name: 'Heyzine Flipbooks', icon: './image/icon-heyzine.webp' },
      { name: 'Scratch', icon: './image/icon-scratch.webp' },
      { name: 'Netlify', icon: null },
    ] as ToolItem[],
  },
  projects: {
    carousels: {
      topRow: [
        { id: 'carousel-1', title: 'Menjadi Lebih Luar Biasa', image: './image/imagecarousel-1.webp', ratio: '1:1' },
        { id: 'carousel-2', title: 'Beri Diri Waktu dan Ruang untuk Eksplorasi', image: './image/imagecarousel-2.webp', ratio: '1:1' },
        { id: 'carousel-3', title: 'Ide Yang Menumbuhkan Branding', image: './image/imagecarousel-3.webp', ratio: '1:1' },
        { id: 'carousel-4', title: 'Bangkit dan Mulai Lagi Langkahmu', image: './image/imagecarousel-4.webp', ratio: '1:1' },
        { id: 'carousel-5', title: 'Jelajahi Kreativitas-Mu', image: './image/imagecarousel-5.webp', ratio: '1:1' },
        { id: 'carousel-6', title: 'Kreatif Webinar dan Workshop', image: './image/imagecarousel-6.webp', ratio: '1:1' },
        { id: 'carousel-7', title: 'Upgrade Dirimu Menuju Kesuksesan', image: './image/imagecarousel-7.webp', ratio: '1:1' },
        { id: 'carousel-8', title: 'Menggali Potensi Untuk Berfikir Kreatif', image: './image/imagecarousel-8.webp', ratio: '1:1' },
      ] as CarouselSlide[],
      bottomLeft: [
        { id: 'carousel-left-1', title: 'Tidak Semua Skill Harus Kamu Kuasai', image: './image/imagecarousel-left-1.webp', ratio: '4:5' },
        { id: 'carousel-left-2', title: 'Sering Kali Kita Belajar Karna Ikut-Ikutan', image: './image/imagecarousel-left-2.webp', ratio: '4:5' },
        { id: 'carousel-left-3', title: 'Sebenarnya Apa yang Kamu Butuhkan', image: './image/imagecarousel-left-3.webp', ratio: '4:5' },
        { id: 'carousel-left-4', title: 'Tentukan Arah yang Ingin Kamu Capai', image: './image/imagecarousel-left-4.webp', ratio: '4:5' },
        { id: 'carousel-left-5', title: 'Kenali Kemampuan yang Sudah Kamu Miliki', image: './image/imagecarousel-left-5.webp', ratio: '4:5' },
        { id: 'carousel-left-6', title: 'Temukan Kemampuan yang Masih Perlu Dikembangkan', image: './image/imagecarousel-left-6.webp', ratio: '4:5' },
        { id: 'carousel-left-7', title: 'Apa yang Paling Relevan', image: './image/imagecarousel-left-7.webp', ratio: '4:5' },
        { id: 'carousel-left-8', title: 'Sebagai Contoh', image: './image/imagecarousel-left-8.webp', ratio: '4:5' },
        { id: 'carousel-left-9', title: 'Bukan Tentang Bisa Semuanya', image: './image/imagecarousel-left-9.webp', ratio: '4:5' },
      ] as CarouselSlide[],
      bottomRightTop: [
        { id: 'carousel-rt-1', title: 'Bangun Growth Mindset Untuk Sukses', image: './image/imagecarousel-rt-1.webp', ratio: '1:1' },
        { id: 'carousel-rt-2', title: 'Strategi Marketing & Komunikasi', image: './image/imagecarousel-rt-2.webp', ratio: '1:1' },
        { id: 'carousel-rt-3', title: 'Pengembangan Pola Pikir', image: './image/imagecarousel-rt-3.webp', ratio: '1:1' },
        { id: 'carousel-rt-4', title: 'Ciri Seseorang yang Mempunyai Growth Mindset', image: './image/imagecarousel-rt-4.webp', ratio: '1:1' },
        { id: 'carousel-rt-5', title: 'Ilustrasi Growth Mindset', image: './image/imagecarousel-rt-5.webp', ratio: '1:1' },
        { id: 'carousel-rt-6', title: 'Follow dan Share ke Teman-Teman Kamu', image: './image/imagecarousel-rt-6.webp', ratio: '1:1' },
      ] as CarouselSlide[],
      bottomRightBottom: [
        { id: 'carousel-rb-1', title: '10 Responsive Web Design', image: './image/imagecarousel-rb-1.webp', ratio: '1:1' },
        { id: 'carousel-rb-2', title: 'Pahami Kiat Strategi Business Marketing Expert', image: './image/imagecarousel-rb-2.webp', ratio: '1:1' },
        { id: 'carousel-rb-3', title: 'Optimalkan Bahasa Tubuh Dalam Public Speaking', image: './image/magecarousel-rb-3.webp', ratio: '1:1' },
        { id: 'carousel-rb-4', title: 'Apa Itu Business Marketing Expert', image: './image/imagecarousel-rb-4.webp', ratio: '1:1' },
        { id: 'carousel-rb-5', title: 'Development Harus Tau 10 Hal Ini', image: './image/imagecarousel-rb-5.webp', ratio: '1:1' },
        { id: 'carousel-rb-6', title: 'Follow dan Share ke Teman-Teman Kamu', image: './image/magecarousel-rb-6.webp', ratio: '1:1' },
      ] as CarouselSlide[],
      handMockup: './image/MockUpcaraousel1-1.webp',
      handMockupAlternative: './image/MockUpcaraousel1.webp',
    },
    posters: [
      {
        id: 'poster-1',
        title: 'Infografis Strategi Desain Pembelajaran',
        desc: 'Infografis visual informatif dengan hierarki tipografi yang jelas untuk media edukasi mahasiswa.',
        image: './image/poster-1.webp',
      },
      {
        id: 'poster-2',
        title: 'Poster Ucapan Selamat Hari Raya Idul Fitri 1447 H',
        desc: 'Desain poster digital bertema arsitektur masjid malam hari dengan tipografi emas elegan.',
        image: './image/poster-2.webp',
      },
      {
        id: 'poster-3',
        title: 'Poster Marhaban Ya Ramadan',
        desc: 'Desain poster menyambut bulan suci Ramadan dengan nuansa biru langit malam dan gradasi hangat.',
        image: './image/poster-3.webp',
      },
      {
        id: 'poster-4',
        title: 'Poster Eid Mubarak 1446 H',
        desc: 'Poster ucapan Idul Fitri bergaya minimalis terang dengan aksen kaligrafi modern.',
        image: './image/poster-4.webp',
      },
    ] as PosterItem[],
    sepenPosters: [
      {
        id: 'sepen-1',
        title: 'OPREC Volunteer Pengabdian Pendidikan 2025',
        desc: 'Poster Open Recruitment Volunteer kegiatan pengabdian masyarakat HMD TEP UM 2025.',
        image: './image/pdd-1.webp',
        slot: 'tall-1',
      },
      {
        id: 'sepen-2',
        title: 'Template Live Report Pengabdian Pendidikan',
        desc: 'Frame Instagram Story untuk dokumentasi real-time kegiatan Pengabdian Pendidikan.',
        image: './image/pdd-2.webp',
        slot: 'tall-2',
      },
      {
        id: 'sepen-3',
        title: 'Coming Soon Pengabdian Pendidikan 2025',
        desc: 'Teaser feed pengumuman pembukaan rangkaian acara Pengabdian Pendidikan HMD TEP.',
        image: './image/pdd-3.webp',
        slot: 'wide',
      },
      {
        id: 'sepen-4',
        title: 'Open Donasi Pengabdian Pendidikan',
        desc: 'Poster ajakan donasi buku dan perlengkapan belajar untuk anak-anak.',
        image: './image/pdd-4.webp',
        slot: 'pair-1',
      },
      {
        id: 'sepen-5',
        title: 'Pengabdian Pendidikan HMD TEP 2025',
        desc: 'Poster utama publikasi kegiatan Pengabdian Pendidikan HMD TEP 2025.',
        image: './image/pdd-5.webp',
        slot: 'pair-2',
      },
    ] as PosterItem[],
    ebooks: [
      {
        id: 'emodul-1',
        title: 'Desain & Pengembangan Media Pembelajaran Digital',
        badge: 'E-Modul',
        theme: 'light-blue',
        coverImage: './image/ebook-1.webp',
        heyzineUrl: 'https://heyzine.com/flip-book/96e038c694.html',
        buttonText: 'Lihat E-Modul',
      },
      {
        id: 'emodul-2',
        title: 'Gamification dalam Pembelajaran Modern',
        badge: 'E-Book',
        theme: 'dark-navy',
        coverImage: './image/ebook-2.webp',
        heyzineUrl: 'https://heyzine.com/flip-book/2e933fb19d.html',
        buttonText: 'Lihat E-Modul',
      },
      {
        id: 'emodul-3',
        title: 'Modul Pelatihan Pengembangan Kompetensi',
        badge: 'E-Modul',
        theme: 'teal-geo',
        coverImage: './image/ebook-3.webp',
        heyzineUrl: 'https://heyzine.com/flip-book/67070f6f03.html',
        buttonText: 'Lihat E-Modul',
      },
      {
        id: 'emodul-4',
        title: 'Membangun Kebun Organik di Rumah',
        badge: 'E-Book',
        theme: 'forest-green',
        coverImage: './image/ebook-4.webp',
        heyzineUrl: 'https://heyzine.com/flip-book/4c6c57a5ad.html',
        buttonText: 'Lihat E-Modul',
      },
    ] as EbookItem[],
    personalColorTraining: {
      title: 'Pelatihan Personal Color for Smart Styling',
      posterImage: './image/pcposter.webp',
      ebookCoverImage: './image/pcmodul.webp',
      lmsTabletImage: './image/pclms.webp',
      heyzineUrl: 'https://heyzine.com/flip-book/3cbd22f038.html',
      buttonText: 'Lihat E-Modul',
      description:
        'Pelatihan Personal Color Consultation for Smart Styling merupakan proyek perancangan program pelatihan berbasis teknologi yang dirancang untuk membantu peserta mengenali karakter warna personal yang sesuai dengan warna kulit, gaya berpakaian, serta kebutuhan komunikasi visual. Proyek ini mencakup analisis kebutuhan pelatihan, perancangan kurikulum dan modul pembelajaran interaktif, penyusunan media presentasi serta evaluasi pelatihan berbasis LMS guna menciptakan pengalaman belajar yang aplikatif dan menarik.',
    },
    digitalProjects: [
      {
        id: 'web-mielidi',
        label: 'Website Marketing Produk Ube Puff',
        url: '',
        image: './image/lms-1.webp',
        screenType: 'marketing',
      },
      {
        id: 'lms-project',
        label: 'Pengembangan LMS Fotosintesis',
        url: '',
        image: './image/lms-2.webp',
        screenType: 'lms',
      },
      {
        id: 'media-scratch',
        label: 'Media Pembelajaran Scratch',
        url: '',
        image: './image/lms-3.webp',
        screenType: 'scratch',
      },
      {
        id: 'media-interaktif',
        label: 'Media Pembelajaran Delphi-7',
        url: '',
        image: './image/lms-4.webp',
        screenType: 'windmill',
      },
    ] as DigitalProject[],
  },
  experiences: {
    kkn: {
      title: 'UM-BBM (Belajar Bersama Masyarakat)',
      description:
        'Selama pelaksanaan UM Belajar Bersama Masyarakat (UM BBM), saya berkontribusi dalam bidang publikasi, dokumentasi, dan pengembangan konten digital. Saya bertugas sebagai Staf Publikasi dan Dokumentasi (PDD) dengan tanggung jawab mengelola akun Instagram KKN @storyof.ubalan, mulai dari mengelola informasi hingga mempublikasikan dokumentasi kegiatan. Selain itu, saya berperan sebagai scriptwriter dan voice over dalam proyek pembuatan video profil Desa Maguan serta menjadi video editor dalam pembuatan video profil Kampung KB Desa Maguan.',
      youtubeUrl: 'https://youtu.be/7QDOHJk-MXQ?si=EiMMvttFs4m0STMk',
      youtubeId: '7QDOHJk-MXQ',
      instagramHandle: '@storyof.ubalan',
      instagramUrl: 'https://www.instagram.com/storyof.ubalan/',
      idCardName: 'ISNAINI ZULFA R.',
      idCardRole: 'KKN UM-BBM',
      idCardPhoto: './image/idcard.webp',
      phoneMockup: './image/mockup.webp',
      collageBackground: './image/kkn.webp',
      highlights: [
        'Pembukaan KKN',
        'Mengajar SD',
        'Sosialisasi UMKM',
        'Kerja Bakti Desa',
        'Senam Pagi Warga',
        'Pojok Baca Anak',
        'Pendampingan Digital',
        'Lomba 17 Agustus',
        'Pelatihan Kreatif',
        'Posyandu Remaja',
        'Pentas Budaya',
        'Penutupan & Perpisahan',
      ],
    },
    collegeExperience: {
      organization: 'Pengurus HMD TEP Universitas Negeri Malang (2 periode: 2024 & 2025)',
      collageImage: './image/me.webp',
      highlights: [
        { label: 'Sertifikat Pengurus HMD TEP 2024', type: 'cert' },
        { label: 'Rapat Kerja HMD TEP', type: 'photo' },
        { label: 'Sertifikat Panitia Pengabdian', type: 'cert' },
        { label: 'Dokumentasi Fakultas Ilmu Pendidikan', type: 'photo' },
        { label: 'Sertifikat Seminar Nasional', type: 'cert' },
        { label: 'Kegiatan Mahasiswa TEP', type: 'photo' },
        { label: 'Sertifikat Pengurus HMD TEP 2025', type: 'cert' },
        { label: 'Kolaborasi Proyek Perkuliahan', type: 'photo' },
        { label: 'Sertifikat Pelatihan Desain', type: 'cert' },
        { label: 'Workshop Media Pembelajaran', type: 'photo' },
        { label: 'Piagam Apresiasi Kepanitiaan', type: 'cert' },
        { label: 'Momen Kebersamaan Angkatan', type: 'photo' },
      ] as CollegeHighlight[],
    },
  },
  pinnedWork: [
    {
      id: 'pc-training',
      title: 'Personal Color for Smart Styling',
      subtitle: 'Training & LMS Design',
      year: '2026',
      thumb: './image/pcposter.webp',
      category: 'personal-color',
    },
    {
      id: 'lms-fotosintesis',
      title: 'Pengembangan LMS Fotosintesis',
      subtitle: 'Digital Learning Media',
      year: '2026',
      thumb: './image/lms-2.webp',
      category: 'digital',
    },
    {
      id: 'emodul-digital',
      title: 'Desain Media Pembelajaran Digital',
      subtitle: 'Heyzine Interactive E-Modul',
      year: '2026',
      thumb: './image/ebook-1.webp',
      category: 'ebooks',
    },
  ] as PinnedWorkItem[],
  playlist: [
    {
      id: 'creative-flow',
      title: 'Creative Flow',
      artist: 'Study Lo-Fi · Offline',
      durationSec: 180,
      durationLabel: '3:00',
      coverBg: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
      coverAccent: '#a5b4fc',
      coverImage: './image/pcposter.webp',
      chordHz: [261.63, 329.63, 392.0, 493.88],
    },
    {
      id: 'malang-drizzle',
      title: 'Malang Drizzle',
      artist: 'Ambient Rhodes · Offline',
      durationSec: 215,
      durationLabel: '3:35',
      coverBg: 'linear-gradient(135deg, #1d4350 0%, #a43931 100%)',
      coverAccent: '#fbcfe8',
      coverImage: './image/poster-3.webp',
      chordHz: [220.0, 261.63, 329.63, 392.0],
    },
    {
      id: 'midnight-canvas',
      title: 'Midnight Canvas',
      artist: 'Design Session · Offline',
      durationSec: 194,
      durationLabel: '3:14',
      coverBg: 'linear-gradient(135deg, #0f2027 0%, #2c5364 100%)',
      coverAccent: '#67e8f9',
      coverImage: './image/ebook-2.webp',
      chordHz: [196.0, 246.94, 293.66, 369.99],
    },
    {
      id: 'ubalan-memories',
      title: 'Ubalan Memories',
      artist: 'Acoustic Pad · Offline',
      durationSec: 240,
      durationLabel: '4:00',
      coverBg: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
      coverAccent: '#bef264',
      coverImage: './image/kkn.webp',
      chordHz: [174.61, 220.0, 261.63, 329.63],
    },
  ] as TrackItem[],
}

export const ALL_CAROUSEL_COUNT =
  PORTFOLIO.projects.carousels.topRow.length +
  PORTFOLIO.projects.carousels.bottomLeft.length +
  PORTFOLIO.projects.carousels.bottomRightTop.length +
  PORTFOLIO.projects.carousels.bottomRightBottom.length
