import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight, Broom, CornersOut, Drop, FilePdf, FileText, Footprints, Headset, MagnifyingGlassPlus,
  Phone, Ruler, ShieldCheck, Stack, SunHorizon, Swatches, Tire,
} from "@phosphor-icons/react";
import { chartSwatch as C } from "../assets/chartSwatches";
import heroImg from "../assets/generated/hero.jpg";
import officeImg from "../assets/generated/office-command.jpg";
import camperImg from "../assets/generated/camper-interior.jpg";
import plankImg from "../assets/generated/plank-ramp.jpg";
import { Btn, Reveal, SplitText } from "../components/anim";
import CtaSection from "../components/CtaSection";
import CareSheetLink from "../components/CareSheetLink";
import SpecSheetLink from "../components/SpecSheetLink";
import { SITE, contactLink } from "../data/site";
import { useDocumentTitle } from "../lib/utils";

const IMG = {
  hero: heroImg,
  heroSm: heroImg,
  interior: camperImg,
  garage: officeImg,
  deck: plankImg,
};
const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const facts = [
    { icon: Drop, label: "Waterproof" },
    { icon: Footprints, label: "Slip resistant" },
    { icon: ShieldCheck, label: "OEM supply" },
  ];
  const bar = [
    { icon: Stack, label: "3 flooring families" },
    { icon: Swatches, label: "8 ULTRA patterns" },
    { icon: Drop, label: "Waterproof vinyl" },
    { icon: Phone, label: SITE.phone.vanity, href: SITE.phone.href },
  ];
  return (
    <section className="bg-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <img src={IMG.hero} alt="" className="h-full w-full object-cover object-[78%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-white from-[22%] via-white/75 via-[46%] to-white/0" />
        </div>
        <div className="relative mx-auto grid site items-center gap-8 pb-10 pt-32 md:pt-36 lg:min-h-[640px] lg:grid-cols-2 lg:pb-8 lg:pt-36">
          <div className="max-w-xl">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-sm font-semibold text-brand">Office trailers, shower trailers and compact campers</motion.p>
            <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-brand sm:text-5xl lg:text-[3.35rem]">
              RV Flooring.<br />Rugged by Nature.
            </h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-4 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
              OEM flooring for Rich Specialty Trailers office command and shower combo trailers, and for compact camper living areas such as the Airstream Basecamp.
            </motion.p>
            <div className="mt-6 flex flex-wrap gap-6">
              {facts.map((f) => (
                <div key={f.label} className="flex max-w-[7.5rem] flex-col items-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                    <f.icon size={22} weight="duotone" />
                  </span>
                  <span className="mt-2 text-sm font-semibold leading-tight text-ink">{f.label}</span>
                </div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }} className="mt-7 flex flex-wrap gap-3">
              <Btn scrollTo="spaces">Explore Products</Btn>
              <Btn variant="light" {...contactLink("oem")}>OEM Inquiry</Btn>
            </motion.div>
          </div>
          <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[460px]">
            <img src={IMG.heroSm} alt="Office command trailer with the door open onto a diamond-plate floor" className="absolute inset-0 h-full w-full rounded-3xl object-cover object-[70%_center] lg:hidden" />
            <p className="script-line pointer-events-none absolute bottom-5 right-5 text-5xl leading-none text-white sm:text-6xl lg:bottom-10 lg:right-2 lg:text-7xl" style={{ textShadow: "0 6px 22px rgba(7,24,51,0.45)" }}>
              Refined by Design.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-brand text-white">
        <div className="mx-auto grid site grid-cols-2 gap-x-4 gap-y-3 py-4 sm:grid-cols-4">
          {bar.map((item) => {
            const inner = (
              <span className="flex items-center gap-2.5 text-sm font-medium">
                <item.icon size={18} weight="duotone" className="shrink-0 text-white/80" />
                {item.label}
              </span>
            );
            return "href" in item
              ? <a key={item.label} href={item.href} className="transition hover:text-white/80">{inner}</a>
              : <div key={item.label}>{inner}</div>;
          })}
        </div>
      </div>
    </section>
  );
}

const spaces = [
  { n: "01", title: "RV Interiors", link: "Explore ULTRA Woven PVC", to: "/application/interiors", img: IMG.interior, pos: "center center", desc: "ULTRA woven PVC brings a textile look and feet-friendly comfort to compact camper living areas, including coaches such as the Airstream Basecamp." },
  { n: "02", title: "Office & Shower Trailers", link: "Explore Shield RV", to: "/application/sport-utility", img: IMG.garage, pos: "center center", desc: "Shield RV is the rugged floor in Rich Specialty Trailers office command trailers and shower combo trailers." },
  { n: "03", title: "Ramps & Patio Decks", link: "Explore DeckRite Plank", to: "/application/ramp-deck", img: IMG.deck, pos: "center center", desc: "DeckRite Plank pairs a realistic wood look with slip resistance for ramps, exterior decks and trailer patios." },
];

function Spaces() {
  const [active, setActive] = useState(0);
  return (
    <section id="spaces" className="bg-paper py-28">
      <div className="mx-auto site">
        <div className="mb-7 grid items-end gap-5 md:mb-8 md:grid-cols-2">
          <div>
            <Reveal><p className="mb-4 text-xs uppercase tracking-[0.35em] text-brand">— Applications</p></Reveal>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-brand md:text-5xl lg:text-6xl">
              <SplitText text="The right flooring" /><br /><SplitText text="for every space." delay={0.2} />
            </h2>
          </div>
          <Reveal delay={0.2}><p className="max-w-md text-ink/60 md:ml-auto">DeckRite RV offers flooring options for living areas, toy hauler garages, enclosed trailers, ramps and exterior decks.</p></Reveal>
        </div>
        <div className="flex h-auto flex-col gap-3 md:h-[580px] md:flex-row xl:h-[70vh] 2xl:h-[76vh]">
          {spaces.map((s, i) => (
            <motion.div key={s.title} onMouseEnter={() => setActive(i)} layout
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              className={`group relative h-[420px] overflow-hidden md:h-full xl:h-full transition-[flex] duration-700 ease-out ${active === i ? "md:flex-[2.4]" : "md:flex-1"}`}>
              <Link to={s.to} className="absolute inset-0 z-10" aria-label={s.title} />
              <img src={s.img} alt={s.title} style={{ objectPosition: s.pos }} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute left-6 top-6 font-mono text-sm text-white/70">{s.n} / 03</div>
              <div className="absolute inset-x-0 bottom-0 p-8">
                <h3 className="text-2xl font-bold text-white md:text-3xl">{s.title}</h3>
                <div className={`grid transition-all duration-700 ${active === i ? "md:grid-rows-[1fr] md:opacity-100" : "md:grid-rows-[0fr] md:opacity-0"}`}>
                  <p className="overflow-hidden pt-3 text-white/70 max-w-md">{s.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 border-b border-brand-light pb-1 text-sm font-semibold text-brand-light">{s.link} →</span>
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
    name: "Jute Tan", code: "ULTRA WOVEN", zone: "DeckRite ULTRA Woven PVC", img: C.juteTan, thumb: C.juteTan, tint: "#888878",
    desc: "DeckRite ULTRA woven PVC pairs luxurious patterns with feet-friendly comfort for RV interiors. Choose 5 mm foam backing or ULTRA-FB with 80 g non-woven polyester backing.",
    specs: [
      { icon: Stack, label: "Construction", value: "Woven PVC" },
      { icon: Drop, label: "Backing options", value: "5 mm / 80 g" },
      { icon: Swatches, label: "Colors & patterns", value: "10 colors" },
    ],
    to: "/application/interiors",
  },
  {
    name: "Gray Plank", code: "DECKRITE PLANK", zone: "DeckRite Plank", img: C.grayPlank, thumb: C.grayPlank, tint: "#787868",
    desc: "A realistic wood-look surface for toy hauler ramps and exterior decks, with slip resistance and durability. Available in Gray or Brown, its 80 mil virgin PVC is laminated to an 80 g non-woven polyester backing.",
    specs: [
      { icon: Ruler, label: "Thickness", value: "80 mil" },
      { icon: SunHorizon, label: "Best for", value: "Ramp & deck" },
      { icon: Footprints, label: "Surface", value: "Slip resistant" },
    ],
    to: "/application/ramp-deck",
    specSheet: "plank" as const,
  },
  {
    name: "Black Raised Coin", code: "SHIELD RV", zone: "Shield RV · Raised Coin", img: C.blackRaisedCoin, thumb: C.blackRaisedCoin, tint: "#282828",
    desc: "Shield RV is engineered for toy hauler garages, enclosed and cargo trailers, and small or micro campers. Choose Diamond, Speckled Diamond or Raised Coin embossing. Virgin PVC with polymeric plasticizers provides long-term flexibility; non-woven polyester backing adds dimensional stability.",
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

function Products() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState({ x: 50, y: 50, on: false });
  const p = products[active];
  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
  };
  return (
    <section className="relative bg-paper py-16 text-ink md:py-20">
      <div className="relative mx-auto site">
        <div className="mb-4 grid shrink-0 items-end gap-4 md:mb-5 md:grid-cols-2">
          <div>
            <Reveal><p className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-brand"><Swatches size={18} weight="duotone" /> Design & Color Options</p></Reveal>
            <h2 className="text-4xl font-semibold leading-none tracking-tight text-brand md:text-5xl">
              <SplitText text="See the texture." /><br /><SplitText text="Find your finish." delay={0.2} />
            </h2>
          </div>
          <Reveal delay={0.2}><p className="max-w-md text-ink/60 md:ml-auto md:text-sm xl:text-base">Explore ULTRA woven PVC, DeckRite Plank and Shield RV surfaces, each designed for a different part of your RV.</p></Reveal>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.8fr)] lg:gap-x-10 lg:gap-y-5">
          <div className="lg:col-start-1 lg:row-start-1">
            <div
              onMouseMove={move}
              onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
              className="group relative aspect-[4/3] max-h-[34rem] w-full cursor-crosshair overflow-hidden rounded-2xl bg-stone ring-1 ring-ink/10 shadow-[0_30px_60px_-30px_rgba(7,24,51,0.35)]"
            >
              <AnimatePresence mode="popLayout">
                <motion.div key={p.code} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }} className="absolute inset-0">
                  <img
                    src={p.img}
                    alt={`${p.name} — ${p.zone} flooring sample`}
                    draggable={false}
                    className="absolute inset-0 h-full w-full select-none object-cover"
                    style={{ transform: `scale(${zoom.on ? 1.12 : 1})`, transformOrigin: `${zoom.x}% ${zoom.y}%`, transition: "transform 0.45s cubic-bezier(.22,1,.36,1)" }}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/50" />
              {["left-4 top-4 border-l border-t", "right-4 top-4 border-r border-t", "left-4 bottom-4 border-l border-b", "right-4 bottom-4 border-r border-b"].map((c) => (
                <span key={c} className={`pointer-events-none absolute h-6 w-6 border-white/50 ${c}`} />
              ))}
              <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 bg-black/40 px-3 py-2 text-[10px] uppercase tracking-[0.25em] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-light" /> {p.code}
              </div>
              <div className={`pointer-events-none absolute right-5 top-5 flex items-center gap-2 bg-black/40 px-3 py-2 text-[10px] uppercase tracking-[0.25em] backdrop-blur-md transition-opacity duration-300 ${zoom.on ? "opacity-100" : "opacity-0"}`}>
                <MagnifyingGlassPlus size={14} weight="duotone" /> Closer detail
              </div>
              <div className={`pointer-events-none absolute inset-x-0 bottom-5 flex justify-center transition-opacity duration-300 ${zoom.on ? "opacity-0" : "opacity-100"}`}>
                <span className="flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
                  <CornersOut size={16} weight="duotone" /> Hover to inspect texture
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:sticky lg:top-36 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100svh-10rem)] lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div key={p.code} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease }}>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ink/50">
                  <Stack size={16} weight="duotone" className="text-brand" /> {p.zone}
                </div>
                <h3 className="mt-2 text-3xl font-semibold text-brand md:text-4xl">{p.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 md:text-base">{p.desc}</p>
                <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-ink/10">
                  {p.specs.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08 }} className="bg-white p-3 md:p-4">
                      <s.icon size={22} weight="duotone" className="text-brand" />
                      <div className="mt-2 text-xs font-semibold md:text-sm">{s.value}</div>
                      <div className="mt-1 text-[11px] uppercase tracking-wider text-ink/45">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to={p.to} className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white">
                <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
                <span className="relative">View Color Options</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link {...contactLink("oem")} className="group inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-brand">
                OEM inquiry <ArrowUpRight size={18} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              {"specSheet" in p && p.specSheet && (
                <SpecSheetLink id={p.specSheet} className="inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-ink/70 hover:text-brand">
                  <FilePdf size={18} weight="duotone" /> Spec sheet
                </SpecSheetLink>
              )}
              {"careSheet" in p && p.careSheet && (
                <CareSheetLink className="inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-ink/70 hover:text-brand">
                  <Broom size={18} weight="duotone" /> Care sheet
                </CareSheetLink>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-start-1 lg:row-start-2 lg:gap-4">
            {products.map((t, i) => (
              <Reveal key={t.code} delay={i * 0.08}>
                <button onClick={() => setActive(i)} className={`group relative block w-full text-left transition ${active === i ? "" : "opacity-60 hover:opacity-100"}`}>
                  <div className="relative h-20 overflow-hidden rounded-xl ring-1 ring-ink/10 sm:h-24">
                    <img src={t.thumb} alt={`${t.name} swatch`} className="absolute inset-0 h-full w-full object-cover" />
                    {active === i && <motion.span layoutId="thumbRing" className="absolute inset-0 ring-2 ring-inset ring-brand-light" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{t.name}</div>
                      <div className="hidden truncate text-[11px] uppercase tracking-wider text-ink/45 sm:block">{t.zone}</div>
                    </div>
                    <span className="font-mono text-xs text-ink/40">0{i + 1}</span>
                  </div>
                  <div className="mt-2 h-px w-full bg-ink/10">
                    {active === i && <motion.div layoutId="thumbBar" className="h-px bg-brand-light" />}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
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
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-brand md:text-5xl lg:text-6xl">
            <SplitText text="Rugged. Functional." /><br /><SplitText text="Made for RVs." delay={0.2} />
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
  useDocumentTitle("DeckRite RV | Vinyl Flooring for RV Interiors, Garages & Decks");
  return (
    <>
      <Hero /><Spaces /><Products /><Lineup /><CtaSection action={{ label: "Contact OEM sales", ...contactLink("oem") }} />
    </>
  );
}
