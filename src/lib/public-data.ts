import { prisma } from "./prisma";

export async function getPublicHomeData() {
  try {
    const labs = await prisma.lab.findMany({
      where: { isActive: true },
      include: {
        courses: {
          include: {
            practicums: {
              where: { isActive: true },
              select: { id: true, code: true, title: true, description: true },
            },
          },
        },
      },
      orderBy: { name: "asc" },
    });

    const practicums = await prisma.practicum.findMany({
      where: { isActive: true },
      include: {
        course: {
          select: {
            title: true,
            lab: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const upcomingSchedules = await prisma.practicumSchedule.findMany({
      where: { isActive: true },
      include: {
        lab: { select: { name: true, location: true } },
        practicum: { select: { title: true, code: true } },
      },
      orderBy: { scheduleDate: "asc" },
      take: 4,
    });

    return { labs, practicums, upcomingSchedules, dbConnected: true };
  } catch {
    return { labs: [], practicums: [], upcomingSchedules: [], dbConnected: false };
  }
}

export async function getSafetyVideos() {
  try {
    return await prisma.safetyVideo.findMany({
      where: { isActive: true },
      orderBy: { orderIndex: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getGuidelines() {
  try {
    return await prisma.guideline.findMany({
      orderBy: { orderIndex: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getFaqs() {
  try {
    return await prisma.faq.findMany({
      orderBy: { orderIndex: "asc" },
    });
  } catch {
    return [];
  }
}
