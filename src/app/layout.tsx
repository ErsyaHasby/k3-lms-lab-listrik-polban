import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { TopProgressBar } from "@/components/TopProgressBar";

export const metadata: Metadata = {
  title: "K3 LMS - Laboratorium Teknik Elektro Polban",
  description:
    "Learning Management System Keselamatan dan Kesehatan Kerja (K3) Laboratorium Listrik Politeknik Negeri Bandung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&family=Rubik:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('k3_lms_theme')==='dark'){document.documentElement.classList.add('dark-lms')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Suspense fallback={null}>
          <TopProgressBar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
