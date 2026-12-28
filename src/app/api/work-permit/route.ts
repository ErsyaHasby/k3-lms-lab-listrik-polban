import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const permitSchema = z.object({
  practicumId: z.string().min(1),
  apdChecked: z.array(z.string()).min(1, "Minimal pilih 1 APD wajib"),
  toolsChecked: z.array(z.string()).min(1, "Minimal cek 1 peralatan"),
  hazardAcknowledged: z.boolean().refine((v) => v === true, {
    message: "Anda harus menyetujui pernyataan JSA & K3.",
  }),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = permitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data Work Permit tidak valid" },
      { status: 400 }
    );
  }

  const permitNumber = `WP-${Date.now().toString().slice(-6)}`;
  const permit = await prisma.workPermit.create({
    data: {
      userId: session.userId,
      practicumId: parsed.data.practicumId,
      permitNumber,
      apdChecked: parsed.data.apdChecked,
      toolsChecked: parsed.data.toolsChecked,
      hazardAcknowledged: parsed.data.hazardAcknowledged,
      status: "APPROVED",
    },
  });

  return NextResponse.json({ permit }, { status: 201 });
}
