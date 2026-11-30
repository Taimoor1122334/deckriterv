# DeckRite RV — family design system

DeckRite RV is the RV flooring line of DeckRite LLC (North Little Rock, Arkansas). This system makes the RV site feel like the same company as [deckrite.com](https://deckrite.com) and [marideck.net](https://marideck.net). It is inspired by those sites. It is not a copy of either page.

deckrite.com is the preferred reference. marideck.com is an unrelated product and must not be used. The marine sister brand is https://marideck.net.

## Product

OEM-only vinyl flooring for RV interiors, toy hauler garages, enclosed trailers, ramps, and exterior decks. Current OEM examples: Winnebago, Airstream, Rich Trailers. Never name Jayco as a customer. Never add a public-retail or "buy online" call to action. Do not invent retailer names.

Phone: 888-450-DECK (3325), tel:+18884503325. Email: deckritesupport@deckrite.com. Address: 3912 East Progress, North Little Rock, AR 72114.

Products to keep: ULTRA woven PVC (interiors), Shield RV (garages / sport utility), DeckRite Plank (ramps and decks).

## Family chrome (use this for every new draft)

Taken from deckrite.com's computed brand, then adapted for RV.

- Page background: `#ffffff`
- Warm section background: `#f6f3ee` (sand)
- Navy: `#053975`
- Navy dark: `#032650`
- Ink / body text: `#1f2933`
- Muted text: `#475569`
- Hairline: `#e2e8f0`
- Rose accent: `#c3364c` (family rose from deckrite.com). Use it for small rules, active states, and one primary button. Do not introduce pink, purple, teal gradients, or neon.
- Teal `#6ad0ca` may appear only as a tiny secondary chip if needed. Do not build the page around it.
- RV product red `#9b1c1f` may remain on the existing logo artwork only. Do not paint large UI areas with it.

Type

- UI and headlines: `"DM Sans", system-ui, sans-serif`. Weights 400, 500, 600, 700.
- Do not use Instrument Serif, Manrope, or a decorative script.
- Headlines are bold, tight, and shorter than the current site. One line of supporting text under the headline. No giant italic second line.

Layout

- Full-bleed width with side padding about `clamp(1.5rem, 2.4vw, 4.5rem)`. No narrow centered magazine column.
- Square corners. No pill cards, no large rounded photo frames.
- Light manufacturer site: white header, white or sand sections, photography carrying the color. Dark bands are limited to the family top bar and the footer.
- Hero pattern from deckrite.com: a wide photo with a white fade from the left into the image, headline and short proof points on the light side, not white type over a dark full-bleed overlay.

Header — required on every new page

1. Family top bar, always visible, about 36px, background `#032650`, white text at 12px. Left to right: DeckRite (https://deckrite.com), MariDeck (https://marideck.net), DeckRite RV (current page, not a link, shown with a rose underline). Right side: 888-450-DECK. This bar does not collapse on scroll.
2. Main header on white, with a bottom hairline `#e2e8f0`. Logo on the left, text links in navy (Applications, Who We Are, FAQs, Contact), and one rose rectangular button: OEM Inquiry.
3. The DeckRite RV logo file is a white wordmark. On this light header it must sit on a navy plate (`#032650`), never directly on white. Do not redraw the logo, do not use initials, and do not invent a new mark.

Buttons

- Primary: rose `#c3364c` fill, white DM Sans, uppercase tracking, square.
- Secondary: navy outline on white, square.

Footer

- Navy dark `#032650`, white DM Sans, three link columns, phone and address, sister names repeated. Same logo-on-navy treatment.

Motion

- Quiet. No marquee, no spinning call badge, no giant scroll-driven type. Simple fade or none.

## What must stay

- Real DeckRite RV logo image in every logo position.
- OEM inquiry as the commercial action.
- The three applications and their product names.
- Color-chart, spec-sheet, care, and warranty mentions may stay as text links. Do not invent new products.

## Legacy site (reproduction baseline only)

The current built site is a dark editorial page: ink `#131416`, paper `#f7f5f1`, brand `#9b1c1f`, Manrope plus Instrument Serif italic, full-viewport dark hero, collapsing utility bar, marquee, and a texture viewer. Use those details only when the prompt says to reproduce the current page. Do not carry them into a family-direction draft.
