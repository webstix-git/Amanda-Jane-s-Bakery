import type { ReactNode } from "react";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { webPageGraph } from "@/lib/schema";

type LegalPageProps = {
  crumb: string;
  title: ReactNode;
  lede: string;
  children: ReactNode;
  compactTitle?: boolean;
  path: string;
  description: string;
};

export function LegalPage({
  crumb,
  title,
  lede,
  children,
  compactTitle,
  path,
  description,
}: LegalPageProps) {
  return (
    <>
      <JsonLd
        data={webPageGraph({
          path,
          title: crumb,
          description,
          crumb,
        })}
      />
      <PageHero
        crumb={crumb}
        title={title}
        lede={lede}
        compactTitle={compactTitle}
      />
      <section className="cream-section">
        <div className="legal-page">{children}</div>
      </section>
    </>
  );
}
