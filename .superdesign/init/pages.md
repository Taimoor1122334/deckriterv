# Page dependency trees

## / (Home)
Entry: src/pages/Home.tsx
Dependencies:
- src/components/anim.tsx
- src/components/CtaSection.tsx
  - src/components/anim.tsx
- src/components/CareSheetLink.tsx
- src/components/SpecSheetLink.tsx
- src/lib/useHeroCrowding.ts
- src/data/site.ts
- src/lib/utils.ts
- src/assets/images (generated)

Shared shell (not imported by the page, mounted in App):
- src/components/Nav.tsx
- src/components/Footer.tsx
- src/components/Logo.tsx
- src/components/SocialLinks.tsx

## /application/:slug
Entry: src/pages/ApplicationPage.tsx
Dependencies:
- src/components/anim.tsx
- src/components/CtaSection.tsx
- src/components/SwatchViewer.tsx
- src/components/CareSheetLink.tsx
- src/components/SpecSheetLink.tsx
- src/components/WarrantyLink.tsx
- src/data/applications.ts
- src/data/site.ts
- src/lib/utils.ts
- src/lib/useHeroCrowding.ts

## /who-we-are
Entry: src/pages/WhoWeAre.tsx
Dependencies:
- src/components/anim.tsx
- src/components/CtaSection.tsx
- src/lib/utils.ts

## /faqs
Entry: src/pages/Faqs.tsx
Dependencies:
- src/components/anim.tsx
- src/components/CtaSection.tsx
- src/components/BrochureLink.tsx
- src/components/CareSheetLink.tsx
- src/components/WarrantyLink.tsx
- src/components/Logo.tsx
- src/data/faqs.ts
- src/data/site.ts
- src/lib/utils.ts

## /contact
Entry: src/pages/Contact.tsx
Dependencies:
- src/components/anim.tsx
- src/components/BrochureLink.tsx
- src/components/CareSheetLink.tsx
- src/components/WarrantyLink.tsx
- src/components/SocialLinks.tsx
- src/data/site.ts
- src/lib/utils.ts
