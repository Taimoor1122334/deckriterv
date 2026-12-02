import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "./anim";

export type Swatch = { name: string; group?: string; thumb: string; img: string; tint: string };

// Catalog sample at its own size. Stretching these crops makes the pattern blurry.
export default function SwatchViewer({ swatches, thumbsPerRow = 3 }: { swatches: Swatch[]; thumbsPerRow?: number; wide?: boolean }) {
  const [active, setActive] = useState(0);
  const p = swatches[active];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
      <Reveal>
        <div className="relative flex aspect-[4/3] max-h-[460px] min-h-[280px] w-full items-center justify-center overflow-hidden bg-[#1a1c1f] ring-1 ring-white/10">
          <AnimatePresence mode="popLayout">
            <motion.div key={p.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }} className="absolute inset-0 flex items-center justify-center p-4">
              <img
                src={p.img}
                alt={`${p.name} flooring swatch`}
                draggable={false}
                className="max-h-full max-w-full select-none object-contain"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 bg-black/40 px-3 py-2 text-[10px] uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-light" /> {p.group ?? "Swatch"}
          </div>
        </div>
      </Reveal>

      <div className="flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}>
            <div className="text-3xl font-bold text-white md:text-4xl">{p.name}</div>
            {p.group && <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">{p.group}</div>}
          </motion.div>
        </AnimatePresence>
        <div className="mt-6 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(thumbsPerRow, 2)}, minmax(0,1fr))` }}>
          {swatches.map((t, i) => (
            <button key={t.name} onClick={() => setActive(i)} className={`group relative block text-left transition ${active === i ? "" : "opacity-70 hover:opacity-100"}`}>
              <div className="relative flex aspect-square max-h-44 items-center justify-center overflow-hidden bg-[#1a1c1f] ring-1 ring-white/10">
                <img src={t.thumb} alt={`${t.name} swatch`} className="max-h-full max-w-full object-contain" />
                {active === i && <motion.span layoutId="swRing" className="absolute inset-0 ring-2 ring-inset ring-brand-light" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-white/80">{t.name}</span>
                {active === i && <span className="h-1.5 w-1.5 rounded-full bg-brand-light" />}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
