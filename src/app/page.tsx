// import Image from "next/image";
import Link from "next/link";
import ShimmerOverlay from "@/components/motifs/ShimmerOverlay";
import GlowBlobs from "@/components/motifs/GlowBlobs";
import { FadeIn } from "@/components/FadeIn";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import InViewClass from "@/components/InViewClass";
import Sunburst from "@/components/motifs/Sunburst";
import Aurora from "@/components/motifs/Aurora";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full overflow-hidden hero hero-bg">
        <FadeIn className="absolute inset-0 noise" duration={0.8} />
        <Aurora />
        <GlowBlobs variant="neutral" />
        <FadeIn duration={1.2} className="absolute -right-40 -top-40 w-[680px] rotate-[12deg]">
          <Sunburst spinSeconds={120} />
        </FadeIn>
        <ShimmerOverlay />
        <div className="absolute inset-0 dawn-sweep" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="leaf-shadow" aria-hidden />
        <div className="absolute inset-0 flex items-end sm:items-center">
          <FadeIn className="container pb-10 sm:pb-0 stack-md" y={24} duration={0.7}>
            <h1 className="font-serif text-white tracking-tight leading-tight text-balance text-[clamp(2.25rem,6vw,3.75rem)]">
              Therapy for healing. Coaching for performance.
            </h1>
            <p className="measure text-white/85 text-sm sm:text-base">
              Offering individual psychotherapy, ketamine‑assisted psychotherapy, and ADHD treatment to help you find healing, purpose, and a renewed sense of self. We also offer mental skills training for athletes to help with their performance.
            </p>
            {/* Hero badges */}
            <div className="flex flex-wrap gap-2 mt-1">
              <span className="badge-dark">Evidence‑based care</span>
              <span className="badge-dark">Ultramarathoner‑led mindset</span>
              <span className="badge-dark">Twin Cities • Minnesota</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/therapy" className="btn btn-ghost btn-lg" aria-pressed="false">
                Explore Therapy & KAP
              </Link>
              <Link href="/coaching" className="btn btn-primary btn-lg" aria-pressed="false">
                Explore Mindset Coaching
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Trusted by band */}
      <section className="py-3 bg-white/60 backdrop-blur-sm border-y border-black/5">
        <div className="container flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] sm:text-xs text-black/55">
          <span className="uppercase tracking-wide">Trusted by</span>
          <span className="opacity-70">Clinicians</span>
          <span className="opacity-70">Athletes</span>
          <span className="opacity-70">Founders</span>
        </div>
      </section>

      {/* Two corners preview */}
      <section className="section tint-neutral">
        <div className="divider mb-8" />
        <div className="container grid sm:grid-cols-2 gap-6">
          <InViewClass className="card" threshold={0.2}>
            <h2 className="font-serif text-xl">Transformative Ketamine-Assisted Psychotherapy</h2>
            <p className="mt-2 text-sm opacity-80 measure">
              Individual therapy, KAP, and integration to help you heal and renew.
            </p>
            <Link href="/therapy" className="btn mt-4 btn-primary spark">Schedule free consult</Link>
          </InViewClass>
          <InViewClass className="card card-dark" threshold={0.2}>
            <h2 className="font-serif text-xl">Train your mind like an ultramarathoner</h2>
            <p className="mt-2 text-sm text-white/80 measure">
              Focus, stress resilience, grit, and recovery you can measure.
            </p>
            <Link href="/coaching" className="btn mt-4 btn-ghost">Book discovery call</Link>
          </InViewClass>
        </div>
      </section>
    </main>
  );
}
