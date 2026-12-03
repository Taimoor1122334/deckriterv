import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight, Broom, Drop, FilePdf, FileText, Footprints, Headset,
  Ruler, ShieldCheck, Stack, SunHorizon, Swatches, Tire,
} from "@phosphor-icons/react";
import { chartSwatch } from "../assets/chartSwatches";
import { photos } from "../assets/photos";
import { Btn, Reveal, SplitText } from "../components/anim";
import CtaSection from "../components/CtaSection";
import CareSheetLink from "../components/CareSheetLink";
import SpecSheetLink from "../components/SpecSheetLink";
import { useHeroCrowding } from "../lib/useHeroCrowding";
import { contactLink } from "../data/site";
import { useDocumentTitle } from "../lib/utils";

const IMG = {
  hero: photos.shieldInterior,
  interior: photos.interiorLiving,
  garage: photos.shieldInterior,
  ramp: photos.plankRamp,
};
const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { hideHint, hidePanel } = useHeroCrowding(ref, contentRef, hintRef, panelRef);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  return (
    <section ref={ref} className="relative min-h-[max(100svh,680px)] overflow-hidden bg-ink">
      <motion.div style={{ scale }} className="absolute inset-0">
        <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.6, ease }} className="block h-full w-full">
          <img src={IMG.hero} alt="Shield RV diamond-plate flooring inside a modern trailer" className="h-full w-full origin-bottom scale-[1.42] object-cover object-bottom" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink from-0% via-ink/80 via-[28%] to-transparent to-[62%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

      <div ref={contentRef} className="relative z-10 mx-auto flex min-h-[inherit] site flex-col justify-center pb-16 pt-36 md:pb-32 md:pt-48 lg:pb-36 lg:pt-56">
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-6 text-sm font-semibold tracking-wide text-brand-light">
          Premium OEM Flooring Solutions
        </motion.p>
        <h1 className="max-w-[18ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
          <SplitText text="RV Flooring." delay={0.7} /><br />
          <SplitText text="Rugged by Nature." delay={0.9} className="text-white/90" /><br />
          <SplitText text="Refined by Design." delay={1.1} className="italic font-serif font-normal text-brand-light" />
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
          Innovative vinyl flooring solutions engineered for RV manufacturers. From rugged toy hauler garages and ramps to sophisticated living spaces, DeckRite RV delivers performance, durability and distinctive design.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4">
          <Btn {...contactLink("oem")}>OEM Inquiry</Btn><Btn variant="ghost" scrollTo="spaces">Explore Products</Btn>
        </motion.div>
      </div>

      <motion.div ref={panelRef} style={{ visibility: hidePanel ? "hidden" : "visible" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        className="absolute bottom-0 right-0 z-0 hidden border-l border-t border-white/10 bg-ink/60 backdrop-blur-md md:flex">
        {[["3", "RV flooring families"], ["8", "ULTRA woven patterns"], ["2", "ULTRA backing options"]].map(([n, l]) => (
          <div key={l} className="border-r border-white/10 px-8 py-6 last:border-0">
            <div className="text-3xl font-bold text-white">{n}</div><div className="mt-1 text-xs uppercase tracking-wider text-white/50">{l}</div>
          </div>
        ))}
      </motion.div>
      <div ref={hintRef} style={{ visibility: hideHint ? "hidden" : "visible" }} className="absolute bottom-8 left-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50 md:left-1/2 md:-translate-x-1/2">
        <div className="relative h-10 w-px overflow-hidden bg-white/20"><motion.span animate={{ y: [-40, 40] }} transition={{ repeat: Infinity, duration: 1.6 }} className="absolute h-4 w-px bg-brand" /></div>Scroll
      </div>
    </section>
  );
}

const spaces = [
  { n: "01", title: "RV Interiors", link: "Explore ULTRA Woven PVC", to: "/application/interiors", img: IMG.interior, pos: "center center", desc: "ULTRA woven PVC brings luxurious patterns, feet-friendly comfort and a touch of elegance to RV living spaces." },
  { n: "02", title: "Toy Hauler Garages", link: "Explore Shield RV", to: "/application/sport-utility", img: IMG.garage, pos: "center 48%", desc: "Shield RV is engineered for tougher environments, including toy hauler garages, enclosed and cargo trailers, and small and micro campers." },
  { n: "03", title: "Ramps", link: "Explore DeckRite Plank", to: "/application/ramp-deck", img: IMG.ramp, pos: "78% 62%", desc: "DeckRite Plank pairs a realistic wood look with slip resistance and durability for toy hauler ramps." },
];

function Spaces() {
  const [active, setActive] = useState(0);
  return (
    <section id="spaces" className="bg-paper py-28">
      <div className="mx-auto site">
        <div className="mb-7 grid items-end gap-5 md:mb-8 md:grid-cols-2">
          <div>
            <Reveal><p className="mb-4 text-sm font-semibold tracking-wide text-brand">Applications</p></Reveal>
            <h2 className="text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl lg:text-5xl">
              <SplitText text="The right flooring" /><br /><SplitText text="for every space." delay={0.2} className="font-serif italic font-normal" />
            </h2>
          </div>
          <Reveal delay={0.2}><p className="max-w-md text-ink/60 md:ml-auto">DeckRite RV offers flooring options for living areas, toy hauler garages, enclosed trailers and ramps.</p></Reveal>
        </div>
        <div className="flex h-auto flex-col gap-3 md:h-[580px] md:flex-row xl:h-[70vh] 2xl:h-[76vh]">
          {spaces.map((s, i) => (
            <motion.div key={s.title} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} layout
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              className={`group relative h-[420px] overflow-hidden md:h-full xl:h-full transition-[flex] duration-700 ease-out ${active === i ? "md:flex-[2.4]" : "md:flex-1"}`}>
              <Link to={s.to} onFocus={() => setActive(i)} className="absolute inset-0 z-10" aria-label={s.title} />
              <img src={s.img} alt={s.title} style={{ objectPosition: s.pos }} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute left-6 top-6 font-mono text-sm text-white/70">{s.n} / 03</div>
              <div className="absolute inset-x-0 bottom-0 p-8">
                <h3 className="text-2xl font-bold text-white md:text-3xl">{s.title}</h3>
                <div className={`grid transition-all duration-700 ${active === i ? "md:grid-rows-[1fr] md:opacity-100" : "md:grid-rows-[0fr] md:opacity-0"} [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100`}>
                  <p className="overflow-hidden pt-3 text-white/70 max-w-md">{s.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 border-b border-white/70 pb-1 text-sm font-semibold text-white">{s.link} →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  {
    name: "Tan Jute", code: "ULTRA WOVEN", zone: "DeckRite ULTRA Woven PVC", img: chartSwatch.juteTan, thumb: chartSwatch.juteTan, tint: "#a8957c",
    desc: "DeckRite ULTRA woven PVC pairs luxurious patterns with feet-friendly comfort for RV interiors. Choose 5 mm foam backing or ULTRA-FB with 80 g non-woven polyester backing.",
    specs: [
      { icon: Stack, label: "Construction", value: "Woven PVC" },
      { icon: Drop, label: "Backing options", value: "5 mm / 80 g" },
      { icon: Swatches, label: "Colors & patterns", value: "8 options" },
    ],
    to: "/application/interiors",
  },
  {
    name: "Gray Plank", code: "DECKRITE PLANK", zone: "DeckRite Plank", img: chartSwatch.grayPlank, thumb: chartSwatch.grayPlank, tint: "#8a8578",
    desc: "A realistic wood-look surface for toy hauler ramps, with slip resistance and durability. Available in Gray or Brown, its 80 mil virgin PVC is laminated to an 80 g non-woven polyester backing.",
    specs: [
      { icon: Ruler, label: "Thickness", value: "80 mil" },
      { icon: SunHorizon, label: "Best for", value: "Ramps" },
      { icon: Footprints, label: "Surface", value: "Slip resistant" },
    ],
    to: "/application/ramp-deck",
    specSheet: "plank" as const,
  },
  {
    name: "Raised Black Coin", code: "SHIELD RV", zone: "Shield RV · Raised Coin", img: chartSwatch.blackRaisedCoin, thumb: chartSwatch.blackRaisedCoin, tint: "#26272a",
    desc: "Shield RV is engineered for toy hauler garages, enclosed and cargo trailers, and small or micro campers. Choose Diamond or Raised Coin embossing. Virgin PVC with polymeric plasticizers provides long-term flexibility; non-woven polyester backing adds dimensional stability.",
    specs: [
      { icon: Ruler, label: "Diamond / coin", value: "3 mm / 2.15 mm" },
      { icon: Tire, label: "Applications", value: "Garages & trailers" },
      { icon: ShieldCheck, label: "Construction", value: "Virgin PVC" },
    ],
    to: "/application/sport-utility",
    specSheet: "shield" as const,
    careSheet: true,
  },
];

type Finish = (typeof products)[number];

function FinishFacts({ item, on = "ink" }: { item: Finish; on?: "ink" | "paper" }) {
  const light = on === "paper";
  return (
    <>
      <p className={`mt-3 text-sm leading-relaxed ${light ? "text-ink/70" : "max-w-3xl text-white/60 md:text-base"}`}>{item.desc}</p>
      <div className={`mt-5 grid grid-cols-3 gap-px overflow-hidden ${light ? "bg-ink/10" : "bg-white/10"}`}>
        {item.specs.map((s) => (
          <div key={s.label} className={`p-3 ${light ? "bg-paper" : "bg-ink"}`}>
            <s.icon size={20} weight="duotone" className={light ? "text-brand" : "text-brand-light"} />
            <div className="mt-2 text-xs font-semibold md:text-sm">{s.value}</div>
            <div className={`mt-1 text-[10px] uppercase tracking-wider ${light ? "text-ink/45" : "text-white/40"}`}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link to={item.to} className="group relative inline-flex items-center gap-3 overflow-hidden bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white">
          <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
          <span className="relative">View Color Options</span>
          <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
        <Link {...contactLink("oem")} className={`group inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold uppercase tracking-wide ${light ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"}`}>
          OEM inquiry <ArrowUpRight size={18} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        {"specSheet" in item && item.specSheet && (
          <SpecSheetLink id={item.specSheet} className={`inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold uppercase tracking-wide ${light ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"}`}>
            <FilePdf size={18} weight="duotone" /> Spec sheet
          </SpecSheetLink>
        )}
        {"careSheet" in item && item.careSheet && (
          <CareSheetLink className={`inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold uppercase tracking-wide ${light ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"}`}>
            <Broom size={18} weight="duotone" /> Care sheet
          </CareSheetLink>
        )}
      </div>
    </>
  );
}

function Products() {
  const [active, setActive] = useState(0);
  const p = products[active];
  return (
    <section className="relative overflow-x-hidden bg-ink py-20 text-white md:py-28">
      <div className="grain absolute inset-0" />
      <div className="relative mx-auto site">
        <div className="mb-10 max-w-2xl">
          <Reveal><p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-brand-light"><Swatches size={18} weight="duotone" /> Design & Color Options</p></Reveal>
          <h2 className="text-3xl font-extrabold leading-none tracking-tight md:text-4xl lg:text-5xl">
            <SplitText text="See the texture." /><br /><SplitText text="Find your finish." delay={0.2} className="font-serif italic font-normal text-brand-light" />
          </h2>
          <Reveal delay={0.2}><p className="mt-4 text-sm text-white/60 md:text-base">Three flooring families, each shown as the material looks.</p></Reveal>
        </div>

        <div className="grid gap-8 md:hidden">
          {products.map((t) => (
            <article key={t.code} className="bg-paper p-5 text-ink">
              <div className="aspect-[4/3] overflow-hidden bg-white ring-1 ring-ink/10">
                <img src={t.img} alt={`${t.name} flooring sample`} className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 text-2xl font-bold">{t.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/45">{t.zone}</p>
              <FinishFacts item={t} on="paper" />
            </article>
          ))}
        </div>

        <div className="hidden md:block">
          <div className="grid gap-8 bg-paper p-8 text-ink md:grid-cols-3 md:p-10">
            {products.map((t, i) => (
              <button key={t.code} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className="group text-left">
                <div className={`relative aspect-square overflow-hidden bg-white ${active === i ? "ring-2 ring-brand" : "ring-1 ring-ink/10"}`}>
                  <img src={t.img} alt={`${t.name} flooring sample`} className="h-full w-full object-cover" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wide">{t.name}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/45">{t.zone}</div>
                  </div>
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${active === i ? "bg-brand" : "bg-ink/15"}`} />
                </div>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={p.code} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="mt-8">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
                <Stack size={16} weight="duotone" className="text-brand-light" /> {p.zone}
              </div>
              <h3 className="mt-2 text-3xl font-bold md:text-4xl">{p.name}</h3>
              <FinishFacts item={p} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
const Icon = {
  design: <Swatches size={30} weight="duotone" />,
  doc: <FileText size={30} weight="duotone" />,
  chat: <Headset size={30} weight="duotone" />,
};

function Lineup() {
  const items = [
    { icon: Icon.design, t: "Design & Color Options", d: "Choose ULTRA woven patterns, Shield RV embossing designs, or DeckRite Plank in Gray or Brown.", l: "Explore Colors", to: "/application/interiors" },
    { icon: Icon.doc, t: "Product Construction", d: "Compare ULTRA foam and polyester backings with the durable vinyl construction of Shield RV and DeckRite Plank.", l: "View Product Details", to: "/application/sport-utility" },
    { icon: Icon.chat, t: "FAQs & Warranty", d: "Find answers about maintenance, installation and applications, plus DeckRite RV warranty information.", l: "Explore FAQs & Warranty", to: "/faqs" },
  ];
  return (
    <section className="bg-paper py-28">
      <div className="mx-auto site">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-3xl font-extrabold leading-none tracking-tight text-ink md:text-4xl lg:text-5xl">
            <SplitText text="Rugged. Functional." /><br /><SplitText text="Made for RVs." delay={0.2} className="font-serif italic font-normal" />
          </h2>
          <Reveal><p className="max-w-sm text-ink/60">DeckRite RV products combine practical performance with comfort and contemporary style for a range of RV applications.</p></Reveal>
        </div>
        <div className="grid border-t border-ink/10 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.12}>
              <Link to={it.to} className="group relative block h-full overflow-hidden border-b border-ink/10 p-10 md:border-b-0 md:border-r md:last:border-r-0">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-out group-hover:scale-y-100" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/10 to-brand/0 text-brand ring-1 ring-brand/20 transition duration-500 group-hover:rotate-[-6deg] group-hover:from-brand group-hover:to-brand-dark group-hover:text-white group-hover:ring-brand">{it.icon}</div>
                    <span className="font-mono text-sm text-ink/30 group-hover:text-white/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-2xl font-bold text-ink transition group-hover:text-white">{it.t}</h3>
                  <p className="mt-3 text-ink/60 transition group-hover:text-white/60">{it.d}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand group-hover:text-brand-light">{it.l}<span className="transition-transform group-hover:translate-x-2">→</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useDocumentTitle("DeckRite RV | Vinyl Flooring for RV Interiors, Garages & Ramps");
  return (
    <>
      <Hero /><Spaces /><Products /><Lineup /><CtaSection action={{ label: "Contact OEM sales", ...contactLink("oem") }} />
    </>
  );
}
