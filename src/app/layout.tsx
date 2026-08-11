import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Dancing_Script,
  Playfair_Display,
} from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import {
  playlistContent,
  relationshipDisplayDate,
  siteContent,
} from "@/lib/content";
import "./globals.css";

const bodyFont = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
});

const handwrittenFont = Dancing_Script({
  variable: "--font-handwritten",
  subsets: ["latin", "vietnamese"],
});

const coupleDisplayNameVietnamese = siteContent.couple
  .map((person) => person.displayName)
  .join(" và ");

export const metadata: Metadata = {
  title: siteContent.title,
  description: `Câu chuyện hai năm của ${coupleDisplayNameVietnamese}, bắt đầu từ ngày ${relationshipDisplayDate}.`,
  robots:
    process.env.NEXT_PUBLIC_NOINDEX === "false"
      ? { index: true, follow: true }
      : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<LayoutProps<"/">>) {
  return (
    <html lang="vi">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${handwrittenFont.variable}`}
      >
        <AppProviders playlist={playlistContent}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
