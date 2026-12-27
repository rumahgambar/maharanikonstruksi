-- =============================================================================
-- CV MAHARANI — SEED DATA AWAL SUPABASE
-- Jalankan SETELAH supabase/schema.sql berhasil dieksekusi di SQL Editor.
-- Aman dijalankan ulang (menggunakan ON CONFLICT DO NOTHING pada kolom unik).
-- =============================================================================

-- 1. PROJECTS (5 Kontrak Resmi Kabupaten Wonogiri)
insert into public.projects (
  slug, title, category, client_name, location, year, contract_value,
  scale_label, status, summary, specs, image_url, duration_months, is_featured
)
values
  (
    'peningkatan-jalan-lingkar-kecamatan-puhpelem',
    'Peningkatan Jalan Lingkar Kecamatan Puhpelem',
    'jalan_jembatan',
    'Pemerintah Kabupaten Wonogiri',
    'Kec. Puhpelem, Kab. Wonogiri',
    2016,
    515909000,
    'Jalan Lingkar · TA 2016',
    'selesai',
    'Pekerjaan peningkatan ruas jalan lingkar Kecamatan Puhpelem untuk memperlancar aksesibilitas dan konektivitas transportasi masyarakat.',
    '[{"label":"No. Kontrak","value":"620/3671.1/X/2016"},{"label":"Tanggal Kontrak","value":"25 Oktober 2016"},{"label":"Nilai Kontrak","value":"Rp 515.909.000"},{"label":"Status","value":"Selesai (PHO)"}]'::jsonb,
    '/images/proyek-jalan-puhpelem.jpg',
    3,
    true
  ),
  (
    'rehabilitasi-jaringan-di-warung-tanggulangin-jatisrono',
    'Rehabilitasi Jaringan DI. Warung Ds. Tanggulangin Kec. Jatisrono',
    'infrastruktur',
    'Dinas Pekerjaan Umum Kab. Wonogiri',
    'Ds. Tanggulangin, Kec. Jatisrono, Wonogiri',
    2021,
    799765900,
    'Jaringan Irigasi · DAK 2021',
    'selesai',
    'Rehabilitasi jaringan daerah irigasi (DI) Warung di Desa Tanggulangin Kecamatan Jatisrono sumber dana DAK untuk optimalisasi aliran air pertanian.',
    '[{"label":"No. Kontrak","value":"027/SP/DAK.Warung/VII/2021"},{"label":"Tanggal Kontrak","value":"8 Juli 2021"},{"label":"Nilai Kontrak","value":"Rp 799.765.900"},{"label":"Status","value":"Selesai (PHO)"}]'::jsonb,
    '/images/proyek-irigasi-warung.jpg',
    4,
    true
  ),
  (
    'pemeliharaan-jaringan-irigasi-di-kebonagung-wonogiri-2023',
    'Pemeliharaan Belanja Jaringan Irigasi DI Kebonagung, Sub Kegiatan Operasi dan Pemeliharaan Jaringan Irigasi Permukaan, Dinas Pekerjaan Umum Kabupaten Wonogiri Tahun Anggaran 2023',
    'infrastruktur',
    'Dinas Pekerjaan Umum Kab. Wonogiri',
    'DI Kebonagung, Kab. Wonogiri',
    2023,
    377972800,
    'Irigasi Permukaan · TA 2023',
    'selesai',
    'Pemeliharaan berkala jaringan irigasi permukaan DI Kebonagung sebagai bagian dari sub kegiatan operasi dan pemeliharaan Dinas Pekerjaan Umum Kabupaten Wonogiri.',
    '[{"label":"No. Kontrak","value":"610/SP/Berkala.Kebonagung/VI/2023"},{"label":"Tanggal Kontrak","value":"8 Juni 2023"},{"label":"Nilai Kontrak","value":"Rp 377.972.800"},{"label":"Tahun Anggaran","value":"2023"}]'::jsonb,
    '/images/proyek-irigasi-kebonagung.jpg',
    4,
    true
  ),
  (
    'pembangunan-gedung-kantor-kec-puhpelem',
    'Pembangunan Gedung/Kantor Kec. Puhpelem',
    'gedung',
    'Pemerintah Kabupaten Wonogiri',
    'Kec. Puhpelem, Kab. Wonogiri',
    2016,
    294584000,
    'Gedung Kantor · TA 2016',
    'selesai',
    'Pembangunan gedung dan kantor Kecamatan Puhpelem guna mendukung peningkatan mutu pelayanan publik di Kabupaten Wonogiri.',
    '[{"label":"No. Kontrak","value":"19/SPMK/X/2016"},{"label":"Tanggal Kontrak","value":"27 Oktober 2016"},{"label":"Nilai Kontrak","value":"Rp 294.584.000"},{"label":"Status","value":"Selesai (PHO)"}]'::jsonb,
    '/images/proyek-kantor-puhpelem.jpg',
    3,
    true
  ),
  (
    'pembangunan-trotoir-jalan-depan-kecamatan-puhpelem',
    'Pembangunan Trotoir Jalan Depan Kecamatan Puhpelem',
    'jalan_jembatan',
    'Pemerintah Kabupaten Wonogiri',
    'Kec. Puhpelem, Kab. Wonogiri',
    2016,
    277649000,
    'Trotoir & Drainase · TA 2016',
    'selesai',
    'Pembangunan fasilitas trotoir pejalan kaki beserta penataan tepi jalan di depan kantor Kecamatan Puhpelem, Kabupaten Wonogiri.',
    '[{"label":"No. Kontrak","value":"622.5/2562/TROTOIR.2/2016"},{"label":"Tanggal Kontrak","value":"24 Agustus 2016"},{"label":"Nilai Kontrak","value":"Rp 277.649.000"},{"label":"Status","value":"Selesai (PHO)"}]'::jsonb,
    '/images/proyek-trotoir-puhpelem.jpg',
    3,
    false
  )
