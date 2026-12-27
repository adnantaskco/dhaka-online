import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";

/** Change the picture, its description and where it leads here. */
const BANNER = {
  image: "/images/singlebanner.jpg",
  alt: "Shop the Wedding & Occasion collection",
  href: "/category/Electronics",
};

export function SingleSection() {
  return (
    <section id="lifes-highlights" className="py-8">
      <Container>
        <Link
          href={BANNER.href}
          className="group relative block aspect-video overflow-hidden bg-[#ECEAE6] sm:aspect-[21/9]"
        >
          <Image
            src={BANNER.image}
            alt={BANNER.alt}
            fill
            sizes="(max-width: 1440px) 100vw, 1376px"
            className="object-cover object-[50%_35%] transition duration-700 ease-out group-hover:scale-[1.02]"
          />
        </Link>
      </Container>
    </section>
  );
}
