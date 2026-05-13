import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { BrandFooter } from "@/components/Brand";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CET 102 Study · by Yaman",
  description:
    "Interactive study app for CET 102 (Information Systems): JavaScript, JSON, REST API, HTML, CSS, Bootstrap. Fill-in-blank quizzes, live code exercises, mock exam.",
  keywords: ["CET 102", "study", "JavaScript", "REST API", "JSON", "Bootstrap", "midterm", "Boğaziçi"],
  authors: [{ name: "Yaman", url: "https://github.com/yaman-wl" }],
  openGraph: {
    title: "CET 102 Study · by Yaman",
    description: "Interactive study app — fill-in-blank drills, live coding exercises, mock exam.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-w-0 px-5 md:px-10 py-6 md:py-10 max-w-6xl mx-auto w-full">
            {children}
            <BrandFooter />
          </main>
        </div>
      </body>
    </html>
  );
}
