import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSafetyVideos } from "@/lib/public-data";
import { LmsShell } from "@/components/LmsShell";
import { VideoSafetyClient } from "@/components/VideoSafetyClient";

export const dynamic = "force-dynamic";

export default async function DashboardVideoSafetyPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const videos = await getSafetyVideos();

  return (
    <LmsShell
      user={session}
      title="Video Safety Induction"
      subtitle="Tonton video pengarahan keselamatan kerja listrik per laboratorium sebelum praktikum"
    >
      <VideoSafetyClient
        videos={videos.map((v) => ({
          id: v.id,
          title: v.title,
          description: v.description,
          videoUrl: v.videoUrl,
          durationLabel: v.durationLabel,
          category: v.category,
        }))}
      />
    </LmsShell>
  );
}
