const lightPng = new URL("../assets/deckrite-rv-logo.png", import.meta.url).href;
const blackPng = new URL("../assets/deckrite-rv-logo-black.png", import.meta.url).href;

/** Black wordmark for the white header. White wordmark for the navy footer. */
const VARIANTS = {
  nav: { src: blackPng, wrap: "", img: "h-16 sm:h-[4.5rem] lg:h-20" },
  footer: { src: lightPng, wrap: "", img: "h-16 md:h-24" },
  inline: { src: blackPng, wrap: "", img: "h-8" },
} as const;

export default function Logo({ variant = "nav", className = "" }: { variant?: keyof typeof VARIANTS; className?: string }) {
  const v = VARIANTS[variant];
  return (
    <span className={`inline-flex items-center ${v.wrap} ${className}`}>
      <img src={v.src} alt="DeckRite RV" width={2172} height={724} draggable={false} className={`block w-auto select-none ${v.img}`} />
    </span>
  );
}
