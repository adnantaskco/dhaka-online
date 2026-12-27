import { Star } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { Container } from "./Container";
import { Rail } from "./Rail";

const COMMUNITY_REVIEWS = [
  {
    quote:
      "Finally an online store where the size finder actually matches reality. My satin dress fit like it was hemmed for me.",
    name: "Hannah R.",
    location: "Austin, TX",
    tag: "Fit: True to Size",
    item: "Lumière Satin Maxi Dress",
  },
  {
    quote:
      "Seeing the exact shipping fee and estimated delivery date upfront made checkout effortless—and the brass chandelier arrived two days early.",
    name: "Daniel P.",
    location: "Chicago, IL",
    tag: "Verified Lighting Buyer",
    item: "Sora Globe Chandelier",
  },
  {
    quote:
      "Ordered custom sizing for my sister's wedding gown and zero alterations were needed. Clean packaging and gorgeous lace detail.",
    name: "Claire T.",
    location: "Toronto, CA",
    tag: "Custom Tailored Order",
    item: "Aurora Lace Wedding Gown",
  },
];

/** More cards from the reviews on the products, one per customer. */
const PRODUCT_REVIEWS = PRODUCTS.flatMap((product) =>
  product.reviews.map((review) => ({
    quote: review.comment,
    name: review.author,
    location: review.location,
    tag: review.fit,
    item: product.name,
  }))
);

const REVIEWS = [...COMMUNITY_REVIEWS, ...PRODUCT_REVIEWS]
  .filter((rev, i, all) => all.findIndex((r) => r.name === rev.name) === i)
  .slice(0, 9);

export function ReviewsSection() {
  return (
    <section
      aria-label="Customer Reviews"
      className="border-t border-[#E8E8EC] bg-[#FAFAFC] py-16"
    >
      <Container>
        <Rail
          label="reviews"
          headerClassName="mb-8 flex flex-wrap items-end justify-between gap-4"
          heading={
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              Customer Reviews
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
              What Our Customers Say
            </h2>
          </div>
          }
          actions={
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#141416]">
            <div className="flex text-[#F59E0B]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>4.8 out of 5 average rating</span>
          </div>
          }
        >
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="flex w-[85%] shrink-0 snap-start flex-col justify-between sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] rounded-2xl border border-[#E8E8EC] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex text-[#F59E0B]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#0F766E]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#0F766E]">
                    {rev.tag}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#32323A]">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#F0F0F3] pt-3.5 flex items-center justify-between text-xs">
                <span className="font-bold text-[#141416]">
                  {rev.name}{" "}
                  <span className="font-normal text-[#868690]">
                    · {rev.location}
                  </span>
                </span>
                <span className="text-[#63636B] truncate max-w-[140px]">
                  {rev.item}
                </span>
              </div>
            </div>
          ))}
        </Rail>
      </Container>
    </section>
  );
}
