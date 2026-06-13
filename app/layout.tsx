import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Zilla_Slab } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  variable: "--font-zilla",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sameness Score — The Bureau of Sameness",
  description:
    "Paste your landing page. We tell you how generic it is — and show you the strangers whose sites say the exact same thing.",
  openGraph: {
    title: "Sameness Score — The Bureau of Sameness",
    description:
      "Paste your landing page. We tell you how generic it is — and show you the strangers whose sites say the exact same thing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${spaceMono.variable} ${zillaSlab.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
