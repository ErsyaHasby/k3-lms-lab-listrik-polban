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
    update: { imageUrl: "/images/labs/instalasi.jpeg" },
    create: {
      code: "LAB-INSTALASI",
      name: "Lab Instalasi & Sistem Tenaga Listrik",
      location: "Gedung Teknik Elektro Lt. 1 - Ruang E102",
      description:
        "Laboratorium praktikum instalasi listrik 1 fasa & 3 fasa, panel hubung bagi, serta proteksi sistem tenaga listrik.",
      capacity: 24,
      imageUrl: "/images/labs/instalasi.jpeg",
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
        category: "Safety Induction",
        orderIndex: 1,
      },
      {
        title: "Safety Induction Laboratorium",
        description:
          "Pengenalan prosedur keselamatan di laboratorium mesin dan instalasi listrik.",
        videoUrl: "https://www.youtube.com/embed/K7SSCLHwiqQ",
        durationLabel: "06:15",
        category: "Safety Induction",
        orderIndex: 2,
      },
      {
        title: "Penggunaan APD (Alat Pelindung Diri)",
        description:
          "Cara menggunakan alat pelindung diri sesuai standar K3 kelistrikan.",
        videoUrl: "https://www.youtube.com/embed/18-Ykh-Z6Zk",
        durationLabel: "04:45",
        category: "APD Wajib",
        orderIndex: 3,
      },
      {
        title: "Tanggap Darurat Gempa Bumi",
        description:
          "Prosedur evakuasi dan titik kumpul keselamatan saat terjadi gempa bumi.",
        videoUrl: "https://www.youtube.com/embed/HbjvYaLVQgw",
        durationLabel: "04:10",
        category: "Tanggap Darurat",
        orderIndex: 4,
      },
      {
        title: "Pencegahan Kecelakaan Kerja",
        description:
          "Langkah antisipasi bahaya listrik dan mekanik di area kerja.",
        videoUrl: "https://www.youtube.com/embed/GFkkfO1Xi7s",
        durationLabel: "05:20",
        category: "Pencegahan Risiko",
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
