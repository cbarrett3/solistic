export const metadata = { title: "Conditions We Treat — Solistic Health" };

import { conditions } from "@/data/conditions";
import Aurora from "@/components/motifs/Aurora";
import Sunburst from "@/components/motifs/Sunburst";
import { FadeIn } from "@/components/FadeIn";
import InViewClass from "@/components/InViewClass";
import ShimmerOverlay from "@/components/motifs/ShimmerOverlay";

export default function ConditionsPage() {
  return (
    <main>
      <section className="section relative overflow-hidden bg-therapy on-light">
        <Aurora />
        <FadeIn duration={1} className="absolute -left-40 -top-40 w-[620px] rotate-[-4deg]">
          <Sunburst spinSeconds={150} />
        </FadeIn>
        <FadeIn className="container stack-md" y={12}>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">Conditions We Treat</h1>
          <p className="measure opacity-85">Our integrative approach combines evidence‑based therapies with holistic practices to address both symptoms and underlying causes. We treat the whole person—mind, body, and spirit.</p>
        </FadeIn>
        <ShimmerOverlay />
      </section>

      <section className="section">
        <div className="container grid md:grid-cols-2 gap-6">
          {conditions.map((c) => (
            <InViewClass key={c.slug} className="card" threshold={0.2}>
              <h2 className="font-serif text-xl on-light">{c.title}</h2>
              <p className="mt-2 text-sm opacity-90">{c.summary}</p>
              <ul className="mt-3 text-sm opacity-90 space-y-1 list-disc pl-5">
                {c.howWeHelp.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </InViewClass>
          ))}
        </div>
      </section>
    </main>
  );
}


