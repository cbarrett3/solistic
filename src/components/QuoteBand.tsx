import clsx from "clsx";
import { FadeIn } from "@/components/FadeIn";

export default function QuoteBand({ quote, author, className }: { quote: string; author?: string; className?: string }) {
  return (
    <div className={clsx("section py-10", className)}>
      <FadeIn className="container">
        <div className="border-t border-b border-[var(--color-gold)]/40 py-6 text-center">
          <p className="font-serif text-xl opacity-90">“{quote}”</p>
          {author && <p className="mt-2 text-sm opacity-70">{author}</p>}
        </div>
      </FadeIn>
    </div>
  );
}


