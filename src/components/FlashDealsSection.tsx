import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";
import { FLASH_SALE } from "@/data/offers";
import { Container } from "./Container";
import { FlashCountdown } from "./FlashCountdown";
import { ProductRail } from "./ProductRail";

export function FlashDealsSection() {
  return (
    <section
      id="flash-deals"
      className="scroll-mt-28 bg-[#FAFAFC] border-y border-[#E8E8EC] py-12"
    >
      <Container>
        {/* Six whole cards from lg up; below that, negative margins let cards run to the screen edge */}
        <ProductRail
          products={FLASH_SALE.products.slice(0, 20)}
          label="flash deals"
          showFlashProgress
          headerClassName="flex flex-wrap items-end justify-between gap-4 mb-7"
          railClassName="-mx-4 scroll-px-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
          cardClassName="w-[40vw] max-w-[180px] sm:w-[180px] lg:w-[calc((100%-5rem)/6)] lg:max-w-none"
          heading={
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E61938]">
                <span className="h-2 w-2 rounded-full bg-[#E61938] animate-pulse" />
                <span>Limited-Time Offers</span>
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
                Today&apos;s Flash Deals
              </h2>
            </div>
          }
          actions={
            <>
              <div className="inline-flex items-center gap-3 rounded-full border border-[#E8E8EC] bg-white px-4 py-2 shadow-xs">
                <Clock className="h-4 w-4 text-[#E61938]" />
                <span className="text-xs font-medium text-[#63636B]">Ends in</span>
                <FlashCountdown
                  className="text-xs font-bold text-[#141416]"
                  boxClassName="rounded bg-[#141416] px-1.5 py-0.5 text-white"
                  lastBoxClassName="rounded bg-[#E61938] px-1.5 py-0.5 text-white"
                />
              </div>

              <Link
                href="/flash-sale"
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#141416] hover:text-[#D91F26]"
              >
                View all <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </>
          }
        />
      </Container>
    </section>
  );
}
