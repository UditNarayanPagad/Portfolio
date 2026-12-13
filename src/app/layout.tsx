import type { Metadata } from "next";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udit Narayan Pagad — Full-stack developer",
  description:
    "Explore Udit Narayan Pagad’s full-stack projects in inventory management, team collaboration and real-time messaging.",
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
