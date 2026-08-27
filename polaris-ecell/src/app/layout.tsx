import type { Metadata, Viewport } from "next";
import { Geist_Mono, Outfit, Syne } from "next/font/google";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Providers } from "@/components/providers";
import { site } from "@/lib/data";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ecell.polariscampus.com"),
  title: {
    default: `${site.name} · ${site.college}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "E-Cell",
    "Polaris School of Technology",
    "entrepreneurship",
    "startups",
    "Bengaluru",
    "Gen Z",
  ],
  icons: {
    icon: "/images/ecell-logo.jpeg",
    apple: "/images/ecell-logo.jpeg",
  },
  openGraph: {
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/ecell-logo.jpeg", width: 1200, height: 1200 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-ink font-sans text-paper">
        <Providers>
          <Nav />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
