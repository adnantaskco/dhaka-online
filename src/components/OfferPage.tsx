import { Offer } from "@/data/offers";
import { Container } from "./Container";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OfferBanner } from "./OfferBanner";
import { OfferProducts } from "./OfferProducts";

/** Banner on top, the offer's products below. */
export function OfferPage({ offer, slug }: { offer: Offer; slug: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141416]">
      <Header activeSlug={slug} />
      <main className="flex-1 pb-16 pt-4">
        <Container>
          <OfferBanner offer={offer} />
          <OfferProducts
            products={offer.products}
            showFlashProgress={offer.isFlash}
          />
        </Container>
      </main>
      <Footer />
    </div>
  );
}
