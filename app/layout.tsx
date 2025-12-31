import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Customer Replay Agent",
  description: "Replay and analyze customer sessions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
