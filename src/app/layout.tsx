// app/layout.tsx
import "./globals.css";
import { Inter, Cinzel } from "next/font/google";
import Header from "@/components/header";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-display" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`dark ${inter.variable} ${cinzel.variable}`}>
      <body className="min-h-dvh bg-bg text-fg">
        <Header />
        {children}
      </body>
    </html>
  );
}
