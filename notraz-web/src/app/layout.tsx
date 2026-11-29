import type { Metadata } from "next";
import { Montserrat, Open_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["600", "700"] });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-opensans", weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Notraz — Street 4 Life", template: "%s | Notraz" },
  description: "Notraz, local hype streetwear dari Bandung. Lihat koleksi terbaru dan beli lewat Shopee.",
  openGraph: { siteName: "Notraz", type: "website", locale: "id_ID" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={cn(montserrat.variable, openSans.variable, "font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}