on conflict (slug) do nothing;

-- 2. SERVICES (6 Layanan sesuai SBU KBLI)
insert into public.services (
  slug, title, category_code, short_description, full_description,
  deliverables, sbu_code, sort_order, is_active
)
values
  (
    'konstruksi-bangunan-sipil-jalan',
    'Konstruksi Bangunan Sipil Jalan',
    'KBLI 42101',
    'Pembangunan, peningkatan, dan pemeliharaan jalan lingkungan, jalan lingkar, trotoir, serta perkerasan aspal dan beton.',
    'Layanan konstruksi jalan sesuai klasifikasi SBU KBLI 42101 (No. 202608241310243000000), mencakup peningkatan jalan lingkar, pekerjaan perkerasan, bahu jalan, dan trotoir.',
    '["Peningkatan & pelapisan ulang jalan aspal/beton","Pembangunan trotoir paving block & kanstin","Pekerjaan cut & fill serta pemadatan badan jalan","Pengendalian mutu & serah terima PHO–FHO"]'::jsonb,
    'SBU KBLI 42101',
    1,
    true
  ),
  (
    'konstruksi-jembatan-fly-over-underpass',
    'Konstruksi Jembatan, Jalan Layang, Fly Over & Underpass',
    'KBLI 42102',
    'Pembangunan dan pemeliharaan struktur jembatan, jalan layang, fly over, serta underpass sesuai standar SNI.',
    'Layanan konstruksi jembatan sesuai klasifikasi SBU KBLI 42102 (No. 202609140929052000000), didukung tenaga pelaksana pemeliharaan jembatan tetap CV MAHARANI.',
    '["Pembangunan & pemeliharaan struktur jembatan","Pekerjaan abutment, pilar & oprit jembatan","Pengawasan mutu beton, baja & perkerasan dek","Penerapan RKK sesuai Permen PUPR No. 10/2021"]'::jsonb,
    'SBU KBLI 42102',
    2,
    true
  ),
  (
    'konstruksi-jaringan-irigasi-dan-drainase',
    'Konstruksi Jaringan Irigasi dan Drainase',
    'KBLI 42201',
    'Pembangunan, rehabilitasi, dan pemeliharaan jaringan irigasi permukaan, saluran drainase, serta pintu air.',
    'Layanan infrastruktur keairan sesuai klasifikasi SBU KBLI 42201 (No. 202608241333075000000), berpengalaman pada proyek irigasi DAK dan pemeliharaan berkala Dinas PU Kab. Wonogiri.',
    '["Rehabilitasi & pemeliharaan jaringan irigasi (DI)","Konstruksi saluran pasangan batu & beton bertulang","Pemasangan pintu air, box culvert & U-ditch","Pengukuran elevasi & kontrol mutu lapangan"]'::jsonb,
    'SBU KBLI 42201',
    3,
    true
  ),
  (
    'konstruksi-gedung-kesehatan',
    'Konstruksi Gedung Kesehatan',
    'KBLI 41015',
    'Pembangunan, rehabilitasi, dan pengembangan gedung fasilitas kesehatan, klinik, puskesmas, serta rumah sakit.',
    'Layanan konstruksi bangunan kesehatan sesuai klasifikasi SBU KBLI 41015 (No. 12480005214720000000) dengan memperhatikan standar teknis bangunan publik dan keselamatan kerja.',
    '["Pekerjaan struktur beton, arsitektur & finishing","Penyesuaian tata ruang fasilitas pelayanan kesehatan","Koordinasi instalasi MEP & sanitasi gedung","Dokumentasi teknis & serah terima PHO–FHO"]'::jsonb,
    'SBU KBLI 41015',
    4,
    true
  ),
  (
    'konstruksi-konvensional-gedung-pendidikan',
    'Konstruksi Konvensional Gedung Pendidikan',
    'KBLI 41016',
    'Pembangunan dan rehabilitasi gedung sekolah, ruang kelas, laboratorium, dan sarana pendidikan.',
    'Layanan konstruksi gedung pendidikan sesuai klasifikasi SBU KBLI 41016 (No. 124800052147200000000) dengan metode pelaksanaan rapi dan sesuai spesifikasi teknis.',
    '["Pembangunan ruang kelas baru (RKB) & gedung sekolah","Rehabilitasi atap, lantai, dinding & plafon","Penataan halaman, drainase & fasilitas sanitasi","Kontrol mutu material & pelaporan progres berkala"]'::jsonb,
    'SBU KBLI 41016',
    5,
    true
  ),
  (
    'konstruksi-konvensional-gedung-lainnya',
    'Konstruksi Konvensional Gedung Lainnya',
    'KBLI 41019',
    'Pembangunan gedung kantor pemerintahan, balai serbaguna, dan fasilitas publik lainnya.',
    'Layanan konstruksi gedung lainnya sesuai klasifikasi SBU KBLI 41019 (No. 124800052147200000000), berpengalaman pada proyek Gedung/Kantor Kec. Puhpelem di Kabupaten Wonogiri.',
    '["Pembangunan kantor instansi & balai serbaguna","Konstruksi gedung fasilitas masyarakat","Pekerjaan struktur, atap baja & halaman paving","Penerapan RKK & pengawasan mutu hingga PHO"]'::jsonb,
    'SBU KBLI 41019',
    6,
    true
  )
