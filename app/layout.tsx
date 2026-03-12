import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand Asset Library",
  description: "AI-powered brand asset search and management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
