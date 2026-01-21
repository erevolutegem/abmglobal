import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "ABM Global Engineering | Premium Solutions",
  description: "Global engineering strategies and premium products for your business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        <div className="mx-auto max-w-[1920px] shadow-2xl bg-white min-h-screen border-x border-slate-100 dark:border-slate-800">
          {children}
        </div>
      </body>
    </html>
  );
}
