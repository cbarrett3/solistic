export const metadata = { title: "About — Solistic Health" };

import Aurora from "@/components/motifs/Aurora";
import Sunburst from "@/components/motifs/Sunburst";
import { FadeIn } from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section relative overflow-hidden bg-therapy on-light">
        <Aurora />
        <FadeIn duration={1} className="absolute -left-40 -top-40 w-[620px] rotate-[-4deg]">
          <Sunburst />
        </FadeIn>
        <FadeIn className="container stack-md" y={12}>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight">Transforming Lives Through Care</h1>
          <p className="measure opacity-85">
            Clinical expertise grounded in evidence-based practice and a whole-person approach.
          </p>
        </FadeIn>
      </section>

      {/* Eric bio */}
      <section className="section">
        <div className="container grid sm:grid-cols-2 gap-8 items-start">
          <FadeIn className="card">
            <h2 className="font-serif text-2xl on-light">Eric Peterson</h2>
            <p className="mt-2 text-sm opacity-90">Therapist, Solistic Health</p>
            <p className="mt-4 opacity-90">
              I received my M.A. degree in Counseling and Psychological Services from Saint Mary’s University of Minnesota with a Graduate Certificate in Addiction Studies. I also obtained a B.A. in Psychology. I currently hold a Professional Clinical Counseling license (LPCC) and an alcohol and drug counseling license (LADC) in the state of Minnesota. I am also an adjunct professor teaching courses in Psychology and Addiction Counseling.
            </p>
            <ul className="mt-4 text-sm space-y-2 opacity-90">
              <li>M.A. Counseling & Psychological Services</li>
              <li>Graduate Certificate in Addiction Studies</li>
              <li>B.A. Psychology</li>
              <li>LPCC & LADC — Minnesota</li>
              <li>Adjunct Professor — Psychology & Addiction Counseling</li>
            </ul>
          </FadeIn>

          <FadeIn className="card">
            <h3 className="font-serif text-xl on-light">Clinical Expertise & Therapeutic Approach</h3>
            <p className="mt-2 opacity-90">
              My approach to healing and change is informed by Acceptance and Commitment Therapy (ACT), somatic therapy, and transpersonal psychology. I take a holistic view of how systems of oppression and control affect the mental, physical, and spiritual well‑being of individuals. I view therapy as an experience that helps people accept who they are while focusing attention on what is most meaningful and important to them.
            </p>
            <p className="mt-4 opacity-90">
              I believe developing a safe, accepting relationship is essential for learning new ways of thinking and behaving, creating meaning and purpose, and moving toward the life you want to live. Each person collaborates on an individualized treatment plan to reach their goals.
            </p>
            <p className="mt-4 opacity-90">
              Our therapeutic methods are grounded in rigorous research and proven techniques, continuously updated with advancements in neuroscience, psychology, and integrative medicine.
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}


