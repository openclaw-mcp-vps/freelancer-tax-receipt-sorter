import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReceiptSort AI — Freelancer Tax Receipt Organizer",
  description: "Upload receipt photos and get them automatically categorized into tax-deductible business expense categories with confidence scores."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3e4fc5b1-e324-43ba-a8d9-5d3f075f9f35"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