on conflict (slug) do nothing;

-- 3. TEAM MEMBERS (5 Personel Tetap CV MAHARANI)
insert into public.team_members (
  full_name, position, department, certification_type, certification_no,
  experience_years, specialization, sort_order
)
select v.full_name, v.position, v.department, v.certification_type, v.certification_no,
       v.experience_years, v.specialization, v.sort_order
from (
  values
    ('Septo Utomo', 'Direktur', 'Manajemen Eksekutif', 'Pimpinan & Penanggung Jawab Teknik', 'Terdaftar Resmi CV MAHARANI', 11, 'Manajemen Proyek Konstruksi & Tender Pemerintah', 1),
    ('Margono', 'Pelaksana Pemeliharaan Jembatan', 'Pelaksanaan Lapangan (Pegawai Tetap)', 'Pelaksana Pemeliharaan Jembatan', 'Individu WNI · Status Tetap', 10, 'Pelaksanaan & Pemeliharaan Struktur Jembatan & Jalan', 2),
    ('Fajar Sigit Pramono', 'Ahli Muda K3 Konstruksi', 'Mutu & K3 (Pegawai Tetap)', 'Ahli Muda K3 Konstruksi', 'Individu WNI · Status Tetap', 8, 'Penerapan SMK3, RKK & Keselamatan Kerja Lapangan', 3),
    ('Tri Edi Prasetyo', 'Ahli Muda Bidang Keahlian Teknik', 'Engineering & Teknik (Pegawai Tetap)', 'Ahli Muda Bidang Keahlian Teknik', 'Individu WNI · Status Tetap', 8, 'Perencanaan Teknis & Pengawasan Pekerjaan Konstruksi', 4),
    ('Khoirul Ahmadi', 'Estimator & Perencanaan Tender', 'Perencanaan & Tender (Pegawai Tetap)', 'Quantity Surveyor & Perencanaan', 'Individu WNI · Status Tetap', 9, 'Analisis Harga Satuan (AHSP), Estimasi Biaya (RAB) & Dokumen Penawaran Tender', 5)
) as v(full_name, position, department, certification_type, certification_no, experience_years, specialization, sort_order)
where not exists (
  select 1 from public.team_members t where t.full_name = v.full_name
);

