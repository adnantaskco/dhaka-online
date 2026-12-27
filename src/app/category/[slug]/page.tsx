import { Suspense } from "react";
import { ALL_CATEGORY_SLUGS, getCategoryConfig } from "@/data/catalog";
import { CategoryListingClient } from "@/components/CategoryListingClient";
import { CategorySkeleton } from "@/components/CategorySkeleton";
import { Header } from "@/components/Header";

export function generateStaticParams() {
  return ALL_CATEGORY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getCategoryConfig(slug);
  return {
    title: `${config.title} | Dhaka Online`,
    description: config.description,
  };
}

async function CategoryPageContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; q?: string }>;
}) {
  const { slug } = await params;
  const { sub, q } = await searchParams;

  return (
    <CategoryListingClient
      // Filters are state, so a link to another ?sub= or ?q= must start fresh
      key={JSON.stringify([slug, sub, q])}
      slug={slug}
      initialSub={typeof sub === "string" ? sub : undefined}
      initialQuery={typeof q === "string" ? q : undefined}
    />
  );
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; q?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <CategorySkeleton />
        </>
      }
    >
      <CategoryPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
