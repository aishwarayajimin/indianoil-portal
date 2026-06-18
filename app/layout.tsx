import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IndianOil Industrial Fuels Portal",
  description: "AI-Powered Customer Experience & Demand Intelligence Platform for IndianOil Industrial Fuels",
  keywords: "IndianOil, industrial fuels, bitumen, petroleum, demand intelligence, customer portal",
  openGraph: {
    title: "IndianOil Industrial Fuels Portal",
    description: "AI-Powered Customer Experience & Demand Intelligence Platform",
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
      <body>{children}</body>
    </html>
  );
}
