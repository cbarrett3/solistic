export const metadata = {
  title: "Contact — Solistic Health",
};

export default function ContactPage() {
  return (
    <main className="section">
      <div className="container grid sm:grid-cols-2 gap-8">
        <section>
          <h1 className="font-serif text-3xl tracking-tight">Get in touch</h1>
          <p className="measure opacity-80 mt-3">Non‑PHI inquiries only. For therapy consults or scheduling, we’ll link you to our HIPAA‑compliant platform.</p>
          <div className="mt-6 grid gap-2 text-sm">
            <p>Phone: +1 612‑412‑4873</p>
            <p>Email: ericpeterson@solistichealing.org</p>
            <p>Address: 1611 County Road B W, Suite 214, Saint Anthony, MN 55113</p>
          </div>
        </section>
        <form className="grid gap-4 content-start">
          <input className="h-11 px-3 rounded-[var(--radius-md)] border border-black/10" placeholder="Your name" aria-label="Your name" />
          <input type="email" className="h-11 px-3 rounded-[var(--radius-md)] border border-black/10" placeholder="Your email" aria-label="Your email" />
          <textarea className="min-h-32 p-3 rounded-[var(--radius-md)] border border-black/10" placeholder="How can we help? (Please don’t include sensitive health info)" aria-label="Message" />
          <button className="btn btn-primary" type="submit">Send message</button>
        </form>
      </div>
    </main>
  );
}

