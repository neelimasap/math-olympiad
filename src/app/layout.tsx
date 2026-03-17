import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Math Olympiad",
  description: "AMC 8 · MATHCOUNTS · MOEMS — Grade 5 & 6 Competition Prep",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${baloo.variable} ${nunito.variable} font-nunito antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
