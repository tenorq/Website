import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.tenorq.com";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tenorq",
  legalName: "Tenorq Solutions Pvt Ltd",
  url: siteUrl,
  email: "hello@tenorq.com",
  sameAs: ["https://www.linkedin.com/company/tenorq/"],
};

export const metadata: Metadata = {
  title: "Tenorq | Technology for modern financial systems",
  description: "Tenorq builds modern software for financial institutions and businesses, connecting complex operations with simpler digital experiences.",
  authors: [{ name: "Tenorq Solutions Pvt Ltd", url: siteUrl }],
  creator: "Tenorq Solutions Pvt Ltd",
  publisher: "Tenorq Solutions Pvt Ltd",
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
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
