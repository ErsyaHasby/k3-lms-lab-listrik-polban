import { jsPDF } from "jspdf";

export function downloadAccessCardPdf(params: {
  studentName: string;
  nim: string;
  kelas: string;
  practicumTitle: string;
  practicumCode: string;
  score: number;
  issuedAt: string;
}) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: [148, 105] });

  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, 148, 22, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("ACCESS CARD K3 - LAB LISTRIK POLBAN", 10, 11);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("Jurusan Teknik Elektro · Politeknik Negeri Bandung", 10, 17);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(params.studentName, 10, 34);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`NIM / ID : ${params.nim}`, 10, 42);
  doc.text(`Kelas    : ${params.kelas || "-"}`, 10, 48);
  doc.text(`Modul    : ${params.practicumCode} - ${params.practicumTitle}`, 10, 56, {
    maxWidth: 126,
  });

  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(22, 163, 74);
  doc.roundedRect(10, 68, 128, 20, 2, 2, "FD");
  doc.setTextColor(21, 128, 61);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`STATUS: LULUS PRE-TEST K3 (SKOR: ${params.score}/100)`, 15, 77);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Diterbitkan: ${params.issuedAt} · Berlaku untuk praktikum terkait`, 15, 83);

  doc.save(`Access-Card-K3-${params.nim}-${params.practicumCode}.pdf`);
}

export function downloadWorkPermitPdf(params: {
  permitNumber: string;
  studentName: string;
  nim: string;
  practicumTitle: string;
  apdList: string[];
  toolsList: string[];
  createdAt: string;
}) {
  const doc = new jsPDF();
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, 210, 26, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("WORK PERMIT & CEKLIS K3 LABORATORIUM LISTRIK", 14, 13);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Nomor Izin: ${params.permitNumber} | Tanggal: ${params.createdAt}`, 14, 20);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Identitas Praktikan", 14, 38);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Nama Mahasiswa : ${params.studentName}`, 14, 46);
  doc.text(`NIM            : ${params.nim}`, 14, 52);
  doc.text(`Praktikum      : ${params.practicumTitle}`, 14, 58, { maxWidth: 180 });

  doc.setFont("helvetica", "bold");
  doc.text("1. Verifikasi Alat Pelindung Diri (APD)", 14, 74);
  doc.setFont("helvetica", "normal");
  params.apdList.forEach((item, idx) => {
    doc.text(`[x] ${item}`, 18, 82 + idx * 7);
  });

  const toolStartY = 88 + params.apdList.length * 7;
  doc.setFont("helvetica", "bold");
  doc.text("2. Ceklis Kondisi Peralatan & Panel", 14, toolStartY);
  doc.setFont("helvetica", "normal");
  params.toolsList.forEach((item, idx) => {
    doc.text(`[x] ${item}`, 18, toolStartY + 8 + idx * 7);
  });

  doc.save(`Work-Permit-${params.permitNumber}.pdf`);
}

export function downloadLogbookPdf(params: {
  studentName: string;
  nim: string;
  practicumTitle: string;
  status: string;
  summary: string;
  observations: string;
  conclusion: string;
  score?: number | null;
  lecturerNotes?: string | null;
}) {
  const doc = new jsPDF();
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 24, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("LOGBOOK PRAKTIKUM K3 - LAB LISTRIK POLBAN", 14, 15);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.text(`Mahasiswa : ${params.studentName} (${params.nim})`, 14, 34);
  doc.text(`Praktikum : ${params.practicumTitle}`, 14, 41, { maxWidth: 180 });
  doc.text(`Status    : ${params.status}${params.score !== null && params.score !== undefined ? ` | Nilai: ${params.score}/100` : ""}`, 14, 48);

  doc.setFont("helvetica", "bold");
  doc.text("Ringkasan Kegiatan:", 14, 62);
  doc.setFont("helvetica", "normal");
  doc.text(params.summary || "-", 14, 69, { maxWidth: 180 });

  doc.setFont("helvetica", "bold");
  doc.text("Hasil Pengamatan & Pengukuran:", 14, 96);
  doc.setFont("helvetica", "normal");
  doc.text(params.observations || "-", 14, 103, { maxWidth: 180 });

  doc.setFont("helvetica", "bold");
  doc.text("Kesimpulan:", 14, 136);
  doc.setFont("helvetica", "normal");
  doc.text(params.conclusion || "-", 14, 143, { maxWidth: 180 });

  if (params.lecturerNotes) {
    doc.setFont("helvetica", "bold");
    doc.text("Catatan Dosen:", 14, 170);
    doc.setFont("helvetica", "normal");
    doc.text(params.lecturerNotes, 14, 177, { maxWidth: 180 });
  }

  doc.save(`Logbook-${params.nim}.pdf`);
}
