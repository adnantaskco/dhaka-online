import { Star } from "lucide-react";
import { Container } from "./Container";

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

export function ReviewsSection() {
  return (
    <section
      aria-label="Customer Reviews"
      className="border-t border-[#E8E8EC] bg-[#FAFAFC] py-16"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              Social Proof &amp; Fit Confidence
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
              Loved by Global Shoppers
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#141416]">
            <div className="flex text-[#F59E0B]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>4.8 / 5.0 average across featured edit</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMMUNITY_REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="flex flex-col justify-between rounded-2xl border border-[#E8E8EC] bg-white p-6"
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
        </div>
      </Container>
    </section>
  );
}
