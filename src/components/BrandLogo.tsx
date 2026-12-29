import Image from "next/image";

const SIZES = {
  md: { mark: "h-9", word: "h-[19px]" },
  lg: {
    mark: "h-9 sm:h-[46px]",
    word: "h-[18px] min-[375px]:h-5 sm:h-[25px]",
  },
};

/** The logo in one line for headers: the bag, then the name. White backgrounds only. */
export function BrandLogo({ size = "md" }: { size?: keyof typeof SIZES }) {
  const { mark, word } = SIZES[size];

  return (
    <span className="inline-flex shrink-0 select-none items-center gap-2">
      <Image
        src="/images/brand/mark.png"
        alt=""
        width={644}
        height={529}
        sizes="64px"
        loading="eager"
        className={`w-auto max-w-none ${mark}`}
      />
      <Image
        src="/images/brand/wordmark.png"
        alt="OnlineDhaka"
        width={1362}
        height={208}
        sizes="200px"
        loading="eager"
        className={`w-auto max-w-none ${word}`}
      />
    </span>
  );
}

/** The whole logo with its tagline, on white so it also works on navy. */
export function BrandLogoFull() {
  return (
    <span className="inline-block rounded-md bg-white px-4 py-3">
      <Image
        src="/images/brand/logo-full.png"
        alt="OnlineDhaka: Shop Smart, Live Better"
        width={1366}
        height={823}
        sizes="200px"
        className="h-auto w-[176px]"
      />
    </span>
  );
}
