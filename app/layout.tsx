import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zen Dhikr",
  description: "Minimalist Dhikr Counter",
  manifest: "/manifest.json",
  applicationName: "Zen Dhikr",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Zen Dhikr",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className={`${inter.className} bg-[#0a0a0a] text-zinc-200 antialiased h-full overflow-hidden select-none`}>
        {children}
      </body>
    </html>
  );
}