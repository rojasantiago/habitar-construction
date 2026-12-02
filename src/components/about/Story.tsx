import type { Dictionary } from "@/lib/i18n/types";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

// Le texte seul, sans photo : c'est l'histoire de la famille qui parle.
export function Story({ dict }: { dict: Dictionary }) {
  return (
    <section className="overflow-hidden bg-white py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto flex max-w-3xl flex-col gap-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            <span className="h-px w-6 bg-current opacity-60" />
            {dict.about.heroEyebrow}
          </span>
          <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            {dict.about.storyTitle}
          </h2>
          {dict.about.storyParagraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-slate-600">
              {p}
            </p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
