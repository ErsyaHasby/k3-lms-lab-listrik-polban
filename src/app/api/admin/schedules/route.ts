import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const scheduleSchema = z.object({
  title: z.string().min(3),
  practicumId: z.string().min(1),
  labId: z.string().min(1),
  scheduleDate: z.string().min(1),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  kelas: z.string().optional(),
  lecturerName: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = scheduleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data jadwal tidak valid" }, { status: 400 });
  }

  const schedule = await prisma.practicumSchedule.create({
    data: {
      title: parsed.data.title,
      practicumId: parsed.data.practicumId,
      labId: parsed.data.labId,
      scheduleDate: new Date(parsed.data.scheduleDate),
      startTime: parsed.data.startTime,
      endTime: parsed.data.endTime,
      kelas: parsed.data.kelas || null,
      lecturerName: parsed.data.lecturerName || null,
      notes: parsed.data.notes || null,
    },
  });

  return NextResponse.json({ schedule }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID wajib disertakan" }, { status: 400 });
  }
  await prisma.practicumSchedule.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
