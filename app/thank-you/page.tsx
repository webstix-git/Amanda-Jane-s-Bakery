import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { webPageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const description =
  "We received your message at Amanda Jane's Bakery and will be in touch within two business days.";

export const metadata: Metadata = pageMetadata({
  path: "/thank-you",
  title: "Thank You",
  description,
  index: false,
});

export default function ThankYouPage() {
  return (
    <>
      <JsonLd
        data={webPageGraph({
          path: "/thank-you",
          title: "Thank You",
          description,
          crumb: "Thank You",
        })}
      />
      <PageHero
        crumb="Thank You"
        title="Thank You"
        lede="We received your message."
      />

      <section className="cream-section">
        <div className="thank-you">
          <h2>We&rsquo;ll be in touch within two business days.</h2>
          <p className="ink-p">
            Thank you for reaching out to {site.name}. We review every inquiry
            by hand and will follow up by phone or email with next steps. If
            your event is sooner than two weeks away, call us at{" "}
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
          </p>
          <div className="btn-row">
            <Link href="/" className="btn-gold">
              Back to the bakery
            </Link>
            <Link href="/menu" className="btn-outline on-cream">
              View the menu
            </Link>
            <Link href="/catering#order" className="btn-outline on-cream">
              Custom orders
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
