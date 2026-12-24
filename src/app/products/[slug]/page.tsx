import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProduct,
  getRelatedProducts,
  getSuggestedProducts,
} from "@/data/catalog";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductDetailSkeleton } from "@/components/ProductDetailSkeleton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return { title: "Product not found | Dhaka Online" };
  return {
    title: `${product.name} | Dhaka Online`,
    description: product.description,
  };
}

async function ProductDetails({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 6);
  const suggestions = getSuggestedProducts([product, ...related], 6);

  return (
    <ProductDetailClient
      key={product.id}
      product={product}
      related={related}
      suggestions={suggestions}
    />
  );
}

// params is passed on without awaiting it, so every product link can share one
// prefetched shell and navigation is instant.
export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141416]">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<ProductDetailSkeleton />}>
          <ProductDetails params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
