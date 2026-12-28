import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LmsShell } from "@/components/LmsShell";
import { LearningClassClient } from "@/components/LearningClassClient";

export const dynamic = "force-dynamic";

export default async function KelasPembelajaranPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const materials = await prisma.learningMaterial.findMany({
    where: { isPublished: true },
    include: {
      practicum: { select: { title: true } },
      lecturer: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const practicums = await prisma.practicum.findMany({
    where: { isActive: true },
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });

  return (
    <LmsShell
      user={session}
      title="Kelas Pembelajaran"
      subtitle="Modul PDF, slide, dan video referensi praktikum K3"
    >
      <LearningClassClient
        canManage={session.role === "LECTURER" || session.role === "ADMIN"}
        practicums={practicums}
        materials={materials.map((m) => ({
          id: m.id,
          title: m.title,
          description: m.description,
          type: m.type,
          fileUrl: m.fileUrl,
          practicumTitle: m.practicum?.title ?? null,
          lecturerName: m.lecturer?.name ?? null,
        }))}
      />
    </LmsShell>
  );
}
