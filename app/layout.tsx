import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const socialImage = `${basePath}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Doctrine Atlas — Christian Belief, Mapped",
  description: "A careful, comparative knowledge base for mapping Christian doctrine across churches and traditions.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Doctrine Atlas",
    description: "Map beliefs. Trace traditions. Study with care.",
    images: [{ url: socialImage, width: 1200, height: 630, alt: "Doctrine Atlas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Doctrine Atlas",
    description: "Map beliefs. Trace traditions. Study with care.",
    images: [socialImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
