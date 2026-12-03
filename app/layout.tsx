import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import AnalyticsTracker from "./components/AnalyticsTracker";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MyOrbit - Smart Life Engine",
  description: "Connected Schedules, Todos, Finance & Goals powered by Apis AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} ${outfit.variable} ${notoNastaliqUrdu.variable} font-sans antialiased`}
      >
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
