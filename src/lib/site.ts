import type { Metadata } from "next";

export const siteUrl = "https://www.tenorq.com";

export const linkedInUrl = "https://www.linkedin.com/company/145247540/";

type PostalAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: "IN";
};

export const office = {
  label: "Office",
  text: "Office No 7, Bootstart, Clover Hills Plaza, Kondhwa, Pune, Maharashtra 411048, India.",
  address: {
    streetAddress: "Office No 7, Bootstart, Clover Hills Plaza, Kondhwa",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411048",
    addressCountry: "IN",
  } satisfies PostalAddress,
};

export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Tenorq, a Pune fintech. White-label UPI merchant platform for financial institutions in India.",
  type: "image/png",
} as const;

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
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
}
