import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { linkedInUrl, office, ogImage, siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Tenorq | Technology for modern financial systems";
const description =
  "Tenorq builds modern software for financial institutions and businesses, connecting complex operations with simpler digital experiences.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Tenorq",
      legalName: "Tenorq Solutions Pvt Ltd",
      alternateName: "Tenorq Solutions Pvt Ltd",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 384,
        height: 384,
      },
      email: "hello@tenorq.com",
      foundingDate: "2026-11-30",
      address: {
        "@type": "PostalAddress",
        ...office.address,
      },
      sameAs: [linkedInUrl, "https://x.com/tenorqhq"],
    },
    {
      "@type": "WebSite",
      name: "Tenorq",
      url: siteUrl,
      publisher: {
        "@type": "Organization",
        name: "Tenorq",
        url: siteUrl,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Tenorq Solutions Pvt Ltd", url: siteUrl }],
  creator: "Tenorq Solutions Pvt Ltd",
  publisher: "Tenorq Solutions Pvt Ltd",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Tenorq",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@tenorqhq",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