-- 4. CERTIFICATIONS (6 SBU KBLI Aktif)
insert into public.certifications (
  code, name, issuer, certificate_number, valid_until, category, is_verified
)
select v.code, v.name, v.issuer, v.certificate_number, null::date, v.category, true
from (
  values
    ('SBU KBLI 42102', 'Konstruksi Bangunan Sipil Jembatan, Jalan Layang, Fly Over, Dan Underpass', 'LPJK – Kementerian PUPR / OSS RBA', '202609140929052000000', 'sbu'),
    ('SBU KBLI 41015', 'Konstruksi Gedung Kesehatan', 'LPJK – Kementerian PUPR / OSS RBA', '12480005214720000000', 'sbu'),
    ('SBU KBLI 41016', 'Konstruksi Konvensional Gedung Pendidikan', 'LPJK – Kementerian PUPR / OSS RBA', '124800052147200000000', 'sbu'),
    ('SBU KBLI 41019', 'Konstruksi Konvensional Gedung Lainnya', 'LPJK – Kementerian PUPR / OSS RBA', '124800052147200000000', 'sbu'),
    ('SBU KBLI 42101', 'Konstruksi Bangunan Sipil Jalan', 'LPJK – Kementerian PUPR / OSS RBA', '202608241310243000000', 'sbu'),
    ('SBU KBLI 42201', 'Konstruksi Jaringan Irigasi dan Drainase', 'LPJK – Kementerian PUPR / OSS RBA', '202608241333075000000', 'sbu')
) as v(code, name, issuer, certificate_number, category)
where not exists (
  select 1 from public.certifications c where c.code = v.code
);

