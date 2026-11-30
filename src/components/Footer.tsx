import { Link } from "react-router-dom";
import { BookOpen, Broom, FilePdf, MapPin, Phone, SealCheck } from "@phosphor-icons/react";
import { ADDRESS_LINE, MAPS, SITE, contactLink } from "../data/site";
import BrochureLink from "./BrochureLink";
import CareSheetLink from "./CareSheetLink";
import SpecSheetLink from "./SpecSheetLink";
import WarrantyLink from "./WarrantyLink";
import SocialLinks from "./SocialLinks";
import Logo from "./Logo";

const FAMILY = [
  { name: "DeckRite", href: "https://deckrite.com", src: new URL("../assets/family/deckrite-light.png", import.meta.url).href },
  { name: "MariDeck", href: "https://marideck.net", src: new URL("../assets/family/marideck-light.png", import.meta.url).href },
];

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

        <div className="flex flex-col items-start justify-between gap-6 pt-8 md:flex-row md:items-center">
          <span className="text-xs">© {new Date().getFullYear()} {SITE.company}. All rights reserved.</span>
          <span className="flex items-center gap-8">
            {FAMILY.map((brand) => (
              <a key={brand.name} href={brand.href} target="_blank" rel="noopener noreferrer" aria-label={brand.name} className="opacity-80 transition hover:opacity-100">
                <img src={brand.src} alt="" className="h-7 w-auto" />
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
