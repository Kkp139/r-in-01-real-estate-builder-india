import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skyline Heights by Aarav Realty | 2BHK 3BHK Apartments Ahmedabad | From ₹45L",
  description:
    "Premium 2BHK & 3BHK apartments in Ahmedabad. RERA registered. Home loans available. Starting ₹45 Lakhs. Register interest today.",
  keywords:
    "new flats Ahmedabad, 2BHK apartments Gujarat, real estate builder Ahmedabad, under construction flats Ahmedabad, affordable homes Gujarat, RERA registered project Gujarat, 3BHK SG Highway Ahmedabad",
  openGraph: {
    title:
      "Skyline Heights by Aarav Realty | 2BHK 3BHK Apartments Ahmedabad | From ₹45L",
    description:
      "Premium 2BHK & 3BHK apartments in Ahmedabad. RERA registered. Home loans available. Starting ₹45 Lakhs.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
