import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useCinematicPage } from "@/lib/cinematic";

export function ComingSoon({ title, eyebrow }: { title: string; eyebrow: string }) {
  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page className="coming-soon">
      <div className="coming-soon-orb" aria-hidden="true" />
      <div className="coming-soon-content">
        <p className="eyebrow eyebrow-light" data-hero-fade>{eyebrow}</p>
        <h1 className="coming-soon-title">
          <span data-hero-line><span>{title}</span></span>
          <span data-hero-line><span><em>Coming soon.</em></span></span>
        </h1>
        <p className="coming-soon-copy" data-hero-fade>
          A new chapter is being prepared. In the meantime, step into the memoir and meet the woman behind the story.
        </p>
        <div className="coming-soon-actions" data-hero-fade>
          <Link to="/" className="button button-outline-light" data-magnetic><ArrowLeft aria-hidden="true" /> Return home</Link>
          <Link to="/book" className="text-link text-link-light">Explore the book <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <p className="coming-soon-index" aria-hidden="true">P · L · W</p>
    </main>
  );
}
