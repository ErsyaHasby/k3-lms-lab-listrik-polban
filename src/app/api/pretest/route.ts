import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const submitPretestSchema = z.object({
  practicumId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = submitPretestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Payload tidak valid" }, { status: 400 });
  }

  const questions = await prisma.pretestQuestion.findMany({
    where: { practicumId: parsed.data.practicumId },
  });

  if (questions.length === 0) {
    return NextResponse.json(
      { error: "Belum ada soal Pre-Test untuk praktikum ini." },
      { status: 400 }
    );
  }

  let correctCount = 0;
  for (const q of questions) {
    const selected = parsed.data.answers[q.id];
    if (selected && selected.toUpperCase() === q.correctOption.toUpperCase()) {
      correctCount += 1;
    }
  }

  const score = Math.round((correctCount / questions.length) * 100);
  const passed = score > 90;

  const attempt = await prisma.pretestAttempt.create({
    data: {
      userId: session.userId,
      practicumId: parsed.data.practicumId,
      score,
      totalQuestions: questions.length,
      correctCount,
      passed,
    },
  });

  return NextResponse.json({ attempt });
}
