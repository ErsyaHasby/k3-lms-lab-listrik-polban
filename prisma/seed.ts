import { PrismaClient, Role, MaterialType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("polban123", 10);

  // 1. Users (Student, Lecturer, Admin)
  const student = await prisma.user.upsert({
    where: { email: "mahasiswa@polban.ac.id" },
    update: {},
    create: {
      name: "Andi Pratama",
      email: "mahasiswa@polban.ac.id",
      nimNip: "221311001",
      passwordHash,
      role: Role.STUDENT,
      kelas: "2A-TLI",
      angkatan: "2024",
      programStudi: "D3 Teknik Listrik",
    },
  });

  const lecturer = await prisma.user.upsert({
    where: { email: "dosen@polban.ac.id" },
    update: {},
    create: {
      name: "Ir. Budi Santoso, M.T.",
      email: "dosen@polban.ac.id",
      nimNip: "197805122005011002",
      passwordHash,
      role: Role.LECTURER,
      programStudi: "Jurusan Teknik Elektro",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@polban.ac.id" },
    update: {},
    create: {
      name: "Admin K3 Lab Listrik",
      email: "admin@polban.ac.id",
      nimNip: "ADMIN-K3-01",
      passwordHash,
      role: Role.ADMIN,
      programStudi: "Jurusan Teknik Elektro",
    },
  });

  // 2. Labs
  const labInstalasi = await prisma.lab.upsert({
    where: { code: "LAB-INSTALASI" },
    update: {
      name: "Laboratorium Instalasi Listrik",
      imageUrl: "/images/labs/instalasi.jpeg",
    },
    create: {
      code: "LAB-INSTALASI",
      name: "Laboratorium Instalasi Listrik",
      location: "Gedung Teknik Elektro Lt. 1 - Ruang E102",
      description:
        "Laboratorium praktikum instalasi listrik penerangan, tenaga, industri, panel hubung bagi, serta proteksi tegangan rendah.",
      capacity: 24,
      imageUrl: "/images/labs/instalasi.jpeg",
    },
  });

  const labDistribusi = await prisma.lab.upsert({
    where: { code: "LAB-DISTRIBUSI" },
    update: {
      name: "Laboratorium Sistem Distribusi Tenaga Listrik",
      imageUrl: "/images/labs/distribusi.jpeg",
    },
    create: {
      code: "LAB-DISTRIBUSI",
      name: "Laboratorium Sistem Distribusi Tenaga Listrik",
      location: "Gedung Teknik Elektro Lt. 1 - Ruang E104",
      description:
        "Laboratorium pengujian dan pengukuran sistem tenaga listrik serta instalasi jaringan distribusi tegangan menengah.",
      capacity: 20,
      imageUrl: "/images/labs/distribusi.jpeg",
    },
  });

  const labMesin = await prisma.lab.upsert({
    where: { code: "LAB-MESIN" },
    update: { imageUrl: "/images/labs/distribusi.jpeg" },
    create: {
      code: "LAB-MESIN",
      name: "Lab Mesin Listrik & Pengendalian Daya",
      location: "Gedung Teknik Elektro Lt. 1 - Ruang E105",
      description:
        "Laboratorium pengujian motor induksi 3 fasa, transformator daya, generator sinkron, dan rangkaian kendali kontaktor.",
      capacity: 20,
      imageUrl: "/images/labs/distribusi.jpeg",
    },
  });

  // 3. Courses
  const course1 = await prisma.course.upsert({
    where: { code: "EL-2104" },
    update: {},
    create: {
      labId: labMesin.id,
      code: "EL-2104",
      title: "Pengendalian Daya Mesin Listrik",
      semester: "Ganjil 2026/2027",
      description:
        "Mata kuliah praktikum pengendalian motor listrik 3 fasa menggunakan kontaktor magnetik, TOR, dan proteksi beban lebih.",
    },
  });

  const course2 = await prisma.course.upsert({
    where: { code: "EL-2108" },
    update: {},
    create: {
      labId: labInstalasi.id,
      code: "EL-2108",
      title: "Instalasi & Proteksi Panel 3 Fasa",
      semester: "Ganjil 2026/2027",
      description:
        "Perakitan panel distribusi tegangan rendah, pengujian ELCB/RCCB, dan verifikasi tahanan isolasi.",
    },
  });

  const courseInstalasi = await prisma.course.upsert({
    where: { code: "EL-2201" },
    update: {},
    create: {
      labId: labInstalasi.id,
      code: "EL-2201",
      title: "Instalasi Listrik & Proteksi Tegangan Rendah",
      semester: "Ganjil 2026/2027",
      description:
        "Praktikum instalasi listrik tenaga, penerangan, industri, dan sistem proteksi tegangan rendah sesuai PUIL.",
    },
  });

  const courseDistribusi = await prisma.course.upsert({
    where: { code: "EL-2202" },
    update: {},
    create: {
      labId: labDistribusi.id,
      code: "EL-2202",
      title: "Sistem Distribusi & Tegangan Menengah",
      semester: "Ganjil 2026/2027",
      description:
        "Praktikum pengukuran parameter sistem tenaga dan instalasi peralatan distribusi tegangan menengah.",
    },
  });

  // 4. Practicums
  const prac1 = await prisma.practicum.upsert({
    where: { code: "PRAC-DOL-01" },
    update: {},
    create: {
      courseId: course1.id,
      code: "PRAC-DOL-01",
      title: "Rangkaian Start-Stop & Forward-Reverse Motor 3 Fasa",
      description:
        "Praktikum perakitan dan pengujian rangkaian kendali Direct On Line (DOL) dan pembalik arah putaran motor induksi 3 fasa dengan interlock mekanik & elektrik.",
      sopSummary:
        "Pastikan MCB utama dalam posisi OFF sebelum merangkai kabel kontrol maupun daya. Gunakan sepatu safety berisolasi dan pastikan grounding panel terpasang.",
      hazards: [
        {
          hazard: "Sengatan listrik tegangan 380V AC 3 fasa",
          risk: "Tinggi",
          control: "LOTO pada MCB utama, uji zero-voltage dengan multimeter, gunakan sarung tangan isolasi.",
        },
        {
          hazard: "Bagian berputar pada poros motor induksi",
          risk: "Sedang",
          control: "Pasang pelindung kopling, hindari pakaian longgar atau aksesori logam.",
        },
        {
          hazard: "Hubung singkat akibat salah pengawatan fasa-ke-fasa",
          risk: "Tinggi",
          control: "Periksa kontinuitas dengan ohmmeter dan minta verifikasi dosen sebelum energi dinyalakan.",
        },
      ],
      components: [
        "MCB 3 Fasa 16A & MCB 1 Fasa 6A",
        "Kontaktor Magnetik 220V AC (2 unit)",
        "Thermal Overload Relay (TOR)",
        "Push Button NO (Start) & NC (Stop / Emergency)",
        "Motor Induksi 3 Fasa 1.5 kW",
        "Multimeter Digital & Tang Ampere",
      ],
      instructions: [
        "Gunakan APD lengkap (jas lab, sepatu isolasi, kacamata safety) sebelum memasuki area meja kerja.",
        "Periksa kondisi fisik kabel jumper dan pastikan tidak ada isolator yang terkelupas.",
        "Rangkai sirkit kontrol terlebih dahulu, lalu lakukan pengecekan kontinuitas dalam kondisi tanpa tegangan.",
        "Minta persetujuan dosen/teknisi sebelum menaikkan MCB sumber utama.",
        "Catat arus start dan arus nominal motor pada lembar observasi logbook.",
      ],
    },
  });

  const prac2 = await prisma.practicum.upsert({
    where: { code: "PRAC-PANEL-02" },
    update: {},
    create: {
      courseId: course2.id,
      code: "PRAC-PANEL-02",
      title: "Pengujian Proteksi ELCB & Tahanan Isolasi Panel",
      description:
        "Pengujian sensitivitas Earth Leakage Circuit Breaker (ELCB 30 mA) dan pengukuran tahanan isolasi instalasi menggunakan Megger 500V DC.",
      sopSummary:
        "Lepas seluruh beban elektronik sensitif sebelum menguji Megger. Pastikan tidak ada rekan menyentuh terminal aktif saat injeksi tegangan uji.",
      hazards: [
        {
          hazard: "Tegangan uji tinggi 500V DC dari Insulation Tester (Megger)",
          risk: "Tinggi",
          control: "Sterilkan area terminal uji dan lakukan discharge kabel setelah pengukuran.",
        },
        {
          hazard: "Kegagalan trip proteksi arus bocor",
          risk: "Sedang",
          control: "Gunakan ELCB tester terkalibrasi dengan waktu trip standar <= 300 ms.",
        },
      ],
      components: [
        "Panel Distribusi 3 Fasa",
        "ELCB / RCCB 4 Pole 30 mA",
        "Insulation Tester (Megger) 500V/1000V",
        "Earth Tester & ELCB Tester",
      ],
      instructions: [
        "Pastikan seluruh sumber PLN terputus (OFF) sebelum melakukan uji tahanan isolasi.",
        "Ukur tahanan isolasi antar fasa (R-S, S-T, R-T) serta fasa terhadap PE.",
        "Verifikasi nilai tahanan isolasi minimal >= 1 MOhm sesuai PUIL.",
        "Lakukan uji trip ELCB pada arus bocor 15 mA dan 30 mA.",
      ],
    },
  });

  const extraPracticums = [
    {
      code: "PRAC-ILT-01",
      courseId: courseInstalasi.id,
      title: "Praktikum Instalasi Listrik Tenaga",
      description:
        "Perakitan dan pengujian sirkit instalasi tenaga 3 fasa, PHBK utama, serta sistem pembumian sesuai standar PUIL.",
      sopSummary:
        "Pastikan MCB utama dan sakelar pemisah dalam posisi OFF sebelum penyambungan penghantar fasa, netral, dan PE.",
      hazards: [
        {
          hazard: "Sengatan listrik 380V AC antar fasa pada panel tenaga",
          risk: "Tinggi",
          control: "Terapkan LOTO, gunakan sarung tangan isolasi, dan verifikasi zero-voltage.",
        },
        {
          hazard: "Kesalahan urutan fasa atau terminal netral/PE longgar",
          risk: "Sedang",
          control: "Periksa kekencangan sekrup terminal dan uji kontinuitas sebelum energize.",
        },
      ],
      components: [
        "Panel Hubung Bagi Utama (PHBK) 3 Fasa",
        "MCB 3 Fasa & MCCB",
        "Kabel NYY / NYAF Berkode Warna PUIL",
        "Busbar Netral & Terminal Pembumian (PE)",
        "Phase Sequence Tester & Multimeter",
      ],
      instructions: [
        "Gunakan APD lengkap (sepatu safety isolasi, jas lab, dan sarung tangan isolasi).",
        "Verifikasi diagram pengawatan satu garis dan tiga garis sebelum merangkai.",
        "Lakukan pengecekan kontinuitas serta tahanan isolasi sebelum menyalakan sumber.",
        "Minta persetujuan dosen/teknisi saat akan menaikkan MCCB utama.",
      ],
      questions: [
        {
          question: "Warna standar penghantar pembumian (PE) sesuai PUIL pada instalasi listrik tenaga adalah...",
          optionA: "Biru",
          optionB: "Kuning-Hijau",
          optionC: "Merah",
          optionD: "Hitam",
          correctOption: "B",
          explanation: "Kuning-Hijau merupakan warna standar penghantar proteksi (PE).",
        },
        {
          question: "Alat ukur yang digunakan untuk memastikan urutan fasa R-S-T pada panel tenaga adalah...",
          optionA: "Luxmeter",
          optionB: "Phase Sequence Tester",
          optionC: "Tachometer",
          optionD: "Anemometer",
          correctOption: "B",
          explanation: "Phase Sequence Tester memeriksa kesesuaian urutan fasa R, S, dan T.",
        },
        {
          question: "Sebelum membuka penutup panel tenaga untuk perbaikan pengawatan, prosedur K3 wajib adalah...",
          optionA: "Memutus sumber daya, memasang LOTO, dan uji tanpa tegangan",
          optionB: "Langsung melepas kabel dengan tang biasa",
          optionC: "Menyalakan seluruh beban agar arus turun",
          optionD: "Melepas sepatu isolasi agar lebih seimbang",
          correctOption: "A",
          explanation: "LOTO dan zero-voltage verification wajib dilakukan sebelum menyentuh bagian aktif.",
        },
        {
          question: "Fungsi utama busbar pembumian (PE) pada PHBK adalah...",
          optionA: "Menaikkan tegangan fasa-netral",
          optionB: "Menyalurkan arus gangguan ke tanah agar BKT tidak bertegangan berbahaya",
          optionC: "Mengganti fungsi MCB",
          optionD: "Menghemat daya reaktif",
          correctOption: "B",
          explanation: "Pembumian melindungi pengguna dari tegangan sentuh pada Bagian Konduktif Terbuka.",
        },
        {
          question: "Jika ditemukan kabel berisolasi terkelupas saat inspeksi awal meja kerja, tindakan yang benar adalah...",
          optionA: "Tetap digunakan selama tidak berasap",
          optionB: "Melaporkan ke teknisi/dosen dan mengganti kabel sebelum praktikum dimulai",
          optionC: "Menutupnya dengan kertas",
          optionD: "Menggunakannya hanya untuk fasa R",
          correctOption: "B",
          explanation: "Kabel rusak berisiko hubung singkat dan sengatan listrik sehingga harus diganti.",
        },
      ],
    },
    {
      code: "PRAC-PST-02",
      courseId: courseDistribusi.id,
      title: "Praktikum Pengukuran Sistem Tenaga",
      description:
        "Pengukuran besaran listrik sistem tenaga (tegangan, arus, daya aktif/reaktif, faktor daya, dan energi) menggunakan CT/PT serta power quality analyzer.",
      sopSummary:
        "Dilarang keras membuka sirkit sekunder Current Transformer (CT) dalam kondisi berarus karena menimbulkan tegangan tinggi berbahaya.",
      hazards: [
        {
          hazard: "Tegangan induksi tinggi pada sekunder CT yang terbuka",
          risk: "Tinggi",
          control: "Pastikan sekunder CT selalu terhubung ke beban ukur atau di-short sebelum pemutusan.",
        },
        {
          hazard: "Kesalahan batas ukur probe tegangan/arus",
          risk: "Sedang",
          control: "Periksa rating CAT alat ukur dan posisi selektor sebelum menghubungkan probe.",
        },
      ],
      components: [
        "Current Transformer (CT) & Potential Transformer (PT)",
        "Power Quality Analyzer / Wattmeter 3 Fasa",
        "Tang Ampere True-RMS",
        "Beban Resistif & Induktif 3 Fasa",
      ],
      instructions: [
        "Periksa kondisi fisik probe ukur dan rating kategori keselamatan (minimal CAT III 600V).",
        "Pastikan rangkaian sekunder CT tertutup rapat sebelum sumber dinyalakan.",
        "Lakukan pembacaan daya aktif (P), daya reaktif (Q), dan cos phi secara bertahap.",
        "Matikan sumber sebelum melepas koneksi instrumen pengukuran.",
      ],
      questions: [
        {
          question: "Mengapa terminal sekunder Current Transformer (CT) tidak boleh dibiarkan terbuka saat primer berarus?",
          optionA: "Akan muncul tegangan sangat tinggi yang berbahaya dan merusak isolasi CT",
          optionB: "Arus primer menjadi nol",
          optionC: "Faktor daya berubah menjadi 1",
          optionD: "Frekuensi jaringan turun ke 0 Hz",
          correctOption: "A",
          explanation: "Sekunder CT terbuka menyebabkan saturasi inti dan lonjakan tegangan tinggi.",
        },
        {
          question: "Kategori keselamatan (CAT) minimal alat ukur yang disarankan untuk panel distribusi 3 fasa di lab adalah...",
          optionA: "CAT I 50V",
          optionB: "CAT III 600V atau CAT IV",
          optionC: "Tidak perlu standar CAT",
          optionD: "CAT II 12V",
          correctOption: "B",
          explanation: "Panel distribusi memerlukan alat ukur minimal CAT III 600V untuk proteksi transien.",
        },
        {
          question: "Langkah paling aman sebelum memindahkan posisi terminal ukur arus seri pada panel adalah...",
          optionA: "Memutus sumber daya (OFF) terlebih dahulu",
          optionB: "Memindahkan kabel saat beban penuh",
          optionC: "Memegang ujung logam probe",
          optionD: "Melepas APD",
          correctOption: "A",
          explanation: "Pengawatan ulang sirkit ukur arus harus dilakukan dalam kondisi de-energized.",
        },
        {
          question: "Alat ukur yang dapat mengukur arus tanpa memutus konduktor sirkit utama adalah...",
          optionA: "Ohmmeter",
          optionB: "Tang Ampere (Clamp Meter)",
          optionC: "Megger",
          optionD: "Luxmeter",
          correctOption: "B",
          explanation: "Clamp meter mengukur medan magnet di sekitar konduktor tanpa memutus sirkit.",
        },
        {
          question: "Jika layar alat ukur menunjukkan indikator overload (OL) saat mengukur tegangan, tindakan yang tepat adalah...",
          optionA: "Mengubah selektor ke rentang ukur yang lebih tinggi atau memeriksa rangkaian",
          optionB: "Menekan tombol hold terus-menerus",
          optionC: "Membiarkan probe terpasang lebih lama",
          optionD: "Menukar kabel fasa dan netral secara acak",
          correctOption: "A",
          explanation: "OL menandakan nilai melebihi batas ukur; sesuaikan rentang ukur sesuai spesifikasi.",
        },
      ],
    },
    {
      code: "PRAC-ITM-03",
      courseId: courseDistribusi.id,
      title: "Praktikum Instalasi Tegangan Menengah",
      description:
        "Pengenalan dan prosedur keselamatan instalasi kubikel tegangan menengah, terminasi kabel TM, pemutus beban (LBS/CB), serta grounding sementara.",
      sopSummary:
        "Jaga jarak aman tegangan menengah, pastikan interlock kubikel bekerja, dan pasang grounding switch sebelum menyentuh kompartemen kabel.",
      hazards: [
        {
          hazard: "Busur api (arc flash) dan sengatan tegangan menengah",
          risk: "Tinggi",
          control: "Patuhi jarak aman, verifikasi indikator tegangan kapasitif, dan aktifkan earthing switch.",
        },
        {
          hazard: "Muatan kapasitif sisa pada kabel tegangan menengah",
          risk: "Tinggi",
          control: "Lakukan pentanahan (discharge) menggunakan grounding stick sebelum pekerjaan.",
        },
      ],
      components: [
        "Kubikel Tegangan Menengah (Incoming / Outgoing)",
        "Load Break Switch (LBS) & Earthing Switch",
        "Voltage Detector & Grounding Stick",
        "APD Tegangan Menengah (Sarung Tangan Isolasi, Face Shield, Sepatu Isolasi)",
      ],
      instructions: [
        "Gunakan APD lengkap khusus area tegangan menengah sesuai instruksi dosen.",
        "Periksa status indikator tegangan dan posisi interlock mekanik kubikel.",
        "Pastikan sakelar pembumian (earthing switch) pada posisi ON sebelum inspeksi kompartemen.",
        "Dilarang melewati garis batas aman kuning-hitam selama simulasi bertegangan.",
      ],
      questions: [
        {
          question: "Apa fungsi utama Earthing Switch pada kubikel tegangan menengah sebelum perawatan dilakukan?",
          optionA: "Menaikkan tegangan distribusi",
          optionB: "Membuang muatan sisa dan menghubungkan konduktor ke tanah agar aman disentuh",
          optionC: "Mengukur faktor daya",
          optionD: "Menyalakan transformator secara otomatis",
          correctOption: "B",
          explanation: "Earthing switch membumikan bagian aktif dan membuang muatan kapasitif sisa.",
        },
        {
          question: "Urutan yang benar sebelum membuka pintu kompartemen kabel pada kubikel TM adalah...",
          optionA: "Buka LBS/CB, verifikasi tanpa tegangan, tutup Earthing Switch, baru buka pintu",
          optionB: "Langsung buka pintu kompartemen lalu matikan LBS",
          optionC: "Tutup Earthing Switch saat beban masih tersambung",
          optionD: "Lepas grounding agar pintu mudah dibuka",
          correctOption: "A",
          explanation: "Interlock kubikel mensyaratkan pemutusan beban dan pembumian sebelum pintu dibuka.",
        },
        {
          question: "Bahaya utama saat melakukan manuver switching pada peralatan tegangan menengah adalah...",
          optionA: "Arc flash (busur api) dan ledakan energi listrik",
          optionB: "Kebisingan ringan",
          optionC: "Penurunan suhu ruangan",
          optionD: "Kabel menjadi lebih ringan",
          correctOption: "A",
          explanation: "Manuver switching berisiko arc flash sehingga wajib memakai APD dan menjaga posisi aman.",
        },
        {
          question: "Alat yang digunakan untuk memastikan tidak ada tegangan sisa pada konduktor TM sebelum disentuh adalah...",
          optionA: "High Voltage Detector dan Grounding Stick",
          optionB: "Obeng tespen tegangan rendah",
          optionC: "Termometer inframerah",
          optionD: "Tang kombinasi biasa",
          correctOption: "A",
          explanation: "Tespen biasa tidak aman untuk TM; gunakan HV detector dan grounding stick terkalibrasi.",
        },
        {
          question: "Garis batas aman kuning-hitam di sekitar kubikel TM berfungsi untuk...",
          optionA: "Menandai zona bebas yang hanya boleh dimasuki personel berwenang dengan APD",
          optionB: "Tempat meletakkan tas mahasiswa",
          optionC: "Jalur kabel ekstensi",
          optionD: "Hiasan lantai laboratorium",
          correctOption: "A",
          explanation: "Zona batas aman mencegah personel tanpa APD mendekati area berisiko arc flash.",
        },
      ],
    },
    {
      code: "PRAC-PTR-04",
      courseId: courseInstalasi.id,
      title: "Praktikum Proteksi Tegangan Rendah",
      description:
        "Pengujian koordinasi proteksi MCB, MCCB, sekering (fuse), ELCB/RCCB, dan sistem pentanahan pada jaringan tegangan rendah.",
      sopSummary:
        "Pastikan batas arus uji injeksi sesuai rating gawai proteksi dan seluruh koneksi pembumian terpasang kuat.",
      hazards: [
        {
          hazard: "Arus uji hubung singkat atau arus bocor saat pengujian trip",
          risk: "Tinggi",
          control: "Gunakan alat uji terkalibrasi dan batasi durasi injeksi sesuai SOP.",
        },
        {
          hazard: "Pemanasan berlebih pada komponen proteksi",
          risk: "Sedang",
          control: "Berikan jeda pendinginan antar pengujian karakteristik trip.",
        },
      ],
      components: [
        "MCB Kurva B, C, D & MCCB",
        "ELCB / RCCB 30 mA & 300 mA",
        "Surge Protection Device (SPD)",
        "ELCB Tester & Earth Ground Tester",
      ],
      instructions: [
        "Periksa spesifikasi arus nominal dan kurva trip setiap gawai proteksi.",
        "Uji waktu trip ELCB pada arus bocor 15 mA, 30 mA, dan 150 mA.",
        "Catat hasil pengukuran tahanan pembumian dan bandingkan dengan standar PUIL.",
        "Pastikan sumber utama OFF setelah selesai mencatat data.",
      ],
      questions: [
        {
          question: "Gawai proteksi yang dirancang khusus memutus sirkit saat terjadi arus bocor ke tanah adalah...",
          optionA: "ELCB / RCCB",
          optionB: "Kontaktor magnetik",
          optionC: "Kapasitor bank",
          optionD: "Transformator arus",
          correctOption: "A",
          explanation: "ELCB/RCCB mendeteksi selisih arus fasa dan netral akibat arus bocor ke tanah.",
        },
        {
          question: "Nilai batas arus bocor ELCB untuk proteksi langsung terhadap bahaya sengatan listrik pada manusia adalah...",
          optionA: "30 mA",
          optionB: "300 mA",
          optionC: "500 mA",
          optionD: "1000 mA",
          correctOption: "A",
          explanation: "ELCB 30 mA melindungi manusia dari risiko fibrilasi ventrikel akibat sengatan listrik.",
        },
        {
          question: "Fungsi Surge Protection Device (SPD) pada panel tegangan rendah adalah...",
          optionA: "Melindungi peralatan dari tegangan lebih transien akibat petir atau switching",
          optionB: "Menambah arus hubung singkat",
          optionC: "Mengubah arus AC menjadi DC",
          optionD: "Mengukur konsumsi energi kWh",
          correctOption: "A",
          explanation: "SPD menyalurkan lonjakan tegangan transien ke sistem pembumian.",
        },
        {
          question: "Sebelum melakukan pengukuran tahanan pentanahan dengan Earth Tester, pastikan...",
          optionA: "Elektroda bantu terpasang sesuai jarak standar dan koneksi terminal kencang",
          optionB: "Panel dalam kondisi korsleting",
          optionC: "Kabel uji terendam air di lantai kerja",
          optionD: "MCB utama dinaikkan secara paksa saat trip",
          correctOption: "A",
          explanation: "Pemasangan elektroda bantu yang benar menjamin akurasi dan keselamatan pengukuran.",
        },
        {
          question: "Jika MCB sering trip sesaat setelah dinyalakan meskipun beban belum terpasang, kemungkinan terbesarnya adalah...",
          optionA: "Terjadi hubung singkat pada pengawatan instalasi",
          optionB: "Tegangan PLN terlalu rendah",
          optionC: "Lampu indikator terlalu redup",
          optionD: "Nilai tahanan isolasi terlalu tinggi",
          correctOption: "A",
          explanation: "Trip seketika tanpa beban menandakan adanya short circuit pada instalasi.",
        },
      ],
    },
    {
      code: "PRAC-ILP-05",
      courseId: courseInstalasi.id,
      title: "Praktikum Instalasi Listrik Penerangan",
      description:
        "Perancangan dan perakitan sirkit penerangan satu fasa (sakelar tunggal, seri, tukar/hotel, kotak kontak, dan pengukuran intensitas cahaya).",
      sopSummary:
        "Selalu pasang sakelar pada penghantar fasa (bukan netral) dan pastikan seluruh sambungan di dalam kotak sambung terisolasi rapi.",
      hazards: [
        {
          hazard: "Kesalahan penyambungan fasa pada ulir fitting lampu",
          risk: "Sedang",
          control: "Pastikan fasa masuk ke kontak tengah fitting dan netral ke ulir luar.",
        },
        {
          hazard: "Sengatan listrik 220V AC saat merangkai sakelar atau kotak kontak",
          risk: "Tinggi",
          control: "Matikan MCB 1 fasa sebelum merangkai dan gunakan obeng berisolasi.",
        },
      ],
      components: [
        "MCB 1 Fasa 6A & 10A",
        "Sakelar Tunggal, Sakelar Seri, & Sakelar Tukar",
        "Kotak Kontak Berpembumian (PE)",
        "Fitting Lampu & Luxmeter",
      ],
      instructions: [
        "Gunakan sepatu isolasi dan pastikan meja kerja kering sebelum praktikum.",
        "Rangkai sirkit penerangan dan kotak kontak sesuai diagram garis ganda.",
        "Periksa polaritas fasa pada sakelar dan kontak tengah fitting sebelum sumber dinyalakan.",
        "Ukur tingkat pencahayaan (lux) menggunakan luxmeter setelah rangkaian diverifikasi dosen.",
      ],
      questions: [
        {
          question: "Pada instalasi penerangan 1 fasa, sakelar wajib dipasang pada penghantar...",
          optionA: "Fasa (L)",
          optionB: "Netral (N)",
          optionC: "Pembumian (PE)",
          optionD: "Bebas antara netral atau PE",
          correctOption: "A",
          explanation: "Memutus penghantar fasa memastikan fitting lampu tidak bertegangan saat sakelar OFF.",
        },
        {
          question: "Pada fitting lampu ulir Edison (E27), penghantar fasa sebaiknya dihubungkan ke...",
          optionA: "Kontak lidah bagian tengah (dasar) fitting",
          optionB: "Bagian ulir luar fitting",
          optionC: "Bodi logam lampu",
          optionD: "Terminal pembumian",
          correctOption: "A",
          explanation: "Menghubungkan fasa ke kontak tengah mengurangi risiko tersentuh saat mengganti lampu.",
        },
        {
          question: "Peralatan perkakas tangan yang wajib digunakan saat mengencangkan terminal sakelar atau MCB adalah...",
          optionA: "Obeng berisolasi standar kelistrikan (1000V)",
          optionB: "Obeng logam tanpa pelindung gagang",
          optionC: "Pisau lipat",
          optionD: "Tang tanpa isolasi",
          correctOption: "A",
          explanation: "Obeng berisolasi melindungi tangan dari kontak tidak sengaja dengan bagian bertegangan.",
        },
        {
          question: "Alat yang digunakan untuk mengukur tingkat pencahayaan ruangan atau meja kerja adalah...",
          optionA: "Luxmeter",
          optionB: "Megger",
          optionC: "Tachometer",
          optionD: "Oscilloscope",
          correctOption: "A",
          explanation: "Luxmeter mengukur intensitas iluminasi dalam satuan lux.",
        },
        {
          question: "Sebelum menaikkan MCB 1 fasa setelah selesai merangkai sirkit penerangan, langkah wajib adalah...",
          optionA: "Menguji kontinuitas dan memastikan tidak ada hubung singkat fasa-netral",
          optionB: "Langsung menyalakan lampu sambil memegang kabel",
          optionC: "Melepas kabel pembumian",
          optionD: "Menutup mata saat menaikkan MCB",
          correctOption: "A",
          explanation: "Uji kontinuitas tanpa tegangan mencegah percikan hubung singkat saat energize.",
        },
      ],
    },
    {
      code: "PRAC-ILI-06",
      courseId: courseInstalasi.id,
      title: "Praktikum Instalasi Listrik Industri",
      description:
        "Perakitan panel kontrol dan instalasi daya industri menggunakan kontaktor, timer, relay, star-delta starter, serta sistem interlock keselamatan.",
      sopSummary:
        "Pisahkan jalur pengawatan sirkit kontrol dan sirkit daya, verifikasi interlock mekanik/elektrik, dan pastikan tombol Emergency Stop berfungsi.",
      hazards: [
        {
          hazard: "Sengatan listrik 380V AC dan kesalahan pengawatan star-delta",
          risk: "Tinggi",
          control: "Uji sirkit kontrol terlebih dahulu tanpa daya 3 fasa, lalu minta verifikasi dosen.",
        },
        {
          hazard: "Motor berputar mendadak saat reset atau gangguan kontrol",
          risk: "Sedang",
          control: "Pastikan fungsi no-volt release pada kontaktor dan jaga jarak dari poros motor.",
        },
      ],
      components: [
        "Panel Kontrol Industri 3 Fasa",
        "Kontaktor Magnetik, Time Delay Relay (TDR), & TOR",
        "Push Button Start, Stop, & Emergency Stop",
        "Motor Induksi 3 Fasa & Lampu Indikator",
      ],
      instructions: [
        "Kenakan APD lengkap dan pastikan area sekitar motor bebas dari benda lepas.",
        "Rangkai sirkit kontrol 220V AC dan uji logika kerja kontaktor serta timer sebelum menyambung daya motor.",
        "Verifikasi tombol Emergency Stop memutus seluruh sirkit kontrol saat ditekan.",
        "Catat arus start dan arus steady-state pada pengasutan Star-Delta.",
      ],
      questions: [
        {
          question: "Tujuan utama penggunaan pengasutan Star-Delta pada motor induksi industri adalah...",
          optionA: "Menurunkan lonjakan arus start saat motor mulai berputar",
          optionB: "Menaikkan arus start hingga 10 kali lipat",
          optionC: "Menghilangkan kebutuhan proteksi TOR",
          optionD: "Mengubah frekuensi PLN",
          correctOption: "A",
          explanation: "Hubungan Star menurunkan tegangan fasa belitan sehingga arus start lebih kecil.",
        },
        {
          question: "Pada sistem kontrol industri, tombol Emergency Stop harus menggunakan kontak jenis...",
          optionA: "Normally Closed (NC) dengan mekanisme pengunci (latching)",
          optionB: "Normally Open (NO) tanpa pengunci",
          optionC: "Sakelar tukar penerangan",
          optionD: "Timer tunda mati",
          correctOption: "A",
          explanation: "Kontak NC latching memutus sirkit kontrol segera dan tetap terkunci hingga di-reset.",
        },
        {
          question: "Mengapa sirkit kontrol diuji terlebih dahulu sebelum sirkit daya motor 3 fasa dinyalakan?",
          optionA: "Memastikan urutan kerja kontaktor dan interlock aman tanpa risiko kerusakan motor",
          optionB: "Agar motor langsung berputar kencang",
          optionC: "Untuk menghemat kabel penghantar",
          optionD: "Agar MCB utama tidak perlu dipasang",
          correctOption: "A",
          explanation: "Uji sirkit kontrol memverifikasi logika interlock sebelum daya 3 fasa dialirkan.",
        },
        {
          question: "Jika Thermal Overload Relay (TOR) trip saat praktikum industri berlangsung, tindakan pertama adalah...",
          optionA: "Memutus sumber daya dan memeriksa penyebab beban lebih sebelum melakukan reset",
          optionB: "Menahan tombol reset dengan selotip",
          optionC: "Menaikkan setting arus TOR ke nilai maksimal",
          optionD: "Melepas TOR dari panel",
          correctOption: "A",
          explanation: "Reset paksa tanpa memeriksa penyebab overload dapat merusak belitan motor.",
        },
        {
          question: "Interlock antara kontaktor Star dan kontaktor Delta wajib dipasang untuk mencegah...",
          optionA: "Kedua kontaktor aktif bersamaan yang menyebabkan hubung singkat 3 fasa",
          optionB: "Lampu indikator menyala hijau",
          optionC: "Timer bekerja terlalu akurat",
          optionD: "Tegangan turun ke 0V saat berhenti",
          correctOption: "A",
          explanation: "Kontaktor Star dan Delta aktif bersamaan akan menimbulkan hubung singkat langsung.",
        },
      ],
    },
  ];

  for (const item of extraPracticums) {
    const upserted = await prisma.practicum.upsert({
      where: { code: item.code },
      update: {
        courseId: item.courseId,
        title: item.title,
        description: item.description,
        sopSummary: item.sopSummary,
        hazards: item.hazards,
        components: item.components,
        instructions: item.instructions,
        isActive: true,
      },
      create: {
        code: item.code,
        courseId: item.courseId,
        title: item.title,
        description: item.description,
        sopSummary: item.sopSummary,
        hazards: item.hazards,
        components: item.components,
        instructions: item.instructions,
        isActive: true,
      },
    });

    const existingQCount = await prisma.pretestQuestion.count({
      where: { practicumId: upserted.id },
    });
    if (existingQCount === 0) {
      await prisma.pretestQuestion.createMany({
        data: item.questions.map((q) => ({
          practicumId: upserted.id,
          question: q.question,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctOption: q.correctOption,
          explanation: q.explanation,
        })),
      });
    }
  }

  // 5. Schedules (Include TODAY so Alert Jadwal Hari Ini shows immediately)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  const existingSchedules = await prisma.practicumSchedule.count();
  if (existingSchedules === 0) {
    await prisma.practicumSchedule.createMany({
      data: [
        {
          practicumId: prac1.id,
          labId: labMesin.id,
          title: "Praktikum DOL & Forward-Reverse (Kelas 2A-TLI)",
          scheduleDate: today,
          startTime: "08:00",
          endTime: "11:30",
          kelas: "2A-TLI",
          lecturerName: lecturer.name,
          notes: "Wajib lulus Pre-Test (> 90) & membawa Work Permit sebelum menyalakan panel.",
        },
        {
          practicumId: prac2.id,
          labId: labInstalasi.id,
          title: "Pengujian ELCB & Megger Panel 3 Fasa",
          scheduleDate: nextWeek,
          startTime: "13:00",
          endTime: "16:30",
          kelas: "2A-TLI",
          lecturerName: lecturer.name,
          notes: "Siapkan dokumen JSA sebelum memasuki Lab Instalasi.",
        },
      ],
    });
  }

  // 6. Safety Videos
  await prisma.safetyVideo.deleteMany({});
  await prisma.safetyVideo.createMany({
    data: [
      {
        title: "Panduan Keselamatan Umum Lab",
        description:
          "Prosedur dasar keselamatan kerja sebelum memasuki laboratorium listrik.",
        videoUrl: "https://www.youtube.com/embed/ccSNDVam8YU",
        durationLabel: "05:30",
        category: "PDML · Safety Induction",
        orderIndex: 1,
      },
      {
        title: "Safety Induction Laboratorium",
        description:
          "Pengenalan prosedur keselamatan di laboratorium sistem distribusi tenaga listrik.",
        videoUrl: "https://www.youtube.com/embed/K7SSCLHwiqQ",
        durationLabel: "06:15",
        category: "SDTL · Safety Induction",
        orderIndex: 2,
      },
      {
        title: "Penggunaan APD (Alat Pelindung Diri)",
        description:
          "Cara menggunakan alat pelindung diri sesuai standar K3 kelistrikan.",
        videoUrl: "https://www.youtube.com/embed/18-Ykh-Z6Zk",
        durationLabel: "04:45",
        category: "Instalasi · APD Wajib",
        orderIndex: 3,
      },
      {
        title: "Tanggap Darurat Gempa Bumi",
        description:
          "Prosedur evakuasi dan titik kumpul keselamatan saat terjadi gempa bumi.",
        videoUrl: "https://www.youtube.com/embed/HbjvYaLVQgw",
        durationLabel: "04:10",
        category: "PSTL · Tanggap Darurat",
        orderIndex: 4,
      },
      {
        title: "Pencegahan Kecelakaan Kerja",
        description:
          "Langkah antisipasi bahaya listrik dan mekanik di area kerja.",
        videoUrl: "https://www.youtube.com/embed/GFkkfO1Xi7s",
        durationLabel: "05:20",
        category: "OSTL · Pencegahan Risiko",
        orderIndex: 5,
      },
    ],
  });

  // 7. Learning Materials
  if ((await prisma.learningMaterial.count()) === 0) {
    await prisma.learningMaterial.createMany({
      data: [
        {
          practicumId: prac1.id,
          lecturerId: lecturer.id,
          title: "SOP Praktikum Lab Instalasi & Pengendalian Daya",
          description:
            "Dokumen resmi SOP K3, diagram kontrol, batas aman arus beban lebih, dan tata tertib meja praktikum.",
          type: MaterialType.PDF,
          fileUrl: "/images/SOP_Praktikum_Lab_Instalasi.pdf",
        },
        {
          practicumId: prac2.id,
          lecturerId: lecturer.id,
          title: "Referensi Work Permit Lab Listrik Polban",
          description:
            "Dokumen acuan izin kerja dan ceklis keselamatan sebelum pengujian panel 3 fasa.",
          type: MaterialType.PDF,
          fileUrl: "/images/WorkPermit_Lab_Listrik_Polban.pdf",
        },
      ],
    });
  }

  // 8. Pretest Questions (5 questions per practicum -> easy to score 100 or 80)
  if ((await prisma.pretestQuestion.count()) === 0) {
    await prisma.pretestQuestion.createMany({
      data: [
        {
          practicumId: prac1.id,
          question: "Apa langkah pertama yang wajib dilakukan sebelum merangkai kabel kontrol maupun daya pada panel praktikum?",
          optionA: "Memastikan MCB utama dalam kondisi OFF dan melakukan verifikasi zero-voltage",
          optionB: "Langsung menyalakan motor untuk mengecek arah putaran",
          optionC: "Melepas sepatu isolasi agar lebih cepat bergerak",
          optionD: "Mengubah setting Thermal Overload Relay ke nilai maksimum",
          correctOption: "A",
          explanation: "Prosedur LOTO dan zero-voltage check wajib dilakukan sebelum menyentuh terminal.",
        },
        {
          practicumId: prac1.id,
          question: "Berapa nilai skor minimum kelulusan Pre-Test K3 untuk mendapatkan Access Card praktikum?",
          optionA: "Minimal 60",
          optionB: "Minimal 75",
          optionC: "Lebih dari 90 (> 90)",
          optionD: "Minimal 50",
          correctOption: "C",
          explanation: "Standar K3 Lab Listrik Polban mensyaratkan nilai Pre-Test di atas 90.",
        },
        {
          practicumId: prac1.id,
          question: "Fungsi utama komponen Thermal Overload Relay (TOR) pada rangkaian motor 3 fasa adalah...",
          optionA: "Mengatur kecepatan putar motor secara digital",
          optionB: "Memutus sirkit kontrol saat terjadi arus beban lebih (overload)",
          optionC: "Menyearahkan tegangan AC menjadi DC",
          optionD: "Menambah torsi awal motor",
          correctOption: "B",
          explanation: "TOR melindungi belitan motor dari kerusakan akibat panas berlebih karena arus lebih.",
        },
        {
          practicumId: prac1.id,
          question: "Pada rangkaian Forward-Reverse motor 3 fasa, mengapa interlock wajib dipasang?",
          optionA: "Agar kedua kontaktor Forward dan Reverse tidak aktif bersamaan dan mencegah hubung singkat antar fasa",
          optionB: "Agar lampu indikator menyala lebih terang",
          optionC: "Untuk menaikkan tegangan sumber menjadi 500V",
          optionD: "Agar motor berputar tanpa proteksi MCB",
          correctOption: "A",
          explanation: "Aktivasi bersamaan akan menyebabkan hubung singkat fasa-ke-fasa.",
        },
        {
          practicumId: prac1.id,
          question: "Jika terjadi percikan api atau kondisi darurat pada panel praktikum, tindakan paling tepat adalah...",
          optionA: "Menyiram panel dengan air keran",
          optionB: "Menekan tombol Emergency Stop / memutus MCB utama dan melapor ke dosen/teknisi",
          optionC: "Membiarkannya sampai praktikum selesai",
          optionD: "Menarik kabel jumper dengan tangan kosong",
          correctOption: "B",
          explanation: "Putuskan sumber energi segera lewat Emergency Stop / MCB dan gunakan APAR CO2 jika terjadi api.",
        },
        {
          practicumId: prac2.id,
          question: "Berapa sensitivitas arus bocor standar ELCB untuk proteksi keselamatan manusia dari sengatan langsung/tidak langsung?",
          optionA: "300 mA",
          optionB: "30 mA",
          optionC: "500 mA",
          optionD: "1000 mA",
          correctOption: "B",
          explanation: "ELCB 30 mA dirancang untuk memutus sirkit sebelum arus mencapai ambang fibrilasi ventrikel.",
        },
        {
          practicumId: prac2.id,
          question: "Alat ukur yang digunakan untuk menguji tahanan isolasi kabel instalasi 3 fasa adalah...",
          optionA: "Tang Ampere",
          optionB: "Insulation Tester (Megger)",
          optionC: "Tachometer",
          optionD: "Luxmeter",
          correctOption: "B",
          explanation: "Megger menginjeksikan tegangan DC uji (misal 500V DC) untuk mengukur resistansi isolasi.",
        },
        {
          practicumId: prac2.id,
          question: "Kondisi sirkit saat melakukan pengukuran tahanan isolasi dengan Megger harus...",
          optionA: "Bertegangan penuh 380V AC",
          optionB: "Terputus total dari sumber listrik (OFF) dan bebas dari beban elektronik sensitif",
          optionC: "Motor sedang berputar pada beban penuh",
          optionD: "Semua MCB tertutup rapat dengan sumber aktif",
          correctOption: "B",
          explanation: "Megger tidak boleh digunakan pada sirkit bertegangan aktif.",
        },
      ],
    });
  }

  // 9. Guidelines & FAQs
  await prisma.guideline.deleteMany({});
  await prisma.guideline.createMany({
    data: [
      {
        title: "SOP Praktikum Laboratorium Instalasi Listrik Polban",
        category: "SOP Umum",
        description:
          "Aturan wajib penggunaan APD, tata tertib meja kerja tegangan rendah/menengah, dan alur keselamatan praktikum.",
        fileUrl: "/images/SOP_Praktikum_Lab_Instalasi.pdf",
        orderIndex: 1,
      },
      {
        title: "Dokumen Work Permit Laboratorium Listrik Polban",
        category: "Dokumen K3",
        description:
          "Referensi resmi formulir izin kerja dan ceklis kesiapan keselamatan kerja sebelum menyalakan panel daya.",
        fileUrl: "/images/WorkPermit_Lab_Listrik_Polban.pdf",
        orderIndex: 2,
      },
      {
        title: "Template Logbook Praktikum Lab Listrik Polban",
        category: "Logbook",
        description:
          "Format resmi catatan kegiatan, hasil pengamatan, dan kesimpulan praktikum laboratorium listrik.",
        fileUrl: "/LOGBOOK_TEMPLATE_PDF.pdf",
        orderIndex: 3,
      },
    ],
  });

  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({
      data: [
        {
          question: "Mengapa Access Card saya belum muncul padahal sudah ikut Pre-Test?",
          answer:
            "Access Card K3 hanya terbit otomatis jika skor Pre-Test Anda lebih dari 90 (> 90). Anda dapat mengulang Pre-Test kapan saja sebelum praktikum dimulai.",
          category: "Pre-Test & Access Card",
          orderIndex: 1,
        },
        {
          question: "Apa perbedaan Simpan Draft dan Kumpulkan pada Logbook?",
          answer:
            "Simpan Draft memungkinkan Anda mencatat observasi selama praktikum berlangsung tanpa mengunci isian. Setelah selesai, klik Kumpulkan agar dosen dapat memeriksa dan memberi nilai.",
          category: "Logbook",
          orderIndex: 2,
        },
        {
          question: "Bagaimana cara menggunakan fitur Scan QR Meja Lab?",
          answer:
            "Klik tombol Scan QR pada navbar atau bottom bar HP, arahkan kamera ke stiker QR di meja praktikum, lalu sistem akan langsung membuka modul praktikum tersebut.",
          category: "Akses Lab",
          orderIndex: 3,
        },
      ],
    });
  }

  console.log("Seed K3 LMS Polban selesai. Student:", student.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
