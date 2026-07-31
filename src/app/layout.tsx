import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./synafare/synafare.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Synafare | The Backbone for Solar Trade Across Africa",
  description:
    "Synafare is the backbone for solar trade across Africa—helping installers, suppliers, and distributors manage sourcing, financing, fulfillment, and growth.",
  openGraph: {
    title: "Synafare | The Backbone for Solar Trade Across Africa",
    description:
      "Synafare helps solar businesses across Africa scale faster with transparent sourcing, financing, fulfillment, and operational tools.",
    url: "https://synafare.com",
    siteName: "Synafare",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Synafare | Solar Trade Infrastructure for Africa",
    description:
      "The backbone for solar trade across Africa. Tools for sourcing, financing, fulfillment, and scale.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable}`}
    >
      <body style={{ margin: 0, padding: 0, background: "#00110A", color: "#FFFFFF" }}>
        {children}
      </body>
    </html>
  );
}
