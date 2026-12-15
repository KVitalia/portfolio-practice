import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { WorkCase } from "@/components/sections/WorkCase";
import {
  getPublishedWork,
  getPublishedWorkSlugs,
  getPublishedWorks,
  getPreviewWork,
} from "@/lib/work";

export async function generateStaticParams() {
  const slugs = await getPublishedWorkSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getPublishedWork(slug);

  if (!work) return {};

  const title = `${work.title} — Vitalia Kumeska`;

  return {
    title,
    description: work.shortDescription,
    openGraph: {
      title,
      description: work.shortDescription,
      images: [work.ogImage],
    },
  };
}

function CaseFallback() {
  return (
    <section className="w-full px-6 md:px-8">
      <div className="mx-auto w-full max-w-page">
        <p className="text-body text-ink-muted">Loading case…</p>
      </div>
    </section>
  );
}

async function WorkCaseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { isEnabled: isPreview } = await draftMode();
  const work = isPreview ? await getPreviewWork(slug) : await getPublishedWork(slug);

  if (!work) notFound();

  const allWorks = await getPublishedWorks();
  const otherWorks = allWorks.filter((item) => item.slug !== slug);

  return <WorkCase work={work} otherWorks={otherWorks} isPreview={isPreview} />;
}

export default function WorkCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseFallback />}>
      <WorkCaseContent params={params} />
    </Suspense>
  );
}
