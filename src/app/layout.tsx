import type { Metadata } from "next";
import localFont from "next/font/local";
import "@rainbow-me/rainbowkit/styles.css";
import { Navbar } from "@/src/components/Navbar";
import { Providers } from "@/src/components/Providers";
import { ChatWidget } from "@/src/components/ChatWidget";
import { LoadingScreen } from "@/src/components/LoadingScreen";
import { ThemeSwitcher } from "@/src/components/ThemeSwitcher";
import "./globals.css";

const geistSans = localFont({
  src: "../../public/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../../public/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

const popcat = localFont({
  src: "../../public/fonts/Popcat.otf",
  variable: "--font-popcat",
  display: "swap",
});

const creamBeige = localFont({
  src: "../../public/fonts/Cream Beige.otf",
  variable: "--font-creambeige",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Charlie Bull ($CHAR) | Multichain Bridge & Liquidity",
  description:
    "The Charlie Bull multichain home for $CHAR bridging and liquidity.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${popcat.variable} ${creamBeige.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <Providers>
          <Navbar />
          {children}
          <LoadingScreen />
          <ChatWidget />
          <ThemeSwitcher />
        </Providers>
      </body>
    </html>
  );
}
