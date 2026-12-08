import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/shared/LegalPage";
import { footerLegal, sitePages } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

const description =
  "Browse all pages on Amanda Jane's Bakery in St. Joseph, Michigan.";

export const metadata: Metadata = pageMetadata({
  path: "/sitemap",
  title: "Sitemap",
  description,
});

export default function SitemapPage() {
  return (
    <LegalPage
      path="/sitemap"
      description={description}
      crumb="Sitemap"
      title="Sitemap"
      lede="Every page on the site, in one place."
    >
      <h2>Main Pages</h2>
      <ul className="legal-links">
        {sitePages
          .filter((page) => !footerLegal.some((legal) => legal.href === page.href))
          .map((page) => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
      </ul>

      <h2>Policies &amp; Resources</h2>
      <ul className="legal-links">
        {footerLegal.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link>
          </li>
        ))}
      </ul>

    </LegalPage>
  );
}
