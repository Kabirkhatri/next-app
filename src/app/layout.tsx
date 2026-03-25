import type { Metadata } from "next";
import { Work_Sans, Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["700", "900"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Heritage Agency | Timeless Strategy & Modern Luxe",
  description: "Crafting boutique digital experiences for high-end brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${workSans.variable} ${playfairDisplay.variable} ${lora.variable} antialiased bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-500`}
      >
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
          <Providers>
            {children}
          </Providers>
        </div>
      </body>
    </html>
  );
}
