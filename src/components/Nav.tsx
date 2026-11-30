import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, BookOpen, CaretDown, List, Phone, SealCheck, X } from "@phosphor-icons/react";
import { getApplication } from "../data/applications";
import { SITE, contactLink } from "../data/site";
import BrochureLink from "./BrochureLink";
import WarrantyLink from "./WarrantyLink";
import SocialLinks from "./SocialLinks";
import Logo from "./Logo";

const deckriteMark = new URL("../assets/family/deckrite-light.png", import.meta.url).href;
const marideckMark = new URL("../assets/family/marideck-light.png", import.meta.url).href;
const FAMILY = [
  { name: "DeckRite", href: "https://deckrite.com", src: deckriteMark },
  { name: "MariDeck", href: "https://marideck.net", src: marideckMark },
];

const ease = [0.22, 1, 0.36, 1] as const;
const APP_ORDER = ["interiors", "sport-utility", "ramp-deck"] as const;
const APPS = APP_ORDER.map((slug) => getApplication(slug)!);

function NavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink to={to} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-white text-ink shadow-sm" : "text-ink/80 hover:bg-white hover:text-ink"}`}>
      {children}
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
  return (
    <motion.header initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }} className="fixed inset-x-0 top-0 z-50">
      <div className="bg-[#071833] text-white">
        <div className="relative mx-auto flex h-11 site items-center justify-center">
          <span className="absolute left-[clamp(1.5rem,2.4vw,4.5rem)] hidden text-[11px] font-medium uppercase tracking-[0.22em] text-white/55 md:block">Our companies</span>
          <nav aria-label="DeckRite companies" className="flex items-center gap-6 sm:gap-10">
            {FAMILY.map((brand) => (
              <a key={brand.name} href={brand.href} target="_blank" rel="noopener noreferrer" className="opacity-90 transition hover:opacity-100" aria-label={brand.name}>
                <img src={brand.src} alt="" className="h-6 w-auto sm:h-7" />
              </a>
            ))}
          </nav>
          <div className="absolute right-[clamp(1.5rem,2.4vw,4.5rem)] hidden items-center gap-4 text-xs text-white/70 lg:flex">
            <WarrantyLink className="inline-flex items-center gap-1.5 transition hover:text-white"><SealCheck size={14} weight="duotone" /> Warranty</WarrantyLink>
            <BrochureLink className="inline-flex items-center gap-1.5 transition hover:text-white"><BookOpen size={14} weight="duotone" /> Color chart</BrochureLink>
          </div>
        </div>
      </div>

      <div ref={barRef} className={`relative z-50 border-b border-ink/10 bg-white transition-shadow duration-300 ${scrolled || appsOpen ? "shadow-[0_10px_30px_-18px_rgba(7,24,51,0.45)]" : ""}`}>
        <div className="mx-auto flex site items-center justify-between py-2.5">
          <Link to="/" className="block" aria-label="DeckRite RV home">
            <Logo variant="nav" />
          </Link>

          <nav className="hidden items-center gap-1 rounded-full bg-paper p-1 lg:flex" aria-label="Main">
            <div className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={appsOpen}
                onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
                onClick={(e) => (e.detail > 0 && lastPointer.current === "mouse" ? setAppsOpen(true) : setAppsOpen((v) => !v))}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${appsActive || appsOpen ? "bg-white text-ink shadow-sm" : "text-ink/80 hover:bg-white hover:text-ink"}`}
              >
                Applications
                <CaretDown size={12} weight="bold" className={`transition-transform duration-300 ${appsOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            <NavItem to="/who-we-are">Who We Are</NavItem>
            <NavItem to="/faqs">FAQs</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link {...contactLink("oem")} className="rounded-full border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper">OEM Inquiry</Link>
            <a href={SITE.phone.href} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark">
              <Phone size={16} weight="fill" /> {SITE.phone.vanity}
            </a>
          </div>

          <button type="button" onClick={() => setMenuOpen((v) => !v)} className="relative flex h-11 w-11 items-center justify-center text-ink lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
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
                <div className="grid grid-cols-[1fr_1fr_1fr_0.85fr] gap-3 rounded-2xl border border-ink/10 bg-white p-3 shadow-[0_30px_70px_-24px_rgba(7,24,51,0.45)]">
                  {APPS.map((a, i) => (
                    <motion.div key={a.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06, duration: 0.45, ease }}>
                      <Link to={`/application/${a.slug}`} className="group relative block h-52 overflow-hidden rounded-xl">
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
                      <div className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Not sure which fits?</div>
                      <p className="mt-3 text-sm leading-relaxed text-ink/70">Shield RV for rugged garages, Plank for ramps & decks, ULTRA for living areas.</p>
                    </div>
                    <Link to="/faqs" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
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
            className="fixed inset-0 z-40 overflow-y-auto bg-white lg:hidden"
          >
            <div className="relative flex min-h-full flex-col px-6 pb-10 pt-32">
              <div className="text-[10px] uppercase tracking-[0.35em] text-brand">Applications</div>
              <div className="mt-4 grid gap-2">
                {APPS.map((a, i) => (
                  <motion.div key={a.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>
                    <Link to={`/application/${a.slug}`} className="flex items-center gap-4 border-b border-ink/10 py-3">
                      <img src={a.colors[0].thumb} alt="" className="h-12 w-12 rounded-lg object-cover" />
                      <div>
                        <div className="text-xl font-semibold text-ink">{a.navLabel}</div>
                        <div className="text-xs text-ink/50">{a.product}</div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-10 grid gap-1">
                {[["Who We Are", "/who-we-are"], ["FAQs", "/faqs"], ["Contact", "/contact"]].map(([label, to], i) => (
                  <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.06 }}>
                    <Link to={to} className="block py-2 text-4xl font-semibold tracking-tight text-ink">{label}</Link>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap gap-3 text-sm">
                <WarrantyLink className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-ink/80"><SealCheck size={16} weight="duotone" className="text-brand" /> Warranty (PDF)</WarrantyLink>
                <BrochureLink className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-ink/80"><BookOpen size={16} weight="duotone" className="text-brand" /> Color chart (PDF)</BrochureLink>
              </motion.div>
              <div className="mt-auto pt-12">
                <Link {...contactLink("oem")} className="mb-3 block rounded-full border border-ink/20 px-6 py-4 text-center text-sm font-semibold text-ink">OEM Inquiry</Link>
                <a href={SITE.phone.href} className="block rounded-full bg-brand px-6 py-5 text-center text-white">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/70">Toll free</div>
                  <div className="mt-1 text-2xl font-semibold tracking-wide">{SITE.phone.vanity}</div>
                </a>
                <div className="mt-6 flex justify-center gap-6">
                  {FAMILY.map((brand) => (
                    <a key={brand.name} href={brand.href} target="_blank" rel="noopener noreferrer" aria-label={brand.name}>
                      <img src={brand.src} alt="" className="h-6 w-auto brightness-0" />
                    </a>
                  ))}
                </div>
                <SocialLinks size={22} className="mt-6 justify-center gap-6" itemClassName="text-ink/50 hover:text-brand" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
