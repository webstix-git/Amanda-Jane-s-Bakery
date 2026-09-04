import type { Metadata } from "next";
import { site } from "@/lib/site";

export function canonicalUrl(path = "/") {
  if (path === "/") return `${site.url}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized}`;
}

type PageMetaOptions = {
  path: string;
  title?: string;
  description: string;
  index?: boolean;
};

export function pageMetadata({
  path,
  title,
  description,
  index = true,
}: PageMetaOptions): Metadata {
  const url = canonicalUrl(path);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      description,
      ...(title ? { title } : {}),
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
