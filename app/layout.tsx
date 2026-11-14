import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nickolas Maia | Backend Developer & DevOps",
  description:
    "Portfólio de Nickolas Maia de Araujo (nickolss): backend com Java/Spring Boot, Go e Python, DevOps com Docker, Terraform e Ansible, e três produtos próprios no ar: Obralerta, Licitapi e Rackplinth.",
  openGraph: {
    title: "Nickolas Maia | Backend Developer & DevOps",
    description:
      "Backend developer & DevOps in São Paulo. Java/Spring Boot, Go, Docker, Terraform, Ansible — and three products of my own in production.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
