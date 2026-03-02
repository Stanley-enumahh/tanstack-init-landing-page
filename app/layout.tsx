import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "tanstack-init — TanStack Query setup in seconds",
  description:
    "A CLI that installs and wires up TanStack Query into your existing React or Next.js project automatically.",
  openGraph: {
    title: "tanstack-init — TanStack Query setup in seconds",
    description:
      "A CLI that installs and wires up TanStack Query into your existing React or Next.js project automatically.",
    url: "https://tanstack-init.vercel.app",
    siteName: "tanstack-init",
    images: [
      {
        url: "https://tanstack-init.vercel.app/og.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "tanstack-init — TanStack Query setup in seconds",
    description:
      "A CLI that installs and wires up TanStack Query into your existing React or Next.js project automatically.",
    images: ["https://tanstack-init.vercel.app/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${dmMono.variable} font-[family-name:var(--font-dm-sans)]`}
      >
        {children}
      </body>
    </html>
  );
}