-- 5. BLOG POSTS (4 Artikel Edukasi Konstruksi)
insert into public.blog_posts (
  slug, title, excerpt, content, category, author_name,
  read_time_minutes, image_url, is_published, published_at
)
values
  (
    'cara-membaca-rab-proyek-konstruksi-agar-bebas-biaya-siluman',
    'Cara Membaca RAB Proyek Konstruksi Agar Bebas Biaya Tersembunyi',
    'Panduan praktis memeriksa volume pekerjaan, analisa harga satuan (AHSP), dan pos biaya K3 sebelum menandatangani kontrak konstruksi.',
    E'Rencana Anggaran Biaya (RAB) adalah dokumen kunci yang menentukan kelancaran keuangan proyek Anda. Banyak pemilik proyek hanya melihat angka total di halaman akhir tanpa memeriksa spesifikasi mutu material (misalnya mutu beton K-250 vs K-350) serta satuan pekerjaan.\n\nPastikan tiga komponen utama ini tertulis transparan: (1) Daftar volume/BQ yang sesuai gambar DED terbaru, (2) Spesifikasi merek/standar SNI untuk besi tulangan, beton, dan MEP, serta (3) Alokasi biaya K3 dan pekerjaan persiapan yang realistis.\n\nDengan membandingkan minimal 3 item utama pada AHSP resmi Kementerian PUPR, Anda dapat menghindari risiko pekerjaan berhenti di tengah jalan akibat harga penawaran yang tidak masuk akal.',
    'Manajemen Biaya',
    'Siti Nurhaliza, S.T.',
    6,
    '/images/project-gedung.jpg',
    true,
    '2026-11-18T00:00:00Z'
  ),
  (
    'memahami-tahapan-pho-dan-fho-dalam-kontrak-tender',
    'Memahami Tahapan PHO dan FHO dalam Kontrak Tender Pemerintah & Swasta',
    'Ketahui perbedaan Provisional Hand Over (PHO) dan Final Hand Over (FHO), masa pemeliharaan, serta checklist wajib sebelum retensi cair.',
    E'Dalam setiap kontrak jasa konstruksi profesional, serah terima pekerjaan dilakukan dalam dua tahap penting: Provisional Hand Over (PHO) saat progres fisik mencapai 100%, dan Final Hand Over (FHO) setelah masa pemeliharaan berakhir (biasanya 180 hari kalender).\n\nSebelum menandatangani berita acara PHO, tim pengawas akan melakukan pemeriksaan fisik (joint inspection) dan menerbitkan daftar perbaikan minor (defect list). Pastikan dokumen As-Built Drawing, hasil uji laboratorium beton, serta kartu garansi peralatan MEP telah diserahkan lengkap.\n\nTransparansi pada fase PHO–FHO adalah ciri utama kontraktor yang berkomitmen pada mutu jangka panjang.',
    'Regulasi & Tender',
    'Ir. Hendra Wijaya, M.T.',
    5,
    '/images/project-jembatan.jpg',
    true,
    '2026-10-29T00:00:00Z'
  ),
  (
    'standar-smk3-wajib-di-area-proyek-konstruksi-indonesia',
    'Standar SMK3 Wajib di Area Proyek Konstruksi Menurut Permen PUPR',
    'Mengapa penerapan Rencana Keselamatan Konstruksi (RKK) menjadi faktor penting dalam tender sekaligus pelindung aset proyek.',
    E'Keselamatan dan Kesehatan Kerja (K3) bukan lagi sekadar formalitas helm dan rompi di lapangan. Berdasarkan Permen PUPR No. 10 Tahun 2021, setiap badan usaha konstruksi wajib menyusun Rencana Keselamatan Konstruksi (RKK) yang terukur.\n\nMulai dari identifikasi bahaya pada pekerjaan ketinggian dan galian dalam, hingga penyediaan APAR, rambu evakuasi, dan petugas K3 bersertifikat SKA, seluruhnya berkontribusi menjaga target Zero Accident sekaligus melindungi pemilik proyek dari risiko hukum dan keterlambatan.',
    'K3 & Mutu SNI',
    'Dimas Prasetyo, S.T.',
    4,
    '/images/project-infrastruktur.jpg',
    true,
    '2026-09-14T00:00:00Z'
  ),
  (
    'tips-renovasi-gudang-industri-tanpa-menghentikan-operasional',
    'Strategi Renovasi Gudang Industri Tanpa Menghentikan Operasional',
    'Metode zoning bertahap, pemilihan epoxy lantai cepat kering, dan jadwal kerja shift malam untuk proyek retrofit pabrik dan logistik.',
    E'Menghentikan aktivitas gudang atau pabrik selama beberapa bulan untuk renovasi dapat menyebabkan kerugian bisnis yang jauh lebih besar dari nilai kontrak itu sendiri.\n\nSolusinya adalah perencanaan metode zoning kerja yang ketat, penggunaan partisi pelindung debu, serta penjadwalan pekerjaan bising di luar jam puncak operasional. Lantai epoxy self-leveling modern bahkan memungkinkan area dibuka kembali dalam 24–48 jam setelah aplikasi.',
    'Renovasi Industri',
    'Agus Kurniawan, A.Md.T.',
    5,
    '/images/renovasi-after.jpg',
    true,
    '2026-08-22T00:00:00Z'
  )
