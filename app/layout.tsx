import type { Metadata, Viewport } from "next";
import {
  Geist,
  Geist_Mono,
  Schibsted_Grotesk,
  Noto_Sans_Sinhala,
  Noto_Sans_Tamil,
  Noto_Sans_Arabic,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import {
  GoogleTagManager,
  GoogleTagManagerNoScript,
} from "@/components/analytics/google-tag-manager";
import "@/app/globals.css";
import { WebMcp } from "@/components/web-mcp";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["500", "600", "700"],
});
// Script faces only download when a page renders their glyphs (unicode-range).
const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-noto-sinhala",
  preload: false,
});
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  preload: false,
});
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  preload: false,
});

export const metadata: Metadata = {
  title: "Evision IT",
  description: "Innovative Tech Solutions for Visionary Businesses",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1030" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} ${schibsted.variable} ${notoSinhala.variable} ${notoTamil.variable} ${notoArabic.variable} font-sans antialiased relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="evision-theme"
          disableTransitionOnChange
        >
          <GoogleTagManagerNoScript />

          {/* Skip to content link for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:z-100 focus:top-3 focus:start-3 focus:inline-flex focus:h-12 focus:items-center focus:rounded-full focus:px-6 focus:bg-primary focus:text-primary-foreground focus:font-semibold focus:outline-2 focus:outline-offset-2 focus:outline-ring"
          >
            Skip to main content
          </a>

          {/* Main content wrapper */}
          <div className="relative z-0">{children}</div>

          <Analytics />
          <WebMcp />
          <GoogleTagManager />
        </ThemeProvider>
      </body>
    </html>
  );
}
