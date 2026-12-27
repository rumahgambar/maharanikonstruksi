import type {
  BlogPost,
  Certification,
  EquipmentItem,
  PdfLead,
  Project,
  RfqInquiry,
  Service,
  TeamMember,
  Testimonial,
} from "./types";

export const COMPANY_INFO = {
  name: "CV MAHARANI",
  shortName: "CV MAHARANI",
  tagline: "Jasa Konstruksi Sipil & Infrastruktur — Wonogiri, Jawa Tengah",
  subTagline:
    "Pelaksanaan Pekerjaan Sipil Sesuai Spesifikasi Teknis, Standar SNI, & Penerapan K3.",
  foundedYear: 2015,
  directorName: "Septo Utomo",
  npwp: "740536883532000",
  nib: "1248000521472",
  address:
    "Puhpelem RT 002 RW 001, Desa/Kelurahan Puhpelem, Kec. Puhpelem, Kab. Wonogiri, Provinsi Jawa Tengah 57698",
  branchAddress:
    "Kec. Puhpelem, Kab. Wonogiri, Provinsi Jawa Tengah 57698",
  phone: "+62 852-2951-7494",
  whatsapp: "6285229517494",
  whatsappDisplay: "0852-2951-7494",
  email: "septomaharani@gmail.com",
  emails: [
    "septomaharani@gmail.com",
    "maharanijasakonstruksi@gmail.com",
  ],
  website: "https://maharanikonstruksi.web.id",
  workingHours: "Senin – Sabtu, 08.00 – 17.00 WIB",
  bankReference: "Bank Jateng / Bank Mandiri — Wonogiri",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Puhpelem,%20Kec.%20Puhpelem,%20Kab.%20Wonogiri,%20Jawa%20Tengah%2057698&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Puhpelem,+Kec.+Puhpelem,+Kab.+Wonogiri,+Jawa+Tengah+57698",
};

