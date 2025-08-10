export const metadata = {
  title: "Mindset Coaching — Solistic Health",
};

// server component page; motion is encapsulated in client child components
import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import Sunburst from "@/components/motifs/Sunburst";
import Aurora from "@/components/motifs/Aurora";
import GlowBlobs from "@/components/motifs/GlowBlobs";
import MicroIcon from "@/components/MicroIcon";

export default function CoachingPage() {
  return (
    <main>
      <section className="section relative overflow-hidden bg-coaching on-dark">
        <Aurora />
        <GlowBlobs variant="coaching" />
        {/* Ambient image with halftone texture for color depth */}
        <div className="absolute inset-0 hidden sm:block" aria-hidden>
          <Image
            src="https://images.unsplash.com/photo-1519223089739-8d6b54e3a3b2?q=80&w=2400&auto=format&fit=crop"
            alt="Twin Cities nature"
            fill
            className="object-cover opacity-[.18] [filter:blur(6px)]"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(1px 1px at 2px 2px, rgba(0,0,0,0.08) 0.5px, transparent 0.5px)",
              backgroundSize: "6px 6px",
              opacity: 0.15,
            }}
          />
        </div>
        <FadeIn duration={1} className="absolute -right-40 -top-48 w-[620px] rotate-[8deg]">
          <Sunburst />
        </FadeIn>
        <FadeIn className="container stack-md" y={12} duration={0.5}>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight on-dark">Mindset Coaching</h1>
          <p className="measure text-white/85">Train your mind like an ultramarathoner: attention, stress mechanics, grit, and recovery.</p>
          {/* Hero badges */}
          <div className="flex flex-wrap gap-2">
            <span className="badge-dark inline-flex items-center gap-1"><span aria-hidden>🏁</span> Race‑ready systems</span>
            <span className="badge-dark inline-flex items-center gap-1"><span aria-hidden>⏱️</span> Stress resets</span>
            <span className="badge-dark inline-flex items-center gap-1"><span aria-hidden>📈</span> Sustainable output</span>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="btn btn-ghost pulse-ring">Book discovery call</Link>
          </div>
        </FadeIn>
        <div className="accent-glow" aria-hidden />
      </section>

      <section className="section tint-coaching">
        <div className="divider mb-8" />
        <div className="container grid sm:grid-cols-3 gap-6">
          <RevealOnScroll className="card" amount={0.2}>
            <h2 className="font-serif text-lg">1:1 Coaching</h2>
            <p className="mt-2 text-sm opacity-80">Six to twelve weeks. Weekly sessions and measurable progress.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1 text-xs bg-white/70 border border-black/10 rounded-full px-2 py-1 text-black/80"><MicroIcon name="attention" /> Attention</span>
              <span className="inline-flex items-center gap-1 text-xs bg-white/70 border border-black/10 rounded-full px-2 py-1 text-black/80"><MicroIcon name="grit" /> Grit</span>
              <span className="inline-flex items-center gap-1 text-xs bg-white/70 border border-black/10 rounded-full px-2 py-1 text-black/80"><MicroIcon name="recovery" /> Recovery</span>
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="card" amount={0.2}>
            <h2 className="font-serif text-lg">Executive Performance</h2>
            <p className="mt-2 text-sm opacity-80">Focus, decision-making, and sustainable output.</p>
          </RevealOnScroll>
          <RevealOnScroll className="card" amount={0.2}>
            <h2 className="font-serif text-lg">Workshops & Speaking</h2>
            <p className="mt-2 text-sm opacity-80">Teams and events. Practical systems and energy management.</p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Athlete-specific coaching */}
      <section className="section">
        <div className="container grid sm:grid-cols-2 gap-6">
          <RevealOnScroll className="card" amount={0.2}>
            <h2 className="font-serif text-xl">Mental health for athletes</h2>
            <p className="mt-2 text-sm opacity-80">Support for mood, anxiety, recovery, and life‑balance challenges that impact training and competition.</p>
            <ul className="mt-3 text-sm opacity-90 space-y-1 list-disc pl-5">
              <li>Stress and anxiety management</li>
              <li>Somatic and mindfulness tools for nervous‑system regulation</li>
              <li>Identity, meaning, and life balance outside of sport</li>
            </ul>
          </RevealOnScroll>
          <RevealOnScroll className="card" amount={0.2}>
            <h2 className="font-serif text-xl">Mental coaching for athletes</h2>
            <p className="mt-2 text-sm opacity-80">Performance psychology to sharpen attention, manage internal stress, and execute under pressure.</p>
            <ul className="mt-3 text-sm opacity-90 space-y-1 list-disc pl-5">
              <li>Attention/energy systems and pre‑performance routines</li>
              <li>Stress mechanics and in‑the‑moment reset strategies</li>
              <li>Grit, confidence, and post‑performance review loops</li>
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      {/* Athlete toolset micro-grid */}
      <section className="section">
        <div className="container">
          <div className="card">
            <h2 className="font-serif text-xl on-light">Athlete toolset</h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="rounded-lg border border-black/10 p-3 bg-white/80"><span className="inline-flex items-center gap-2"><MicroIcon name="attention" /> Attention systems</span></div>
              <div className="rounded-lg border border-black/10 p-3 bg-white/80"><span className="inline-flex items-center gap-2"><MicroIcon name="reset" /> Reset protocol</span></div>
              <div className="rounded-lg border border-black/10 p-3 bg-white/80"><span className="inline-flex items-center gap-2"><MicroIcon name="grit" /> Grit loops</span></div>
              <div className="rounded-lg border border-black/10 p-3 bg-white/80"><span className="inline-flex items-center gap-2"><MicroIcon name="recovery" /> Recovery index</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Case snapshots */}
      <section className="section">
        <div className="container grid sm:grid-cols-3 gap-6">
          <div className="card">
            <h2 className="font-serif text-lg">Race prep</h2>
            <p className="mt-2 text-sm opacity-80">Dialed pre‑race routine and in‑race reset plan led to calm starts and strong finishes.</p>
          </div>
          <div className="card">
            <h2 className="font-serif text-lg">Comeback</h2>
            <p className="mt-2 text-sm opacity-80">From injury spiral to consistent training by building robust identity and better recovery habits.</p>
          </div>
          <div className="card">
            <h2 className="font-serif text-lg">Executive</h2>
            <p className="mt-2 text-sm opacity-80">Pressure‑proofed decision windows and sustainable output through attention training.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card">
            <h2 className="font-serif text-xl on-light">Coaching Pricing</h2>
            <ul className="mt-3 text-sm opacity-90 space-y-1">
              <li>60‑minute mental performance session — $100</li>
              <li>30‑minute mental performance session — $50</li>
            </ul>
          </div>
        </div>
      </section>

    </main>
  );
}

