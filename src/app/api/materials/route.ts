import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const materialSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  type: z.enum(["PDF", "VIDEO", "SLIDE", "LINK"]),
  fileUrl: z.string().min(1),
  practicumId: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || (session.role !== "LECTURER" && session.role !== "ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = materialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data materi tidak valid" }, { status: 400 });
  }

  const material = await prisma.learningMaterial.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      type: parsed.data.type,
      fileUrl: parsed.data.fileUrl,
      practicumId: parsed.data.practicumId || null,
      lecturerId: session.userId,
    },
  });

  return NextResponse.json({ material }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session || (session.role !== "LECTURER" && session.role !== "ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID wajib disertakan" }, { status: 400 });
  }

  await prisma.learningMaterial.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
