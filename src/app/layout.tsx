import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Caveat,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import { relationshipConfig } from "@/config/relationship";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${relationshipConfig.siteTitle} — For ${relationshipConfig.partnerName}`,
  description: relationshipConfig.siteDescription,
  openGraph: {
    title: `${relationshipConfig.siteTitle} ❤️`,
    description: relationshipConfig.siteDescription,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#21172C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${caveat.variable} ${dmSans.variable}`}
    >
      <body className="font-sans bg-midnight text-cream antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
