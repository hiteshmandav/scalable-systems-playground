import type { Metadata } from "next";
import { Montserrat, Caveat, Bitcount_Grid_Double } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";
import ThemeProvider from "@/components/providers/ThemeProvider";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const bitcount = Bitcount_Grid_Double({
  weight: "400",
  variable: "--font-bitcount",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Systems Notebook",
    template: "%s | The Systems Notebook",
  },
  description:
    "An interactive engineering laboratory to explore, build and understand scalable systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${caveat.variable} ${bitcount.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <div className="notebook-shell">
            <div className="notebook-binding" aria-hidden="true" />
            <div className="notebook-content">
              <Header />
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
