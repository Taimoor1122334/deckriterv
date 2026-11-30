# Layout components

Shell is `src/App.tsx`: fixed progress bar, HashRouter, Nav, main routes, Footer. Every page uses the same Nav and Footer. There is no sidebar.

## App shell
Renders ProgressBar, ScrollManager, Nav, route outlet, Footer.

### `src/App.tsx`

```tsx
import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig, motion, useScroll } from "framer-motion";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ApplicationPage from "./pages/ApplicationPage";
import WhoWeAre from "./pages/WhoWeAre";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";

/** Scrolls to top on navigation, or to a section when a link passes `state.scrollTo`. */
function ScrollManager() {
  const { key, pathname, search, state } = useLocation();
  useEffect(() => {
    const target = (state as { scrollTo?: string } | null)?.scrollTo;
    if (target) {
      const t = window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [key, pathname, search]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand" />;
}

export default function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <div className="font-sans antialiased">
          <ProgressBar />
          <ScrollManager />
          <Nav />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/application/:slug" element={<ApplicationPage />} />
              <Route path="/who-we-are" element={<WhoWeAre />} />
              <Route path="/faqs" element={<Faqs />} />
              <Route path="/contact" element={<Contact />} />
              {/* Legacy deckriterv.com paths -> new pages (keeps old links & bookmarks working) */}
              <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
              <Route path="/warranty" element={<Navigate to="/faqs" replace state={{ scrollTo: "warranty" }} />} />
              <Route path="/interiors" element={<Navigate to="/application/interiors" replace />} />
              <Route path="/sport-utility" element={<Navigate to="/application/sport-utility" replace />} />
              <Route path="/ramp-deck" element={<Navigate to="/application/ramp-deck" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </HashRouter>
  );
}

```


## Nav
Dark fixed header. Utility strip (phone, warranty, color chart, social) collapses on scroll. Main bar: logo, Applications menu, Who We Are, FAQs, Contact, OEM Inquiry.

### `src/components/Nav.tsx`

