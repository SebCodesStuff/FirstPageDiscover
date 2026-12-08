import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site, useLegal } from "@/lib/brand-content";
import discoverFavicon from "../assets/favicon.ico";
import legalFavicon from "../assets/favicon-legal.webp";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s – ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: useLegal
      ? { url: legalFavicon.src, type: "image/webp" }
      : { url: discoverFavicon.src },
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
