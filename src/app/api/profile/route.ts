import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getSession,
  hashPassword,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateProfileSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
});

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data profil tidak valid" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
    });

    if (!user) {
      return NextResponse.json({ error: "User tidak ditemukan" }, { status: 404 });
    }

    const nextEmail = parsed.data.email.trim();
    if (nextEmail !== user.email) {
      const emailTaken = await prisma.user.findUnique({
        where: { email: nextEmail },
      });
      if (emailTaken) {
        return NextResponse.json(
          { error: "Email tersebut sudah digunakan oleh akun lain." },
          { status: 409 }
        );
      }
    }

    let nextPasswordHash = user.passwordHash;
    if (parsed.data.newPassword && parsed.data.newPassword.length > 0) {
      if (parsed.data.newPassword.length < 6) {
        return NextResponse.json(
          { error: "Password baru minimal 6 karakter." },
          { status: 400 }
        );
      }
      if (!parsed.data.currentPassword) {
        return NextResponse.json(
          { error: "Masukkan password saat ini untuk mengubah password." },
          { status: 400 }
        );
      }
      const validCurrent = await verifyPassword(
        parsed.data.currentPassword,
        user.passwordHash
      );
      if (!validCurrent) {
        return NextResponse.json(
          { error: "Password saat ini tidak sesuai." },
          { status: 400 }
        );
      }
      nextPasswordHash = await hashPassword(parsed.data.newPassword);
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        email: nextEmail,
        passwordHash: nextPasswordHash,
      },
    });

    await setSessionCookie({
      userId: updated.id,
      email: updated.email,
      name: updated.name,
      nimNip: updated.nimNip,
      role: updated.role,
      kelas: updated.kelas,
    });

    return NextResponse.json({
      ok: true,
      email: updated.email,
    });
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json(
      { error: "Gagal memperbarui profil." },
      { status: 500 }
    );
  }
}
