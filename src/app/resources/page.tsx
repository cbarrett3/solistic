"use client";

import Aurora from "@/components/motifs/Aurora";
import Sunburst from "@/components/motifs/Sunburst";
import { FadeIn } from "@/components/FadeIn";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import type { Video } from "@/components/VideoGrid";
import { useState } from "react";
import { therapyVideos as therapyList } from "@/data/videos";
import Link from "next/link";
import VideosChip from "@/components/VideosChip";
import SegmentedToggle from "@/components/SegmentedToggle";
import { useEffect } from "react";

const therapyVideos: Video[] = therapyList;
export default function ResourcesPage() {
  const [mode, setMode] = useState<"therapy" | "coaching">("therapy");
  // Deep link: /resources?mode=coaching
  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = new URL(window.location.href).searchParams.get("mode");
    if (m === "coaching" || m === "therapy") setMode(m);
  }, []);
  return (
    <main>
      {/* Hero */}
      <section className="section relative overflow-hidden bg-therapy on-light">
        <Aurora />
        <FadeIn duration={1} className="absolute -left-40 -top-40 w-[620px] rotate-[-4deg]">
          <Sunburst />
        </FadeIn>
        <FadeIn className="container stack-md" y={12}>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">Resources & Learning</h1>
          <p className="measure opacity-85">Curated guides, articles, and videos across Therapy & KAP and Mindset Coaching.</p>
          <SegmentedToggle
            options={[
              { label: "Therapy", value: "therapy" },
              { label: "Coaching", value: "coaching" },
            ]}
            value={mode}
            onChange={(v) => setMode(v as "therapy" | "coaching")}
          />
        </FadeIn>
      </section>

      {/* Therapy corner */}
      {mode === "therapy" && (
      <section className="section bg-therapy/40 on-light">
        <div className="container stack-md">
          <h2 className="font-serif text-2xl on-light">Therapy & KAP</h2>
          <p className="opacity-80 measure">Research explainers, preparation/integration, and educational videos.</p>
          <VideosChip videos={therapyVideos} id="therapy-videos" />
          <div>
            <Link href="#therapy-videos" className="link-underline">View all therapy videos →</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <RevealOnScroll className="card" amount={0.2}>
              <h3 className="font-serif text-lg">Consultation for KAP therapists</h3>
              <p className="mt-2 text-sm opacity-80">Case consultation and practice development for clinicians offering ketamine‑assisted psychotherapy.</p>
              <div className="mt-4">
                <Link href="/contact" className="btn btn-primary">Request consultation</Link>
              </div>
            </RevealOnScroll>
            <RevealOnScroll className="card" amount={0.2}>
              <h3 className="font-serif text-lg">Ketamine training</h3>
              <p className="mt-2 text-sm opacity-80">Training with our partners at Catalyst Insight Collective.</p>
              <div className="mt-4">
                <a href="https://www.catalystinsightcollective.com/training" target="_blank" rel="noopener noreferrer" className="btn btn-primary">View trainings</a>
              </div>
            </RevealOnScroll>
          </div>
          <div>
            <Link href="/therapy" className="link-underline">Explore Therapy & KAP →</Link>
          </div>
        </div>
      </section>
      )}

      {/* Coaching corner */}
      {mode === "coaching" && (
      <section className="section bg-coaching/60 on-dark">
        <div className="container stack-md">
          <h2 className="font-serif text-2xl on-light">Mindset Coaching</h2>
          <p className="opacity-80 measure">Attention training, stress mechanics, grit and recovery systems.</p>
          <div className="grid sm:grid-cols-3 gap-6">
            <RevealOnScroll className="card">Focus and attention routines</RevealOnScroll>
            <RevealOnScroll className="card">Stress and recovery principles</RevealOnScroll>
            <RevealOnScroll className="card">Grit systems and measurement</RevealOnScroll>
          </div>
          <div>
            <Link href="/coaching" className="link-underline">Explore Coaching →</Link>
          </div>
        </div>
      </section>
      )}
    </main>
  );
}


