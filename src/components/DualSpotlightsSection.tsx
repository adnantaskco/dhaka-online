import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";

export function DualSpotlightsSection() {
  return (
    <section
      aria-label="Featured Collections"
      className="pb-14"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="group relative lg:col-span-7 overflow-hidden rounded-[22px] min-h-[340px] sm:min-h-[380px] bg-[#1C1B19]">
            <Image
              src="/images/banner-lighting.jpg"
              alt="Architectural brushed-brass globe chandelier lighting"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Signature Heritage Category
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                Lights &amp; Architectural Living
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/80">
                Direct-from-studio brass fixtures, frosted glass orbs, and
                cordless lamps built for warm modern interiors.
              </p>
              <Link
                href="/category/lighting"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141416] transition hover:bg-[#E61938] hover:text-white"
              >
                Shop Lighting &amp; Home <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="group relative lg:col-span-5 overflow-hidden rounded-[22px] min-h-[340px] sm:min-h-[380px] bg-[#1C1B19]">
            <Image
              src="/images/banner-party.jpg"
              alt="Evening cocktail and celebration fashion"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF8C9B]">
                Festive &amp; Evening
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                Dress for Every Celebration
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Statement slip dresses, sharp wool overshirts, and evening heels
                delivered before the event.
              </p>
              <Link
                href="/category/women"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141416] transition hover:bg-[#E61938] hover:text-white"
              >
                Explore Evening Edit <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
