import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Moeid Saleem Khan | CTO & Cloud Architect in Dubai, UAE",
  description:
    "Hands-on CTO and Cloud Architect based in Dubai, UAE with 15+ years of experience in enterprise software development, cloud infrastructure, Kubernetes, and agile project management.",
  keywords: [
    "Moeid Saleem Khan",
    "CTO Dubai",
    "Cloud Architect UAE",
    "IT Consultant Dubai",
    "Full Stack Developer UAE",
    "Kubernetes Expert",
    "Enterprise Software Developer",
  ],
  authors: [{ name: "Moeid Saleem Khan" }],
  creator: "Moeid Saleem Khan",
  openGraph: {
    type: "profile",
    url: "https://moeidsaleem.com/",
    title: "Moeid Saleem Khan | CTO & Cloud Architect in Dubai, UAE",
    description:
      "Hands-on CTO and Cloud Architect based in Dubai with 15+ years of experience in enterprise software, cloud infrastructure, Kubernetes, and IT consulting.",
    images: [
      {
        url: "https://moeidsaleem.com/assets/images/moeidsaleem.jpeg",
        width: 1200,
        height: 630,
        alt: "Moeid Saleem Khan - CTO and Cloud Architect",
      },
    ],
    siteName: "Moeid Saleem Khan",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@moeidsaleem",
    title: "Moeid Saleem Khan | CTO & Cloud Architect in Dubai, UAE",
    description:
      "Hands-on CTO and Cloud Architect based in Dubai with 15+ years of experience in enterprise software, cloud infrastructure, Kubernetes, and IT consulting.",
    creator: "@moeidsaleem",
    images: ["https://moeidsaleem.com/assets/images/moeidsaleem.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
