import type { Metadata } from "next";
// import { Playfair_Display, DM_Sans } from "next/font/google";
import { Luxurious_Roman } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
 import Footer from "@/components/layout/Footer";

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   variable: "--font-serif",
//   display: "swap",
// });

// const dmSans = DM_Sans({
//   subsets: ["latin"],
//   variable: "--font-sans",
//   display: "swap",
// });

const luxuriousRoman = Luxurious_Roman({
  subsets: ["latin"],
  variable: "--font-main",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Misthaven | Luxury Homestay in Bhubaneswar, Odisha",
  description:
    "An exclusive luxury eco-retreat nestled in the living root bridge forests of Bhubaneswar, Odisha. Immersive nature, unmatched serenity.",
  keywords: ["Bhubaneswar", "Odisha", "luxury homestay", "eco-tourism", "nature retreat"],
  openGraph: {
    title: "Misthaven | Luxury Homestay in Bhubaneswar, Odisha",
    description: "Immersive luxury in the Scotland of the East.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={luxuriousRoman.variable}>
      <body className="bg-[#F9FBF9] font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}