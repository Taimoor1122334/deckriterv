# Extractable components

## Layout
- Nav — `src/components/Nav.tsx` — fixed header on every page. Props: none.
- Footer — `src/components/Footer.tsx` — site footer on every page. Props: none.
- Logo — `src/components/Logo.tsx` — `variant`: nav | footer | inline.
- CtaSection — `src/components/CtaSection.tsx` — closing OEM band. Props: `action` label + link.

## Basic
- Btn — `src/components/anim.tsx` — primary and ghost buttons.
- Eyebrow — `src/components/anim.tsx` — small uppercase label with a brand rule.
- SwatchViewer — `src/components/SwatchViewer.tsx` — large color sample plus thumbs. Used on application pages.

Skip PDF link wrappers (WarrantyLink, SpecSheetLink, CareSheetLink, BrochureLink) for visual extraction; they are anchors, not layout.