on conflict (slug) do nothing;

-- 6. EQUIPMENT (13 Jenis / 23 Unit Milik Sendiri)
insert into public.equipment (
  name, category, capacity, quantity, condition, ownership, year_acquired
)
select v.name, v.category, v.capacity, v.quantity, v.condition, v.ownership, v.year_acquired
from (
  values
    ('Waterpass — Sokkia B40', 'Survey & Pengukuran', 'Standar', 1, 'Baik', 'Milik Sendiri', 2019),
    ('Jack Hammer / Mesin Bobok Beton — Makita', 'Pekerjaan Beton', 'Standar', 1, 'Baik', 'Milik Sendiri', 2019),
    ('Truck — Isuzu NKR 71 HD E2-2 (Unit 1)', 'Armada Angkut', '8,5 Ton / 7m3', 1, 'Baik', 'Milik Sendiri', 2013),
    ('Truck — Mitsubishi FE74HDV', 'Armada Angkut', '8,5 Ton / 7m3', 1, 'Baik', 'Milik Sendiri', 2014),
    ('Truck — Mitsubishi FE74S', 'Armada Angkut', '8,5 Ton / 7m3', 1, 'Baik', 'Milik Sendiri', 2012),
    ('Truck — Isuzu NKR 71 HD E2-2 (Unit 2)', 'Armada Angkut', '8,5 Ton / 7m3', 1, 'Baik', 'Milik Sendiri', 2013),
    ('Concrete Paver / Screed Paver — Lokal + mesin GX', 'Pekerjaan Beton', '3,5m', 1, 'Baik', 'Milik Sendiri', 2016),
    ('Concrete Mixer — Dongfeng', 'Pekerjaan Beton', '0,5 m3', 4, 'Baik', 'Milik Sendiri', 2016),
    ('Stamper — Mikasa MT240', 'Pemadatan', '4HP 100kg', 2, 'Baik', 'Milik Sendiri', 2016),
    ('Pompa Air — General', 'Pompa & Drainase', '3" - 5.5HP', 4, 'Baik', 'Milik Sendiri', 2016),
    ('Excavator — Sumitomo', 'Alat Berat Tanah', '(80-140) HP', 1, 'Baik', 'Milik Sendiri', 2005),
    ('Truck Mixer Beton — HINO FM260JM', 'Pekerjaan Beton', '4-8m3', 2, 'Baik', 'Milik Sendiri', 2010),
    ('Concrete Vibrator — Honda GX (2), Matrix', 'Pekerjaan Beton', '5,5 HP / Head 20-40mm 9300VPM', 3, 'Baik', 'Milik Sendiri', 2015)
) as v(name, category, capacity, quantity, condition, ownership, year_acquired)
where not exists (
  select 1 from public.equipment e where e.name = v.name and e.year_acquired = v.year_acquired
);
