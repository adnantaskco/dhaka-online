import Link from "next/link";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141416]">
      <Header />
      <main className="flex-1">
        <Container className="py-24 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            We can&apos;t find that product
          </h1>
          <p className="mt-2 text-sm text-[#63636B]">
            It may have been removed, or the link is wrong.
          </p>
          <Link
            href="/category/all"
            className="mt-6 inline-block rounded-[2px] bg-[#141416] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D91F26]"
          >
            Browse products
          </Link>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
