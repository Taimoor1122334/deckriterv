import { Reveal } from "./anim";

export type Swatch = { name: string; group?: string; thumb: string; img: string; tint: string };
export type SwatchFact = { label: string; value: string };

// Catalog samples, shown near their photo size so the pattern stays sharp.
export default function SwatchViewer({ swatches, facts = [] }: { swatches: Swatch[]; facts?: SwatchFact[]; thumbsPerRow?: number; wide?: boolean }) {
  return (
    <div className="grid gap-x-8 gap-y-12 bg-paper p-6 text-ink sm:p-8 md:p-10 sm:grid-cols-2 xl:grid-cols-4">
      {swatches.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.05}>
          <article>
            <div className="aspect-square overflow-hidden bg-white ring-1 ring-ink/10">
              <img src={t.img} alt={`${t.name} flooring sample`} draggable={false} className="h-full w-full object-cover" />
            </div>
            <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-ink">{t.name}</h3>
            {t.group && <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink/45">{t.group}</p>}
            {facts.length > 0 && (
              <dl className="mt-4 border-t border-ink/10 text-sm">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-ink/10 py-2">
                    <dt className="text-[11px] uppercase tracking-wider text-ink/45">{fact.label}</dt>
                    <dd className="text-ink/80">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        </Reveal>
      ))}
    </div>
  );
}
