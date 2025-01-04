import type { Metadata } from "next";
import { Raleway, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/header/navbar";
import Footer from "@/components/footer";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IMS Electricals Website",
  description: "IMS Electrical company official website",
  generator: "Next.js",
  authors: [{ name: "Yusuf Muhammad Najeeb" }],
  creator: "Yusuf Muhammad Najeeb",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Engineer",
    "Electrical Engineer",
    "Wiring",
    "Conduit",
    "Solar Installation",
    "Sound system installation",
    "Electrical Installation",
    "IMS",
    "IMS Electricals",
    "CCTV Installation",
  ],
  publisher: "Yusuf Muhammad Najeeb",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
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
        className={`${raleway.variable} ${robotoMono.variable} antialiased max-w-[1400px] mx-auto`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