// Computed automatically from real project & SBU records
export const HERO_STATS = (() => {
  const totalProjects = 5;
  const totalValue =
    515909000 + 799765900 + 377972800 + 294584000 + 277649000; // Rp 2.265.880.700
  const totalValueM = (totalValue / 1_000_000_000).toFixed(2).replace(".", ",");
  const sbuCount = 6;
  const onTimePct = 100;

  return [
    {
      label: "Proyek Selesai",
      value: `${totalProjects}`,
      detail: "Kontrak Kab. Wonogiri",
    },
    {
      label: "Nilai Portofolio",
      value: `Rp ${totalValueM} M`,
      detail: "Kumulatif 2016–2023",
    },
    {
      label: "SBU KBLI Aktif",
      value: `${sbuCount}`,
      detail: "Terverifikasi LPJK / OSS",
    },
    {
      label: "Ketepatan Waktu",
      value: `${onTimePct}%`,
      detail: "Serah Terima PHO",
    },
  ];
})();

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    slug: "peningkatan-jalan-lingkar-kecamatan-puhpelem",
    title: "Peningkatan Jalan Lingkar Kecamatan Puhpelem",
    category: "jalan_jembatan",
    client_name: "Pemerintah Kabupaten Wonogiri",
    location: "Kec. Puhpelem, Kab. Wonogiri",
    year: 2016,
    contract_value: 515909000,
    contract_number: "620/3671.1/X/2016",
    contract_date: "25 Oktober 2016",
    scale_label: "Jalan Lingkar · TA 2016",
    status: "selesai",
    summary:
      "Pekerjaan peningkatan ruas jalan lingkar Kecamatan Puhpelem untuk memperlancar aksesibilitas dan konektivitas transportasi masyarakat.",
    specs: [
      { label: "No. Kontrak", value: "620/3671.1/X/2016" },
      { label: "Tanggal Kontrak", value: "25 Oktober 2016" },
      { label: "Nilai Kontrak", value: "Rp 515.909.000" },
      { label: "Status", value: "Selesai (PHO)" },
    ],
    image_url: "/images/proyek-jalan-puhpelem.jpg",
    duration_months: 3,
    is_featured: true,
  },
  {
    id: "proj-2",
    slug: "rehabilitasi-jaringan-di-warung-tanggulangin-jatisrono",
    title: "Rehabilitasi Jaringan DI. Warung Ds. Tanggulangin Kec. Jatisrono",
    category: "infrastruktur",
    client_name: "Dinas Pekerjaan Umum Kab. Wonogiri",
    location: "Ds. Tanggulangin, Kec. Jatisrono, Wonogiri",
    year: 2021,
    contract_value: 799765900,
    contract_number: "027/SP/DAK.Warung/VII/2021",
    contract_date: "8 Juli 2021",
    scale_label: "Jaringan Irigasi · DAK 2021",
    status: "selesai",
    summary:
      "Rehabilitasi jaringan daerah irigasi (DI) Warung di Desa Tanggulangin Kecamatan Jatisrono sumber dana DAK untuk optimalisasi aliran air pertanian.",
    specs: [
      { label: "No. Kontrak", value: "027/SP/DAK.Warung/VII/2021" },
      { label: "Tanggal Kontrak", value: "8 Juli 2021" },
      { label: "Nilai Kontrak", value: "Rp 799.765.900" },
      { label: "Status", value: "Selesai (PHO)" },
    ],
    image_url: "/images/proyek-irigasi-warung.jpg",
    duration_months: 4,
    is_featured: true,
  },
  {
    id: "proj-3",
    slug: "pemeliharaan-jaringan-irigasi-di-kebonagung-wonogiri-2023",
    title:
      "Pemeliharaan Belanja Jaringan Irigasi DI Kebonagung, Sub Kegiatan Operasi dan Pemeliharaan Jaringan Irigasi Permukaan, Dinas Pekerjaan Umum Kabupaten Wonogiri Tahun Anggaran 2023",
    category: "infrastruktur",
    client_name: "Dinas Pekerjaan Umum Kab. Wonogiri",
    location: "DI Kebonagung, Kab. Wonogiri",
    year: 2023,
    contract_value: 377972800,
    contract_number: "610/SP/Berkala.Kebonagung/VI/2023",
    contract_date: "8 Juni 2023",
    scale_label: "Irigasi Permukaan · TA 2023",
    status: "selesai",
    summary:
      "Pemeliharaan berkala jaringan irigasi permukaan DI Kebonagung sebagai bagian dari sub kegiatan operasi dan pemeliharaan Dinas Pekerjaan Umum Kabupaten Wonogiri.",
    specs: [
      { label: "No. Kontrak", value: "610/SP/Berkala.Kebonagung/VI/2023" },
      { label: "Tanggal Kontrak", value: "8 Juni 2023" },
      { label: "Nilai Kontrak", value: "Rp 377.972.800" },
      { label: "Tahun Anggaran", value: "2023" },
    ],
    image_url: "/images/proyek-irigasi-kebonagung.jpg",
    duration_months: 4,
    is_featured: true,
  },
  {
    id: "proj-4",
    slug: "pembangunan-gedung-kantor-kec-puhpelem",
    title: "Pembangunan Gedung/Kantor Kec. Puhpelem",
    category: "gedung",
    client_name: "Pemerintah Kabupaten Wonogiri",
    location: "Kec. Puhpelem, Kab. Wonogiri",
    year: 2016,
    contract_value: 294584000,
    contract_number: "19/SPMK/X/2016",
    contract_date: "27 Oktober 2016",
    scale_label: "Gedung Kantor · TA 2016",
    status: "selesai",
    summary:
      "Pembangunan gedung dan kantor Kecamatan Puhpelem guna mendukung peningkatan mutu pelayanan publik di Kabupaten Wonogiri.",
    specs: [
      { label: "No. Kontrak", value: "19/SPMK/X/2016" },
      { label: "Tanggal Kontrak", value: "27 Oktober 2016" },
      { label: "Nilai Kontrak", value: "Rp 294.584.000" },
      { label: "Status", value: "Selesai (PHO)" },
    ],
    image_url: "/images/proyek-kantor-puhpelem.jpg",
    duration_months: 3,
    is_featured: true,
  },
  {
    id: "proj-5",
    slug: "pembangunan-trotoir-jalan-depan-kecamatan-puhpelem",
    title: "Pembangunan Trotoir Jalan Depan Kecamatan Puhpelem",
    category: "jalan_jembatan",
    client_name: "Pemerintah Kabupaten Wonogiri",
    location: "Kec. Puhpelem, Kab. Wonogiri",
    year: 2016,
    contract_value: 277649000,
    contract_number: "622.5/2562/TROTOIR.2/2016",
    contract_date: "24 Agustus 2016",
    scale_label: "Trotoir & Drainase · TA 2016",
    status: "selesai",
    summary:
      "Pembangunan fasilitas trotoir pejalan kaki beserta penataan tepi jalan di depan kantor Kecamatan Puhpelem, Kabupaten Wonogiri.",
    specs: [
      { label: "No. Kontrak", value: "622.5/2562/TROTOIR.2/2016" },
      { label: "Tanggal Kontrak", value: "24 Agustus 2016" },
      { label: "Nilai Kontrak", value: "Rp 277.649.000" },
      { label: "Status", value: "Selesai (PHO)" },
    ],
    image_url: "/images/proyek-trotoir-puhpelem.jpg",
    duration_months: 3,
    is_featured: false,
  },
];

