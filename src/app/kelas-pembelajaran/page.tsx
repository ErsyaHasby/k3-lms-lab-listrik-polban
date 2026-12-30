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

  const [materials, practicums] = await Promise.all([
    prisma.learningMaterial.findMany({
      where: { isPublished: true },
      include: {
        practicum: { select: { id: true, title: true, code: true } },
        lecturer: { select: { name: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.practicum.findMany({
      where: { isActive: true },
      include: {
        course: {
          select: {
            id: true,
            code: true,
            title: true,
            lab: { select: { id: true, name: true, imageUrl: true } },
          },
        },
      },
      orderBy: { title: "asc" },
    }),
  ]);

  return (
    <LmsShell
      user={session}
      title="Kelas Pembelajaran"
      subtitle="Akses materi video dan file bacaan praktikum K3 dalam tampilan kelas terstruktur"
    >
      <LearningClassClient
        canManage={session.role === "LECTURER" || session.role === "ADMIN"}
        practicums={practicums.map((p) => ({
          id: p.id,
          code: p.code,
          title: p.title,
          courseTitle: p.course.title,
          labId: p.course.lab.id,
          labName: p.course.lab.name,
          labImageUrl: p.course.lab.imageUrl,
        }))}
        materials={materials.map((m) => ({
          id: m.id,
          title: m.title,
          description: m.description,
          type: m.type,
          fileUrl: m.fileUrl,
          practicumId: m.practicumId,
          practicumTitle: m.practicum?.title ?? null,
          lecturerName: m.lecturer?.name ?? null,
        }))}
      />
    </LmsShell>
  );
}
