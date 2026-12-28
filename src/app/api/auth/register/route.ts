import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";

const registerSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  nimNip: z.string().min(5, "NIM/NIP minimal 5 karakter"),
  kelas: z.string().optional(),
  programStudi: z.string().optional(),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pendaftaran tidak valid" },
        { status: 400 }
      );
    }

    const exists = await prisma.user.findFirst({
      where: {
        OR: [{ email: parsed.data.email }, { nimNip: parsed.data.nimNip }],
      },
    });

    if (exists) {
      return NextResponse.json(
        { error: "Email atau NIM sudah terdaftar." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        nimNip: parsed.data.nimNip,
        kelas: parsed.data.kelas || null,
        programStudi: parsed.data.programStudi || "D3 Teknik Listrik",
        passwordHash,
        role: "STUDENT",
      },
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      name: user.name,
      nimNip: user.nimNip,
      role: user.role,
      kelas: user.kelas,
    });

    return NextResponse.json({ user: { id: user.id, name: user.name, role: user.role } }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: "Gagal mendaftar akun." },
      { status: 500 }
    );
  }
}
