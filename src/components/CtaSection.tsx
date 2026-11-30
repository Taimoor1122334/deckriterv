import { Btn, Reveal } from "./anim";
import { SITE } from "../data/site";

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
}: CtaProps) {
  return (
    <section id={id} className="bg-brand text-white">
      <div className="mx-auto grid site items-center gap-8 py-16 md:grid-cols-[1.4fr_auto] md:py-20">
        <div>
          <p className="text-sm font-semibold text-white/75">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
            {titleA}<br />{titleB}
          </h2>
          <Reveal delay={0.15}><p className="mt-4 max-w-xl text-white/75">{text}</p></Reveal>
        </div>
        <Reveal delay={0.2} className="flex flex-wrap items-center gap-3">
          {action && <Btn to={action.to} state={action.state} variant="ghost">{action.label}</Btn>}
          <a href={SITE.phone.href} className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand transition hover:bg-paper">
            {SITE.phone.vanity}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
