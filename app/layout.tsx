import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "SMM Agent — AI Social Media Manager",
  description: "AI-powered social media marketing agent for Instagram, X, and LinkedIn",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-60 min-h-screen bg-[#0a0a0f]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