```tsx
import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, BookOpen, CaretDown, List, MapPin, Phone, SealCheck, X } from "@phosphor-icons/react";
import { getApplication } from "../data/applications";
import { SITE, contactLink } from "../data/site";
import BrochureLink from "./BrochureLink";
import WarrantyLink from "./WarrantyLink";
import SocialLinks from "./SocialLinks";
import Logo from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;
const APP_ORDER = ["interiors", "sport-utility", "ramp-deck"] as const;
const APPS = APP_ORDER.map((slug) => getApplication(slug)!);

function NavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink to={to} className={({ isActive }) => `group relative text-sm transition ${isActive ? "text-white" : "text-white/75 hover:text-white"}`}>
      {({ isActive }) => (
        <>
          {children}
          <span className={`absolute -bottom-1 left-0 h-px bg-brand-light transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
        </>
      )}
    </NavLink>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const barRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef("mouse");
  const location = useLocation();
  const appsActive = location.pathname.startsWith("/application");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setAppsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setAppsOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const openApps = () => { window.clearTimeout(closeTimer.current); setAppsOpen(true); };
  const closeAppsSoon = () => { closeTimer.current = window.setTimeout(() => setAppsOpen(false), 180); };
  // Hover only applies to a real mouse. Touch screens emit emulated mouse-enter events
  // that would open the menu and then immediately toggle it shut on the same tap.
  const hoverOpen = (e: { pointerType: string }) => { if (e.pointerType === "mouse") openApps(); };
  const hoverClose = (e: { pointerType: string }) => { if (e.pointerType === "mouse") closeAppsSoon(); };

  // On touch, a tap anywhere outside the header closes the open menu.
  useEffect(() => {
    if (!appsOpen) return;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && barRef.current && !barRef.current.contains(e.target as Node)) setAppsOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [appsOpen]);
  const solid = scrolled || appsOpen;

  return (
    <motion.header initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }} className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar - collapses once the page scrolls */}
      <div className={`hidden overflow-hidden bg-ink/70 backdrop-blur-md transition-all duration-500 md:block ${scrolled ? "max-h-0 opacity-0" : "max-h-12 border-b border-white/10 opacity-100"}`}>
        <div className="mx-auto flex site items-center justify-between py-2 text-xs text-white/60">
          <div className="flex items-center gap-6">
            <a href={SITE.phone.href} className="flex items-center gap-2 transition hover:text-white">
              <Phone size={14} weight="duotone" className="text-brand-light" /> Toll free
              <span className="font-semibold tracking-wide text-white/90">{SITE.phone.vanity}</span> ({SITE.phone.digits})
            </a>
            <span className="hidden items-center gap-2 lg:flex"><MapPin size={14} weight="duotone" className="text-brand-light" /> North Little Rock, Arkansas</span>
          </div>
          <div className="flex items-center gap-5">
            <WarrantyLink className="flex items-center gap-2 transition hover:text-white">
              <SealCheck size={14} weight="duotone" className="text-brand-light" /> Warranty <span className="text-white/35">PDF</span>
            </WarrantyLink>
            <BrochureLink className="flex items-center gap-2 transition hover:text-white">
              <BookOpen size={14} weight="duotone" className="text-brand-light" /> Color chart <span className="text-white/35">PDF</span>
            </BrochureLink>
            <span className="h-3 w-px bg-white/20" />
            <SocialLinks size={14} itemClassName="text-white/50 hover:text-white" />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div ref={barRef} className={`relative z-50 transition-all duration-500 ${solid && !menuOpen ? "bg-ink/90 py-3 backdrop-blur-xl" : "py-5"}`}>
        <div className="mx-auto flex site items-center justify-between">
          <Link to="/" className="block" aria-label="DeckRite RV home">
            <Logo variant="nav" />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            <div className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={appsOpen}
                onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
                onClick={(e) => (e.detail > 0 && lastPointer.current === "mouse" ? setAppsOpen(true) : setAppsOpen((v) => !v))}
                className={`group relative flex items-center gap-1.5 text-sm transition ${appsActive || appsOpen ? "text-white" : "text-white/75 hover:text-white"}`}
              >
                Applications
                <CaretDown size={12} weight="bold" className={`transition-transform duration-300 ${appsOpen ? "rotate-180" : ""}`} />
                <span className={`absolute -bottom-1 left-0 h-px bg-brand-light transition-all duration-300 ${appsActive ? "w-full" : "w-0 group-hover:w-full"}`} />
              </button>
            </div>
            <NavItem to="/who-we-are">Who We Are</NavItem>
            <NavItem to="/faqs">FAQs</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <Link {...contactLink("oem")} className="group relative overflow-hidden bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white">
              <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">OEM Inquiry</span>
            </Link>
          </div>

          <button type="button" onClick={() => setMenuOpen((v) => !v)} className="relative flex h-11 w-11 items-center justify-center text-white lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={26} /> : <List size={26} />}
          </button>
        </div>

        {/* Applications mega menu */}
        <AnimatePresence>
          {appsOpen && (
            <motion.div
              onPointerEnter={hoverOpen}
              onPointerLeave={hoverClose}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="absolute inset-x-0 top-full hidden pt-2 lg:block"
            >
              <div className="mx-auto site">
                <div className="grid grid-cols-[1fr_1fr_1fr_0.85fr] gap-3 border border-white/10 bg-[#17181b] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]">
                  {APPS.map((a, i) => (
                    <motion.div key={a.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06, duration: 0.45, ease }}>
                      <Link to={`/application/${a.slug}`} className="group relative block h-52 overflow-hidden">
                        <img src={a.banner} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <div className="text-[10px] uppercase tracking-[0.3em] text-brand-light">{a.navLabel}</div>
                          <div className="mt-1 text-lg font-bold text-white">{a.product}</div>
                          <div className="mt-2 flex items-center gap-1.5 text-xs text-white/60 transition group-hover:text-white">
                            Explore <ArrowRight size={12} weight="bold" className="transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                  <div className="flex flex-col justify-between p-5">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">Not sure which fits?</div>
                      <p className="mt-3 text-sm leading-relaxed text-white/70">Shield RV for rugged garages, Plank for ramps & decks, ULTRA for living areas.</p>
                    </div>
                    <Link to="/faqs" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-light">
                      Read the FAQs <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink lg:hidden"
          >
            <div className="grain pointer-events-none absolute inset-0" />
            <div className="relative flex min-h-full flex-col px-6 pb-10 pt-36 sm:pt-44">
              <div className="text-[10px] uppercase tracking-[0.35em] text-brand-light">Applications</div>
              <div className="mt-4 grid gap-2">
                {APPS.map((a, i) => (
                  <motion.div key={a.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>
                    <Link to={`/application/${a.slug}`} className="flex items-center gap-4 border-b border-white/10 py-3">
                      <img src={a.colors[0].thumb} alt="" className="h-12 w-12 object-cover" />
                      <div>
                        <div className="text-xl font-bold text-white">{a.navLabel}</div>
                        <div className="text-xs text-white/50">{a.product}</div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-10 grid gap-1">
                {[["Who We Are", "/who-we-are"], ["FAQs", "/faqs"], ["Contact", "/contact"]].map(([label, to], i) => (
                  <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.06 }}>
                    <Link to={to} className="block py-2 text-4xl font-extrabold tracking-tight text-white">{label}</Link>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap gap-3 text-sm">
                <WarrantyLink className="flex items-center gap-2 border border-white/15 px-4 py-3 text-white/80"><SealCheck size={16} weight="duotone" className="text-brand-light" /> Warranty (PDF)</WarrantyLink>
                <BrochureLink className="flex items-center gap-2 border border-white/15 px-4 py-3 text-white/80"><BookOpen size={16} weight="duotone" className="text-brand-light" /> Color chart (PDF)</BrochureLink>
              </motion.div>
              <div className="mt-auto pt-12">
                <a href={SITE.phone.href} className="block bg-brand px-6 py-5 text-center text-white">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/70">Toll free</div>
                  <div className="mt-1 text-2xl font-extrabold tracking-wide">{SITE.phone.vanity}</div>
                </a>
                <SocialLinks size={22} className="mt-6 justify-center gap-6" itemClassName="text-white/60 hover:text-white" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

```


## Footer
Ink background, logo, phone, address, application links, support PDFs, sister-site links (DeckRite.com, MariDeck.net) in the bottom row only — not a top bar.

### `src/components/Footer.tsx`

```tsx
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Broom, FilePdf, MapPin, Phone, SealCheck } from "@phosphor-icons/react";
import { ADDRESS_LINE, MAPS, SITE, contactLink } from "../data/site";
import BrochureLink from "./BrochureLink";
import CareSheetLink from "./CareSheetLink";
import SpecSheetLink from "./SpecSheetLink";
import WarrantyLink from "./WarrantyLink";
import SocialLinks from "./SocialLinks";
import Logo from "./Logo";

const linkCls = "text-white/60 transition hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="mx-auto site pb-10 pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-block" aria-label="DeckRite RV home"><Logo variant="footer" /></Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">Rugged, functional vinyl flooring with comfort and contemporary style for RV interiors, toy hauler garages, trailers, ramps and decks.</p>
            <div className="mt-8 space-y-3 text-sm">
              <a href={SITE.phone.href} className="flex items-center gap-3 text-white transition hover:text-brand-light">
                <Phone size={18} weight="duotone" className="text-brand-light" />
                <span className="text-lg font-bold tracking-wide">{SITE.phone.vanity}</span> <span className="text-white/50">({SITE.phone.digits})</span>
              </a>
              <a href={MAPS.directions} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-white">
                <MapPin size={18} weight="duotone" className="mt-0.5 shrink-0 text-brand-light" />
                <span>{SITE.company}<br />{ADDRESS_LINE}</span>
              </a>
            </div>
            <SocialLinks size={20} className="mt-8 gap-5" itemClassName="text-white/50 hover:text-white" />
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <span className="mb-1 text-xs uppercase tracking-widest text-white/35">Applications</span>
              <Link to="/application/interiors" className={linkCls}>Interiors</Link>
              <Link to="/application/sport-utility" className={linkCls}>Sport / Utility Trailers</Link>
              <Link to="/application/ramp-deck" className={linkCls}>Ramp / Deck</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="mb-1 text-xs uppercase tracking-widest text-white/35">Company</span>
              <Link to="/who-we-are" className={linkCls}>Who We Are</Link>
              <Link to="/faqs" className={linkCls}>FAQs</Link>
              <Link to="/contact" className={linkCls}>Contact Us</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="mb-1 text-xs uppercase tracking-widest text-white/35">Support</span>
              <WarrantyLink className={`${linkCls} inline-flex items-center gap-2`}>
                <SealCheck size={15} weight="duotone" className="text-brand-light" /> Warranty <span className="text-white/30">PDF</span>
              </WarrantyLink>
              <SpecSheetLink id="shield" className={`${linkCls} inline-flex items-center gap-2`}>
                <FilePdf size={15} weight="duotone" className="text-brand-light" /> Shield RV spec sheet
              </SpecSheetLink>
              <SpecSheetLink id="plank" className={`${linkCls} inline-flex items-center gap-2`}>
                <FilePdf size={15} weight="duotone" className="text-brand-light" /> Plank RV spec sheet
              </SpecSheetLink>
              <CareSheetLink className={`${linkCls} inline-flex items-center gap-2`}>
                <Broom size={15} weight="duotone" className="text-brand-light" /> Care & maintenance
              </CareSheetLink>
              <BrochureLink className={`${linkCls} inline-flex items-center gap-2`}>
                <BookOpen size={15} weight="duotone" className="text-brand-light" /> Color chart
              </BrochureLink>
              <Link {...contactLink("oem")} className={linkCls}>OEM Inquiry</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs md:flex-row">
          <span>© {new Date().getFullYear()} {SITE.company}. All rights reserved.</span>
          <span className="flex gap-6">
            {SITE.sister.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition hover:text-white">
                {s.name} <ArrowUpRight size={12} />
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}

```


## Logo
White DeckRite RV wordmark PNG. Variants: nav, footer, inline.

### `src/components/Logo.tsx`

```tsx
const logoPng = new URL("../assets/deckrite-rv-logo.png", import.meta.url).href;

/**
 * DeckRite RV wordmark. Lettering is white on a transparent background, so it
 * sits directly on the dark navbar and footer. The inline variant is used on
 * the light warranty card, so it keeps a dark plate.
 */
const VARIANTS = {
  nav: { wrap: "", img: "h-14 sm:h-16 lg:h-20" },
  footer: { wrap: "", img: "h-20 md:h-28" },
  inline: { wrap: "bg-ink px-3 py-1.5", img: "h-8" },
} as const;

export default function Logo({ variant = "nav", className = "" }: { variant?: keyof typeof VARIANTS; className?: string }) {
  const v = VARIANTS[variant];
  return (
    <span className={`inline-flex items-center ${v.wrap} ${className}`}>
      <img src={logoPng} alt="DeckRite RV" width={2172} height={724} draggable={false} className={`block w-auto select-none ${v.img}`} />
    </span>
  );
}

```


## SocialLinks
Facebook, X, Instagram.

### `src/components/SocialLinks.tsx`

```tsx
import { FacebookLogo, InstagramLogo, XLogo } from "@phosphor-icons/react";
import { SITE } from "../data/site";

const ICONS = { Facebook: FacebookLogo, "X (Twitter)": XLogo, Instagram: InstagramLogo } as const;

export default function SocialLinks({ size = 18, className = "", itemClassName = "" }: { size?: number; className?: string; itemClassName?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SITE.social.map((s) => {
        const Icon = ICONS[s.name];
        return (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`DeckRite RV on ${s.name}`} className={`transition ${itemClassName}`}>
            <Icon size={size} weight="fill" />
          </a>
        );
      })}
    </div>
  );
}

```


## CtaSection
Closing OEM band used on home, applications, FAQs, and Who We Are.

### `src/components/CtaSection.tsx`

```tsx
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Btn, Reveal, SplitText } from "./anim";
import { SITE } from "../data/site";
import * as A from "../assets/images";

type CtaProps = {
  id?: string;
  eyebrow?: string;
  titleA?: string;
  titleB?: string;
  text?: string;
  action?: { label: string; to: string; state?: unknown };
  image?: string;
};

export default function CtaSection({
  id = "cta",
  eyebrow = "Built for OEM partners",
  titleA = "Specify the floor.",
  titleB = "We'll build it.",
  text = `DeckRite RV flooring is supplied to original equipment manufacturers. Online listing is limited to two authorized retailers. Call ${SITE.phone.pretty} to talk with our OEM team.`,
  action,
  image = A.heroDesktop,
}: CtaProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(useTransform(scrollYProgress, [0, 1], [0.85, 1]), { stiffness: 80, damping: 20 });
  const r = useTransform(scrollYProgress, [0, 1], [48, 0]);
  return (
    <section id={id} ref={ref} className="bg-paper px-0 pb-0">
      <motion.div style={{ scale: p, borderRadius: r }} className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-25"><img src={image} alt="" className="h-full w-full object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-brand/40" />
        <div className="relative mx-auto grid site items-center gap-10 py-28 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-brand-light">— {eyebrow}</p>
            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white md:text-7xl xl:text-8xl 2xl:text-9xl">
              <SplitText text={titleA} /><br /><SplitText text={titleB} delay={0.2} className="font-serif italic font-normal text-brand-light" />
            </h2>
            <Reveal delay={0.3}><p className="mt-6 max-w-md text-white/60">{text}</p></Reveal>
            {action && <Reveal delay={0.4} className="mt-8"><Btn to={action.to} state={action.state} variant="ghost">{action.label}</Btn></Reveal>}
          </div>
          <Reveal delay={0.4} className="md:justify-self-end">
            <a href={SITE.phone.href} aria-label={`Call ${SITE.phone.pretty}`} className="group relative flex h-48 w-48 items-center justify-center rounded-full bg-brand text-center text-sm font-bold uppercase tracking-widest text-white transition-transform duration-500 hover:scale-110">
              <svg className="spin absolute inset-0 h-full w-full" viewBox="0 0 200 200" aria-hidden="true">
                <defs><path id={`c-${id}`} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
                <text fill="rgba(255,255,255,0.6)" fontSize="11" letterSpacing="4"><textPath href={`#c-${id}`}>CALL 888-450-DECK • TOLL FREE • DECKRITE RV •</textPath></text>
              </svg>
              <span className="text-3xl transition-transform group-hover:rotate-45">↗</span>
            </a>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

```

