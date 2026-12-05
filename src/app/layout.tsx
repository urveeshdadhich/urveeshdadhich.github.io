import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import MinimalLayout from "@/components/layout/MinimalLayout";
import { Analytics } from "@vercel/analytics/next";

const portfolioSans = localFont({src:"./fonts/FigtreeVariable.woff2", variable:"--font-portfolio",weight:"300 900",display:"swap"});
const manrope = localFont({src:"./fonts/ManropeVariable.woff2",variable:"--font-manrope",weight:"200 800",display:"swap"});
const devanagari = localFont({src:"./fonts/NotoSansDevanagari.woff2",variable:"--font-devanagari",display:"swap"});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urveeshdadhich.github.io"),
  title: "Urveesh Dadhich · Software & AI engineer",
  description:
    "Software & AI engineer. I build LLM-powered developer tools, full-stack web applications, and reliable systems.",
  openGraph: {
    title: "Urveesh Dadhich · Software & AI engineer",
    description:
      "Software & AI engineer. I build LLM-powered developer tools, full-stack web applications, and reliable systems.",
    type: "website",
    url: "https://urveeshdadhich.github.io",
    siteName: "Urveesh Dadhich",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urveesh Dadhich · Software & AI engineer",
    description:
      "Software & AI engineer. I build LLM-powered developer tools, full-stack web applications, and reliable systems.",
  },
};

export const viewport = {
  themeColor: "#faf8f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${portfolioSans.variable} ${manrope.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <head>{/* Fonts are bundled locally to avoid external requests. */}</head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          themes={["light","blueprint","dark"]}
          defaultTheme="light"
          enableSystem={false}
        >
          <MinimalLayout>{children}</MinimalLayout>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
