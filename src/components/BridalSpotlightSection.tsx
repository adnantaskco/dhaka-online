import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";

export function BridalSpotlightSection() {
  return (
    <section
      id="lifes-highlights"
      className="py-12"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[24px] bg-[#FAF5EF] border border-[#EFE6DA]">
          <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-12">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E61938]">
              Flagship Atelier
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#141416] leading-tight">
              Bridal &amp; Events,{" "}
              <span className="font-serif italic font-normal text-[#8E5B3E]">
                tailored to you.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#574E45]">
              Every gown in our Wedding &amp; Events edit includes complimentary
              made-to-measure sizing, transparent production timelines, and real
              buyer fit scores so you order with total confidence.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E9DCCB] py-4">
              <div>
                <p className="text-xl font-extrabold text-[#141416]">$0</p>
                <p className="text-[11px] text-[#6E6359]">Custom sizing fee</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-[#141416]">94%</p>
                <p className="text-[11px] text-[#6E6359]">
                  Zero-alteration satisfaction
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products/aurora-lace-bridal"
                className="inline-flex items-center gap-2 rounded-full bg-[#141416] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E61938]"
              >
                Preview Aurora Gown
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/category/wedding"
                className="rounded-full border border-[#CBBBA8] px-5 py-3 text-sm font-semibold text-[#141416] transition hover:bg-white"
              >
                View Occasion Edit
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-7 min-h-[340px] lg:min-h-[460px]">
            <Image
              src="/images/banner-wedding.jpg"
              alt="Modern bridal gown and champagne satin bridesmaid dress"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
