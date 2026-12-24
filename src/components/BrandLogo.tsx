interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const WORD_SIZE = {
  sm: "text-[18px]",
  md: "text-[21px]",
  lg: "text-[20px] min-[375px]:text-[23px] sm:text-[27px]",
};

/** Dhaka Online: a Mughal archway that doubles as a shop door. Keep in step with src/app/icon.svg. */
export function BrandLogo({ variant = "dark", size = "md" }: BrandLogoProps) {
  const light = variant === "light";

  return (
    <span
      role="img"
      aria-label="Dhaka Online"
      className={`inline-flex shrink-0 select-none items-center gap-[0.36em] whitespace-nowrap font-extrabold leading-none tracking-[-0.035em] ${
        WORD_SIZE[size]
      } ${light ? "text-white" : "text-[#141416]"}`}
    >
      <svg viewBox="0 0 32 32" className="h-[1.42em] w-[1.42em]" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#D91F26" />
        <path
          d="M7.5 32V16C7.5 11 12.5 10.5 16 4.5C19.5 10.5 24.5 11 24.5 16V32Z"
          fill="#fff"
        />
        <path
          d="M12 32V19.5C12 16.5 14.3 16 16 12.8C17.7 16 20 16.5 20 19.5V32Z"
          fill="#D91F26"
        />
      </svg>
      <span>
        Dhaka{" "}
        <span className={light ? "text-[#FF5A60]" : "text-[#D91F26]"}>
          Online
        </span>
      </span>
    </span>
  );
}