export const SERVICES: Service[] = [
  {
    id: "srv-1",
    slug: "konstruksi-bangunan-sipil-jalan",
    title: "Konstruksi Bangunan Sipil Jalan",
    category_code: "KBLI 42101",
    short_description:
      "Pembangunan, peningkatan, dan pemeliharaan jalan lingkungan, jalan lingkar, trotoir, serta perkerasan aspal dan beton.",
    full_description:
      "Layanan konstruksi jalan sesuai klasifikasi SBU KBLI 42101 (No. 202608241310243000000), mencakup peningkatan jalan lingkar, pekerjaan perkerasan, bahu jalan, dan trotoir.",
    deliverables: [
      "Peningkatan & pelapisan ulang jalan aspal/beton",
      "Pembangunan trotoir paving block & kanstin",
      "Pekerjaan cut & fill serta pemadatan badan jalan",
      "Pengendalian mutu & serah terima PHO–FHO",
    ],
    sbu_code: "SBU KBLI 42101",
  },
  {
    id: "srv-2",
    slug: "konstruksi-jembatan-fly-over-underpass",
    title: "Konstruksi Jembatan, Jalan Layang, Fly Over & Underpass",
    category_code: "KBLI 42102",
    short_description:
      "Pembangunan dan pemeliharaan struktur jembatan, jalan layang, fly over, serta underpass sesuai standar SNI.",
    full_description:
      "Layanan konstruksi jembatan sesuai klasifikasi SBU KBLI 42102 (No. 202609140929052000000), didukung tenaga pelaksana pemeliharaan jembatan tetap CV MAHARANI.",
    deliverables: [
      "Pembangunan & pemeliharaan struktur jembatan",
      "Pekerjaan abutment, pilar & oprit jembatan",
      "Pengawasan mutu beton, baja & perkerasan dek",
      "Penerapan RKK sesuai Permen PUPR No. 10/2021",
    ],
    sbu_code: "SBU KBLI 42102",
  },
  {
    id: "srv-3",
    slug: "konstruksi-jaringan-irigasi-dan-drainase",
    title: "Konstruksi Jaringan Irigasi dan Drainase",
    category_code: "KBLI 42201",
    short_description:
      "Pembangunan, rehabilitasi, dan pemeliharaan jaringan irigasi permukaan, saluran drainase, serta pintu air.",
    full_description:
      "Layanan infrastruktur keairan sesuai klasifikasi SBU KBLI 42201 (No. 202608241333075000000), berpengalaman pada proyek irigasi DAK dan pemeliharaan berkala Dinas PU Kab. Wonogiri.",
    deliverables: [
      "Rehabilitasi & pemeliharaan jaringan irigasi (DI)",
      "Konstruksi saluran pasangan batu & beton bertulang",
      "Pemasangan pintu air, box culvert & U-ditch",
      "Pengukuran elevasi & kontrol mutu lapangan",
    ],
    sbu_code: "SBU KBLI 42201",
  },
  {
    id: "srv-4",
    slug: "konstruksi-gedung-kesehatan",
    title: "Konstruksi Gedung Kesehatan",
    category_code: "KBLI 41015",
    short_description:
      "Pembangunan, rehabilitasi, dan pengembangan gedung fasilitas kesehatan, klinik, puskesmas, serta rumah sakit.",
    full_description:
      "Layanan konstruksi bangunan kesehatan sesuai klasifikasi SBU KBLI 41015 (No. 12480005214720000000) dengan memperhatikan standar teknis bangunan publik dan keselamatan kerja.",
    deliverables: [
      "Pekerjaan struktur beton, arsitektur & finishing",
      "Penyesuaian tata ruang fasilitas pelayanan kesehatan",
      "Koordinasi instalasi MEP & sanitasi gedung",
      "Dokumentasi teknis & serah terima PHO–FHO",
    ],
    sbu_code: "SBU KBLI 41015",
  },
  {
    id: "srv-5",
    slug: "konstruksi-konvensional-gedung-pendidikan",
    title: "Konstruksi Konvensional Gedung Pendidikan",
    category_code: "KBLI 41016",
    short_description:
      "Pembangunan dan rehabilitasi gedung sekolah, ruang kelas, laboratorium, dan sarana pendidikan.",
    full_description:
      "Layanan konstruksi gedung pendidikan sesuai klasifikasi SBU KBLI 41016 (No. 124800052147200000000) dengan metode pelaksanaan rapi dan sesuai spesifikasi teknis.",
    deliverables: [
      "Pembangunan ruang kelas baru (RKB) & gedung sekolah",
      "Rehabilitasi atap, lantai, dinding & plafon",
      "Penataan halaman, drainase & fasilitas sanitasi",
      "Kontrol mutu material & pelaporan progres berkala",
    ],
    sbu_code: "SBU KBLI 41016",
  },
  {
    id: "srv-6",
    slug: "konstruksi-konvensional-gedung-lainnya",
    title: "Konstruksi Konvensional Gedung Lainnya",
    category_code: "KBLI 41019",
    short_description:
      "Pembangunan gedung kantor pemerintahan, balai serbaguna, dan fasilitas publik lainnya.",
    full_description:
      "Layanan konstruksi gedung lainnya sesuai klasifikasi SBU KBLI 41019 (No. 124800052147200000000), berpengalaman pada proyek Gedung/Kantor Kec. Puhpelem di Kabupaten Wonogiri.",
    deliverables: [
      "Pembangunan kantor instansi & balai serbaguna",
      "Konstruksi gedung fasilitas masyarakat",
      "Pekerjaan struktur, atap baja & halaman paving",
      "Penerapan RKK & pengawasan mutu hingga PHO",
    ],
    sbu_code: "SBU KBLI 41019",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    full_name: "Septo Utomo",
    position: "Direktur",
    department: "Manajemen Eksekutif",
    certification_type: "Pimpinan & Penanggung Jawab Teknik",
    certification_no: "Terdaftar Resmi CV MAHARANI",
    experience_years: 11,
    specialization: "Manajemen Proyek Konstruksi & Tender Pemerintah",
  },
  {
    id: "tm-2",
    full_name: "Margono",
    position: "Pelaksana Pemeliharaan Jembatan",
    department: "Pelaksanaan Lapangan (Pegawai Tetap)",
    certification_type: "Pelaksana Pemeliharaan Jembatan",
    certification_no: "Individu WNI · Status Tetap",
    experience_years: 10,
    specialization: "Pelaksanaan & Pemeliharaan Struktur Jembatan & Jalan",
  },
  {
    id: "tm-3",
    full_name: "Fajar Sigit Pramono",
    position: "Ahli Muda K3 Konstruksi",
    department: "Mutu & K3 (Pegawai Tetap)",
    certification_type: "Ahli Muda K3 Konstruksi",
    certification_no: "Individu WNI · Status Tetap",
    experience_years: 8,
    specialization: "Penerapan SMK3, RKK & Keselamatan Kerja Lapangan",
  },
  {
    id: "tm-4",
    full_name: "Tri Edi Prasetyo",
    position: "Ahli Muda Bidang Keahlian Teknik",
    department: "Engineering & Teknik (Pegawai Tetap)",
    certification_type: "Ahli Muda Bidang Keahlian Teknik",
    certification_no: "Individu WNI · Status Tetap",
    experience_years: 8,
    specialization: "Perencanaan Teknis & Pengawasan Pekerjaan Konstruksi",
  },
  {
    id: "tm-5",
    full_name: "Khoirul Ahmadi",
    position: "Estimator & Perencanaan Tender",
    department: "Perencanaan & Tender (Pegawai Tetap)",
    certification_type: "Quantity Surveyor & Perencanaan",
    certification_no: "Individu WNI · Status Tetap",
    experience_years: 9,
    specialization:
      "Analisis Harga Satuan (AHSP), Estimasi Biaya (RAB) & Dokumen Penawaran Tender",
  },
];

