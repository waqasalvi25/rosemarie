import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Excerpts() {
  usePageMeta({
    title: "Book Excerpts | Peace, Love & War",
    description: "Approved excerpts from Rosemarie Hernandez Walsh's memoir, Peace, Love & War, are being prepared.",
  });

  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page>
      <section className="excerpts-hero" aria-labelledby="excerpts-title">
        <div className="section-shell excerpts-hero-inner">
          <p className="eyebrow eyebrow-light" data-hero-fade>Book excerpts</p>
          <h1 id="excerpts-title" className="excerpts-title" aria-label="Words from a life.">
            <span data-hero-line><span>Words from</span></span>
            <span data-hero-line><span><em>a life.</em></span></span>
          </h1>
          <p data-hero-fade>A quiet space for selected passages from Peace, Love & War.</p>
        </div>
      </section>
      <section className="excerpt-waiting">
        <div className="excerpt-waiting-inner" data-reveal>
          <BookOpen aria-hidden="true" />
          <p className="eyebrow">The reading room</p>
          <h2>Approved manuscript passages are being prepared.</h2>
          <p>Only authentic excerpts from Rosemarie’s manuscript will appear here. The first selections will be added once the approved text is supplied.</p>
          <Link to="/book" className="button button-primary">Discover the memoir <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
