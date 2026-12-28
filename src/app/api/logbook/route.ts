import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const saveLogbookSchema = z.object({
  practicumId: z.string().min(1),
  summary: z.string().min(3, "Ringkasan kegiatan wajib diisi"),
  observations: z.string().min(3, "Hasil pengamatan wajib diisi"),
  conclusion: z.string().optional(),
  status: z.enum(["DRAFT", "SUBMITTED"]),
});

const gradeLogbookSchema = z.object({
  logbookId: z.string().min(1),
  score: z.number().min(0).max(100),
  lecturerNotes: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = saveLogbookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Isian logbook tidak valid" },
      { status: 400 }
    );
  }

  const isSubmitted = parsed.data.status === "SUBMITTED";
  const logbook = await prisma.logbook.upsert({
    where: {
      userId_practicumId: {
        userId: session.userId,
        practicumId: parsed.data.practicumId,
      },
    },
    update: {
      summary: parsed.data.summary,
      observations: parsed.data.observations,
      conclusion: parsed.data.conclusion || "",
      status: parsed.data.status,
      submittedAt: isSubmitted ? new Date() : undefined,
    },
    create: {
      userId: session.userId,
      practicumId: parsed.data.practicumId,
      summary: parsed.data.summary,
      observations: parsed.data.observations,
      conclusion: parsed.data.conclusion || "",
      status: parsed.data.status,
      submittedAt: isSubmitted ? new Date() : null,
    },
  });

  return NextResponse.json({ logbook });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || (session.role !== "LECTURER" && session.role !== "ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = gradeLogbookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Nilai tidak valid" },
      { status: 400 }
    );
  }

  const logbook = await prisma.logbook.update({
    where: { id: parsed.data.logbookId },
    data: {
      score: parsed.data.score,
      lecturerNotes: parsed.data.lecturerNotes || null,
      status: "GRADED",
      gradedAt: new Date(),
    },
  });

  return NextResponse.json({ logbook });
}
