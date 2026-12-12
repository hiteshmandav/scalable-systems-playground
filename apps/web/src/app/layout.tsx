import { l10n } from "@/l10n";
import type { Metadata } from "next";
import { Finger_Paint, Rubik_Lines, Ubuntu_Mono } from "next/font/google";

import "./globals.css";

import NotebookFrame from "@/components/layout/NotebookFrame";
import ThemeProvider from "@/components/providers/ThemeProvider";

const bodyFont = Ubuntu_Mono({
  weight: "400",
  variable: "--notebook-body-font",
  subsets: ["latin"],
});

const handwritingFont = Finger_Paint({
  weight: "400",
  variable: "--notebook-hand-font",
  subsets: ["latin"],
});

const displayFont = Rubik_Lines({
  weight: "400",
  variable: "--notebook-display-font",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: l10n.site.name,
    template: l10n.site.titleTemplate,
  },
  description: l10n.site.description,
  icons: {
    icon: { url: "/notebook-mark.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={l10n.locale}
      suppressHydrationWarning
      className={`${bodyFont.variable} ${handwritingFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body>
        <ThemeProvider>
          <NotebookFrame>{children}</NotebookFrame>
        </ThemeProvider>
      </body>
    </html>
  );
}
