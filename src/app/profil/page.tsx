import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { ProfileClient } from "@/components/ProfileClient";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      name: true,
      nimNip: true,
      email: true,
      role: true,
      kelas: true,
      programStudi: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <LmsShell
      user={session}
      title="Profil & Pengaturan Akun"
      subtitle="Kelola email, keamanan password, dan preferensi tema LMS"
    >
      <ProfileClient
        name={user.name}
        nimNip={user.nimNip}
        initialEmail={user.email}
        role={user.role}
        kelas={user.kelas}
        programStudi={user.programStudi}
      />
    </LmsShell>
  );
}
