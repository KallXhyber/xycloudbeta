// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "XYCLOUD - Solusi Cloud Modern",
  description: "Platform cloud canggih dengan fitur lengkap.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-900 text-white`}>
        {/* Nanti kita letakkan Navbar di sini */}
        <main>
          {children}
        </main>
        {/* Nanti kita letakkan Footer di sini */}
      </body>
    </html>
  );
}