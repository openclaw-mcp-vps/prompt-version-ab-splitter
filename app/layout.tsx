import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptSplit – A/B Test AI Prompts with Automatic Traffic Splitting",
  description: "Route production AI requests between prompt versions, track conversion metrics, and auto-promote winning variants. Built for SaaS founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3aaf65ac-ad8b-42d3-a69d-496ced9ae6cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
