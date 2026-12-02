import { HeartHandshake, Users, FileCheck, HardHat } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

// Famille, equipe, soumission expliquee, chantier tenu.
const icons = [HeartHandshake, Users, FileCheck, HardHat];

export function WhyUs({ dict }: { dict: Dictionary }) {
  const h = dict.home;

  return (
    <section className="overflow-hidden bg-white py-24 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        {/* Le message, a gauche */}
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            <span className="h-px w-6 bg-current opacity-60" />
            {h.whyEyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900 text-balance sm:text-4xl">
            {h.whyTitle}
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            {h.whySubtitle}
          </p>
        </Reveal>

        {/* Les quatre raisons, a droite */}
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {h.whyItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} delay={i * 80} className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-base font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
