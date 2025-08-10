"use client";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import InViewClass from "@/components/InViewClass";
import Sunburst from "@/components/motifs/Sunburst";
import Aurora from "@/components/motifs/Aurora";

import { useEffect, useState } from "react";
import SegmentedToggle from "@/components/SegmentedToggle";
import { coreServices, serviceOptions } from "@/data/services";
import MiniIcon from "@/components/MiniIcon";
import FAQChip from "@/components/FAQChip";
import ShimmerOverlay from "@/components/motifs/ShimmerOverlay";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import QuoteBand from "@/components/QuoteBand";
import GlowBlobs from "@/components/motifs/GlowBlobs";
import Image from "next/image";

export default function TherapyPage() {
  const [selected, setSelected] = useState<"kap-intro" | "kap-session" | "therapy" | "integration">("kap-intro");
  const [allowMotion, setAllowMotion] = useState(true);
  // Deep link support: /therapy?section=kap-session
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const section = url.searchParams.get("section");
    if (section === "kap-session" || section === "kap-intro" || section === "therapy" || section === "integration") {
      setSelected(section);
    }
  }, []);
  // Respect reduced motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAllowMotion(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return (
    <main>
      <ScrollProgressBar />
      <section className="section relative overflow-hidden bg-therapy on-light">
        <Aurora />
        <GlowBlobs variant="therapy" />
        <FadeIn duration={1} className="absolute -left-40 -top-40 w-[620px] rotate-[-6deg]">
          <Sunburst spinSeconds={120} />
        </FadeIn>
        <FadeIn duration={1.2} className="absolute -right-40 -top-40 w-[480px] rotate-[10deg] opacity-30">
          <Sunburst spinSeconds={180} />
        </FadeIn>
        {allowMotion && (
          <video
            className="absolute inset-0 hidden sm:block object-cover opacity-[.18] pointer-events-none"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            // Replace this path with an actual 2–3s nature clip in public/media
            src="/media/nature-broll.mp4"
            aria-hidden
          />
        )}
        {/* Halftone image slot fallback when no b-roll is present; blurred Unsplash background */}
        <div className="absolute inset-0 hidden sm:block" aria-hidden>
          <Image
            src="https://images.unsplash.com/photo-1545259741-2ea3ebf61fa5?q=80&w=2400&auto=format&fit=crop"
            alt="Twin Cities"
            fill
            className="object-cover opacity-[.18] [filter:blur(6px)]"
            priority
          />
          <div className="absolute inset-0" style={{
            backgroundImage:
              "radial-gradient(1px 1px at 2px 2px, rgba(0,0,0,0.08) 0.5px, transparent 0.5px)",
            backgroundSize: "6px 6px",
            opacity: 0.15,
          }} />
        </div>
        <FadeIn className="container stack-md" y={12} duration={0.5}>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight on-light">Therapy & Ketamine-Assisted Psychotherapy</h1>
          <p className="measure opacity-80">
            Individual psychotherapy, ketamine-assisted psychotherapy, and psychedelic integration to help you heal, find purpose, and renew your sense of self.
          </p>
          <div className="flex gap-3">
            <Link href="/contact" className="btn btn-primary">Schedule free consultation</Link>
          </div>
        </FadeIn>
        <div className="accent-glow" aria-hidden />
        <ShimmerOverlay />
        {/* Sticky mobile CTA */}
        <div className="fixed left-0 right-0 bottom-3 z-40 px-4 sm:hidden">
          <Link href="/contact" className="btn btn-primary w-full" aria-pressed="false">Free 15‑min consult</Link>
        </div>
      </section>

      <section className="section tint-therapy">
        <div className="divider mb-8" />
        <div className="container stack-md">
          <InViewClass className="card" threshold={0.2}>
            <h2 className="font-serif text-xl on-light">Core Services</h2>
            <div className="mt-3 grid sm:grid-cols-2 gap-4">
              {coreServices
                .filter((s) => s.slug !== "coaching")
                .map((s) => (
                  <div key={s.slug} className="rounded-lg border border-black/10 p-4">
                    <div className="font-medium">{s.title}</div>
                    <div className="mt-1 text-sm opacity-80">{s.summary}</div>
                  </div>
                ))}
            </div>
          </InViewClass>

          {/* Outcomes you'll notice */}
          <InViewClass className="card" threshold={0.2}>
            <h2 className="font-serif text-xl on-light">Outcomes you’ll notice</h2>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm opacity-90 list-disc pl-5">
              <li>More present, less overwhelmed in daily life</li>
              <li>Better sleep and calmer nervous system</li>
              <li>Clear goals and a plan that actually fits</li>
              <li>Healthier boundaries with people and tech</li>
              <li>Lower reactivity; faster resets when stressed</li>
              <li>More meaning, laughter, and energy for what matters</li>
            </ul>
          </InViewClass>

          {/* First month timeline */}
          <div className="card">
            <h2 className="font-serif text-xl on-light">What a first month looks like</h2>
            <ol className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <li className="p-3 rounded-lg bg-white/70 border border-black/10">
                <div className="text-xs font-semibold opacity-70">Week 1</div>
                <div className="mt-1 text-sm">Intake & roadmap</div>
              </li>
              <li className="p-3 rounded-lg bg-white/70 border border-black/10">
                <div className="text-xs font-semibold opacity-70">Week 2</div>
                <div className="mt-1 text-sm">Foundations: sleep, stress, supports</div>
              </li>
              <li className="p-3 rounded-lg bg-white/70 border border-black/10">
                <div className="text-xs font-semibold opacity-70">Week 3</div>
                <div className="mt-1 text-sm">Core work: patterns, skills, and practice</div>
              </li>
              <li className="p-3 rounded-lg bg-white/70 border border-black/10">
                <div className="text-xs font-semibold opacity-70">Week 4</div>
                <div className="mt-1 text-sm">Review & next steps</div>
              </li>
            </ol>
          </div>

          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg on-light">Details</h3>
            <SegmentedToggle
              options={[
                { label: "KAP Intro", value: "kap-intro" },
                { label: "KAP Session", value: "kap-session" },
                { label: "Therapy", value: "therapy" },
                { label: "Integration", value: "integration" },
              ]}
              value={selected}
              onChange={(v) => setSelected(v as "kap-intro" | "kap-session" | "therapy" | "integration")}
            />
          </div>

          {selected === "kap-intro" && (
            <div id="panel-kap-intro" role="tabpanel" className="card">
              <h4 className="font-medium">KAP pathway & pricing</h4>
              <ul className="mt-3 text-sm opacity-90 space-y-2">
                {serviceOptions.kap.flow.map((i, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-black/60">
                      {i.label.includes("evaluation") ? (
                        <MiniIcon name="stethoscope" />
                      ) : i.label.toLowerCase().includes("session") ? (
                        <MiniIcon name="calendar" />
                      ) : (
                        <MiniIcon name="clipboard" />
                      )}
                    </span>
                    <span>
                      {i.label} — {i.price} {i.note ? <span className="opacity-60">({i.note})</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <FAQChip
                  question="Is KAP right for me?"
                  answer="KAP may be considered for adults who have not responded well to traditional treatments. We complete a diagnostic assessment and collaborate with a medical prescriber to review eligibility and safety."
                />
              </div>
            </div>
          )}
          {selected === "kap-session" && (
            <div id="panel-kap-session" role="tabpanel" className="card">
              <p className="text-sm opacity-90">3‑hour guided KAP session with therapeutic support, integration planning, and follow-up resources. Medication is prescribed by a collaborating clinician.</p>
            </div>
          )}
          {selected === "therapy" && (
            <div id="panel-therapy" role="tabpanel" className="card">
              <h4 className="font-medium">Individual psychotherapy</h4>
              <ul className="mt-3 text-sm opacity-90 space-y-1">
                {serviceOptions.psychotherapy.flow.map((i, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <MiniIcon name="calendar" />
                    <span>{i.label} — {i.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {selected === "integration" && (
            <div id="panel-integration" role="tabpanel" className="card">
              <h4 className="font-medium">Integration sessions</h4>
              <ul className="mt-3 text-sm opacity-90 space-y-1">
                {serviceOptions.integration.flow.map((i, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <MiniIcon name="calendar" />
                    <span>{i.label} — {i.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <InViewClass className="card" threshold={0.2}>
            <h2 className="font-serif text-xl on-light">Safety & Eligibility</h2>
            <p className="mt-2 text-sm opacity-90">Screening with collaborating prescriber, preparation, guided dosing, and integration. We do not dispense medications.</p>
          </InViewClass>

          <FadeIn className="card">
            <h2 className="font-serif text-xl on-light">Insurance & Cost</h2>
            <p className="mt-2 text-sm opacity-90">Insurances accepted through our clinic, Catalyst Insight Collective:</p>
            <ul className="mt-2 text-sm opacity-90 grid sm:grid-cols-2 gap-x-6 list-disc pl-5">
              <li>Health Partners / Cigna</li>
              <li>UCare</li>
              <li>United HealthCare</li>
              <li>Medica</li>
              <li>Optum / United Behavioral Health</li>
              <li>Blue Cross Blue Shield / Anthem</li>
              <li>MN Medical Assistance</li>
              <li>Medicare</li>
            </ul>
            <p className="mt-3 text-sm opacity-75">The best way to ensure coverage is to verify in‑network status with your insurance prior to the initial session.</p>
            <p className="text-sm opacity-75">If cost is a barrier, please reach out to discuss sliding‑scale options.</p>
          </FadeIn>

          <InViewClass className="card" threshold={0.2}>
            <h2 className="font-serif text-xl on-light">FAQs</h2>
            <div className="mt-3 grid sm:grid-cols-2 gap-4">
              <FAQChip
                question="What can I expect in my first session?"
                answer="We’ll get to know you, clarify goals, and begin a plan. You’ll leave with a next step and a sense of what working together will look like."
              />
              <FAQChip
                question="How long are sessions?"
                answer="Individual psychotherapy sessions last 45–55 minutes. Ketamine sessions last 2–3 hours. Mental performance sessions are 30–55 minutes based on need."
              />
              <FAQChip
                question="How will I know if therapy is working?"
                answer="You’ll start to notice change—trying new things, laughing more, feeling present, and thinking/feeling differently. We’ll check in regularly to ensure progress and adjust if therapy isn’t helping."
              />
              <FAQChip
                question="How long does therapy typically last?"
                answer="Duration varies by goals and needs. Some people see changes in a few weeks; others benefit from ongoing work. We’ll revisit fit and timeline as we go."
              />
              <FAQChip
                question="What is ketamine‑assisted psychotherapy?"
                answer="KAP combines ketamine medicine with psychotherapy in a structured pathway (screening, prep, dosing, and integration). See the Ketamine Education document for the full process."
              />
              <FAQChip
                question="Where is your office, and do you offer online sessions?"
                answer="We’re located in Saint Anthony, MN (next to NE Minneapolis). Sessions can be in person or online—whichever you prefer."
              />
            </div>
          </InViewClass>
        </div>
      </section>

      {/* Quote band */}
      <QuoteBand quote="Move toward what matters." />
    </main>
  );
}

