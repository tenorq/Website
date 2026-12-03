import type { Metadata } from "next";

export const siteUrl = "https://www.tenorq.com";

export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Tenorq, a Pune fintech. White-label UPI merchant platform for co-operative banks in India.",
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