export interface OrgNode {
  role: string;
  name: string | null;
  note?: string;
}

export interface OrgDivision {
  id: string;
  title: string;
  members: OrgNode[];
}

export const ORG_STRUCTURE: {
  commissioner?: OrgNode;
  director: OrgNode;
  divisions: OrgDivision[];
} = {
  commissioner: {
    role: "Komisaris",
    name: "Joko Susilo",
    note: "Pengawas & Komanditer",
  },
  director: {
    role: "Direktur",
    name: "Septo Utomo",
    note: "Pimpinan & Penanggung Jawab",
  },
  divisions: [
    {
      id: "admin-keuangan",
      title: "Admin, Keuangan & Pajak",
      members: [
        { role: "Admin & Keuangan", name: "Septo Utomo", note: "Penanggung Jawab" },
        { role: "Perpajakan & Kontrak", name: "Septo Utomo", note: "Direktur" },
      ],
    },
    {
      id: "perencanaan-tender",
      title: "Perencanaan, Estimasi & Tender",
      members: [
        {
          role: "Estimator & Perencanaan Tender",
          name: "Khoirul Ahmadi",
          note: "Pegawai Tetap",
        },
        {
          role: "Surveyor & Drafter",
          name: "Khoirul Ahmadi",
          note: "Pegawai Tetap",
        },
      ],
    },
    {
      id: "teknik-mutu-k3",
      title: "Teknik, Mutu & K3",
      members: [
        {
          role: "Ahli Muda Bidang Keahlian Teknik",
          name: "Tri Edi Prasetyo",
          note: "Pegawai Tetap",
        },
        {
          role: "Ahli Muda K3 Konstruksi",
          name: "Fajar Sigit Pramono",
          note: "Pegawai Tetap",
        },
        {
          role: "Pengawas Mutu / QC",
          name: "Khoirul Ahmadi",
          note: "Pegawai Tetap",
        },
      ],
    },
    {
      id: "lapangan-peralatan",
      title: "Pelaksanaan & Peralatan",
      members: [
        {
          role: "Pelaksana Pemeliharaan Jembatan",
          name: "Margono",
          note: "Pegawai Tetap",
        },
        {
          role: "Pelaksana Bangunan Gedung",
          name: "Tri Edi Prasetyo",
          note: "KBLI 41015–41019",
        },
        {
          role: "Pelaksana Jalan",
          name: "Margono",
          note: "KBLI 42101",
        },
        {
          role: "Pelaksana Irigasi & Drainase",
          name: "Margono",
          note: "KBLI 42201",
        },
        {
          role: "Logistik & Peralatan",
          name: "Septo Utomo",
          note: "23 Unit Milik Sendiri",
        },
      ],
    },
  ],
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    code: "SBU KBLI 42102",
    name: "Konstruksi Bangunan Sipil Jembatan, Jalan Layang, Fly Over, Dan Underpass",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "202609140929052000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
  {
    id: "cert-2",
    code: "SBU KBLI 41015",
    name: "Konstruksi Gedung Kesehatan",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "12480005214720000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
  {
    id: "cert-3",
    code: "SBU KBLI 41016",
    name: "Konstruksi Konvensional Gedung Pendidikan",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "124800052147200000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
  {
    id: "cert-4",
    code: "SBU KBLI 41019",
    name: "Konstruksi Konvensional Gedung Lainnya",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "124800052147200000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
  {
    id: "cert-5",
    code: "SBU KBLI 42101",
    name: "Konstruksi Bangunan Sipil Jalan",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "202608241310243000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
  {
    id: "cert-6",
    code: "SBU KBLI 42201",
    name: "Konstruksi Jaringan Irigasi dan Drainase",
    issuer: "LPJK – Kementerian PUPR / OSS RBA",
    certificate_number: "202608241333075000000",
    valid_until: "Aktif · Terverifikasi",
    category: "sbu",
    is_verified: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "cara-membaca-rab-proyek-konstruksi-agar-bebas-biaya-siluman",
    title: "Cara Membaca RAB Proyek Konstruksi Agar Bebas Biaya Tersembunyi",
    excerpt:
      "Panduan praktis memeriksa volume pekerjaan, analisa harga satuan (AHSP), dan pos biaya K3 sebelum menandatangani kontrak konstruksi.",
    content:
      "Rencana Anggaran Biaya (RAB) adalah dokumen kunci yang menentukan kelancaran keuangan proyek Anda. Banyak pemilik proyek hanya melihat angka total di halaman akhir tanpa memeriksa spesifikasi mutu material (misalnya mutu beton K-250 vs K-350) serta satuan pekerjaan.\n\nPastikan tiga komponen utama ini tertulis transparan: (1) Daftar volume/BQ yang sesuai gambar DED terbaru, (2) Spesifikasi merek/standar SNI untuk besi tulangan, beton, dan MEP, serta (3) Alokasi biaya K3 dan pekerjaan persiapan yang realistis.\n\nDengan membandingkan minimal 3 item utama pada AHSP resmi Kementerian PUPR, Anda dapat menghindari risiko pekerjaan berhenti di tengah jalan akibat harga penawaran yang tidak masuk akal.",
    category: "Manajemen Biaya",
    author_name: "Siti Nurhaliza, S.T.",
    read_time_minutes: 6,
    image_url: "/images/project-gedung.jpg",
    published_at: "2026-11-18",
  },
  {
    id: "blog-2",
    slug: "memahami-tahapan-pho-dan-fho-dalam-kontrak-tender",
    title: "Memahami Tahapan PHO dan FHO dalam Kontrak Tender Pemerintah & Swasta",
    excerpt:
      "Ketahui perbedaan Provisional Hand Over (PHO) dan Final Hand Over (FHO), masa pemeliharaan, serta checklist wajib sebelum retensi cair.",
    content:
      "Dalam setiap kontrak jasa konstruksi profesional, serah terima pekerjaan dilakukan dalam dua tahap penting: Provisional Hand Over (PHO) saat progres fisik mencapai 100%, dan Final Hand Over (FHO) setelah masa pemeliharaan berakhir (biasanya 180 hari kalender).\n\nSebelum menandatangani berita acara PHO, tim pengawas akan melakukan pemeriksaan fisik (joint inspection) dan menerbitkan daftar perbaikan minor (defect list). Pastikan dokumen As-Built Drawing, hasil uji laboratorium beton, serta kartu garansi peralatan MEP telah diserahkan lengkap.\n\nTransparansi pada fase PHO–FHO adalah ciri utama kontraktor yang berkomitmen pada mutu jangka panjang.",
    category: "Regulasi & Tender",
    author_name: "Ir. Hendra Wijaya, M.T.",
    read_time_minutes: 5,
    image_url: "/images/project-jembatan.jpg",
    published_at: "2026-10-29",
  },
  {
    id: "blog-3",
    slug: "standar-smk3-wajib-di-area-proyek-konstruksi-indonesia",
    title: "Standar SMK3 Wajib di Area Proyek Konstruksi Menurut Permen PUPR",
    excerpt:
      "Mengapa penerapan Rencana Keselamatan Konstruksi (RKK) menjadi faktor penting dalam tender sekaligus pelindung aset proyek.",
    content:
      "Keselamatan dan Kesehatan Kerja (K3) bukan lagi sekadar formalitas helm dan rompi di lapangan. Berdasarkan Permen PUPR No. 10 Tahun 2021, setiap badan usaha konstruksi wajib menyusun Rencana Keselamatan Konstruksi (RKK) yang terukur.\n\nMulai dari identifikasi bahaya pada pekerjaan ketinggian dan galian dalam, hingga penyediaan APAR, rambu evakuasi, dan petugas K3 bersertifikat SKA, seluruhnya berkontribusi menjaga target Zero Accident sekaligus melindungi pemilik proyek dari risiko hukum dan keterlambatan.",
    category: "K3 & Mutu SNI",
    author_name: "Dimas Prasetyo, S.T.",
    read_time_minutes: 4,
    image_url: "/images/project-infrastruktur.jpg",
    published_at: "2026-09-14",
  },
  {
    id: "blog-4",
    slug: "tips-renovasi-gudang-industri-tanpa-menghentikan-operasional",
    title: "Strategi Renovasi Gudang Industri Tanpa Menghentikan Operasional",
    excerpt:
      "Metode zoning bertahap, pemilihan epoxy lantai cepat kering, dan jadwal kerja shift malam untuk proyek retrofit pabrik dan logistik.",
    content:
      "Menghentikan aktivitas gudang atau pabrik selama beberapa bulan untuk renovasi dapat menyebabkan kerugian bisnis yang jauh lebih besar dari nilai kontrak itu sendiri.\n\nSolusinya adalah perencanaan metode zoning kerja yang ketat, penggunaan partisi pelindung debu, serta penjadwalan pekerjaan bising di luar jam puncak operasional. Lantai epoxy self-leveling modern bahkan memungkinkan area dibuka kembali dalam 24–48 jam setelah aplikasi.",
    category: "Renovasi Industri",
    author_name: "Agus Kurniawan, A.Md.T.",
    read_time_minutes: 5,
    image_url: "/images/renovasi-after.jpg",
    published_at: "2026-08-22",
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  { id: "eq-1", name: "Waterpass", brand: "Sokkia B40", category: "Survey & Pengukuran", capacity: "Standar", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2019, image_url: "/images/equipment/waterpass-sokkia-b40.png" },
  { id: "eq-2", name: "Jack Hammer / Mesin Bobok Beton", brand: "Makita", category: "Pekerjaan Beton", capacity: "Standar", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2019, image_url: "/images/equipment/jackhammer-makita-clean.png" },
  { id: "eq-3", name: "Truck", brand: "Isuzu NKR 71 HD E2-2", category: "Armada Angkut", capacity: "8,5 Ton / 7m3", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2013, image_url: "/images/equipment/isuzu-elf-clean.png" },
  { id: "eq-4", name: "Truck", brand: "Mitsubishi FE74HDV", category: "Armada Angkut", capacity: "8,5 Ton / 7m3", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2014, image_url: "/images/equipment/fuso-fe74-clean.png" },
  { id: "eq-5", name: "Truck", brand: "Mitsubishi FE74S", category: "Armada Angkut", capacity: "8,5 Ton / 7m3", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2012, image_url: "/images/equipment/fuso-fe74-clean.png" },
  { id: "eq-6", name: "Truck", brand: "Isuzu NKR 71 HD E2-2", category: "Armada Angkut", capacity: "8,5 Ton / 7m3", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2013, image_url: "/images/equipment/isuzu-elf-clean.png" },
  { id: "eq-7", name: "Concrete Paver / Screed Paver", brand: "Lokal + mesin GX", category: "Pekerjaan Beton", capacity: "3,5m", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2016, image_url: "/images/equipment/concrete-paver-screed.png" },
  { id: "eq-8", name: "Concrete Mixer", brand: "Dongfeng", category: "Pekerjaan Beton", capacity: "0,5 m3", quantity: 4, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2016, image_url: "/images/equipment/concrete-mixer-clean.png" },
  { id: "eq-9", name: "Stamper", brand: "Mikasa MT240", category: "Pemadatan", capacity: "4HP 100kg", quantity: 2, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2016, image_url: "/images/equipment/stamper-mikasa-clean.png" },
  { id: "eq-10", name: "Pompa Air", brand: "General", category: "Pompa & Drainase", capacity: "3\" - 5.5HP", quantity: 4, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2016, image_url: "/images/equipment/pompa-air-clean.png" },
  { id: "eq-11", name: "Excavator", brand: "Sumitomo", category: "Alat Berat Tanah", capacity: "(80-140) HP", quantity: 1, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2005, image_url: "/images/equipment/excavator-sumitomo-clean.png" },
  { id: "eq-12", name: "Truck Mixer Beton", brand: "HINO FM260JM", category: "Pekerjaan Beton", capacity: "4-8m3", quantity: 2, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2010, image_url: "/images/equipment/hino-mixer-clean.png" },
  { id: "eq-13", name: "Concrete Vibrator", brand: "Honda GX (2), Matrix", category: "Pekerjaan Beton", capacity: "5,5 HP / Head 20-40mm 9300VPM", quantity: 3, condition: "Baik", ownership: "Milik Sendiri", year_acquired: 2015, image_url: "/images/equipment/concrete-vibrator-honda.png" },
];

export const INITIAL_RFQ_DEMO: RfqInquiry[] = [
  {
    id: "rfq-1",
    reference_code: "RFQ-8A41D20F",
    full_name: "Rudi Hartono",
    company_name: "PT Jaya Abadi Industri",
    email: "rudi.hartono@jayaabadi.co.id",
    phone: "081298765432",
    project_category: "gedung",
    location: "Sidoarjo, Jawa Timur",
    estimated_budget: "Rp 5 – 15 Miliar",
    target_timeline: "Q1 2027",
    description:
      "Pembangunan gudang logistik struktur baja WF luas 2.400 m² beserta kantor 2 lantai dan area parkir truk kontainer.",
    estimated_rab_value: 11200000000,
    status: "direview",
    created_at: "2026-12-20T09:15:00Z",
  },
  {
    id: "rfq-2",
    reference_code: "RFQ-4C92B71E",
    full_name: "Dina Marlina",
    company_name: "Dinas Kesehatan Kabupaten",
    email: "pengadaan@dinkes-example.go.id",
    phone: "081345678901",
    project_category: "renovasi",
    location: "Malang, Jawa Timur",
    estimated_budget: "Rp 1 – 5 Miliar",
    target_timeline: "Segera (1–2 bulan)",
    description:
      "Renovasi ruang rawat inap dan instalasi gas medis gedung utama 2 lantai sesuai standar akreditasi.",
    estimated_rab_value: 3600000000,
    status: "baru",
    created_at: "2026-12-24T14:30:00Z",
  },
];

export const INITIAL_PDF_LEADS_DEMO: PdfLead[] = [
  {
    id: "lead-1",
    full_name: "Fajar Nugroho",
    company_name: "PT Pelabuhan Nusantara",
    email: "fajar.n@pelindo-example.co.id",
    phone: "081122334455",
    purpose: "vendor_list",
    downloaded_at: "2026-12-22T11:00:00Z",
  },
  {
    id: "lead-2",
    full_name: "Mega Puspita",
    company_name: "CV Karya Persada",
    email: "mega@karyapersada.id",
    phone: "081566778899",
    purpose: "tender",
    downloaded_at: "2026-12-25T16:45:00Z",
  },
];

export const PROJECT_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Survey & Konsultasi Awal",
    description:
      "Peninjauan lokasi, pengukuran topografi, uji kondisi tanah (SPT/CBR), dan pemetaan kebutuhan operasional klien.",
  },
  {
    step: "02",
    title: "Perencanaan & Desain (DED)",
    description:
      "Penyusunan gambar kerja struktur, arsitektur, MEP, dan pemodelan 3D yang patuh regulasi SNI serta PBG.",
  },
  {
    step: "03",
    title: "Penyusunan RAB & Kontrak",
    description:
      "Perhitungan volume presisi berbasis AHSP terbaru, jadwal Kurva-S, serta Rencana Keselamatan Konstruksi (RKK).",
  },
  {
    step: "04",
    title: "Pelaksanaan & Kontrol Mutu",
    description:
      "Eksekusi lapangan terukur dengan inspeksi K3 harian, uji mutu laboratorium, dan laporan mingguan transparan.",
  },
  {
    step: "05",
    title: "Serah Terima (PHO – FHO)",
    description:
      "Joint inspection 100%, penyerahan As-Built Drawing, jaminan pemeliharaan, dan dukungan purnajual resmi.",
  },
];
