import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BookMockup } from "@/components/BookMockup";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function GetTheBook() {
  usePageMeta({
    title: "Get Peace, Love & War | Rosemarie Hernandez Walsh",
    description: "Discover Peace, Love & War and ask about purchasing Rosemarie Hernandez Walsh's memoir.",
  });

  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page>
      <section className="book-page-hero" aria-labelledby="get-book-title">
        <div className="section-shell book-page-grid">
          <BookMockup eager />
          <div>
            <p className="eyebrow eyebrow-light" data-hero-fade>Get the book</p>
            <h1 className="book-page-title get-book-title" id="get-book-title" aria-label="A story to keep.">
              <span data-hero-line><span>A story</span></span>
              <span data-hero-line><span><em>to keep.</em></span></span>
            </h1>
            <p className="book-page-copy" data-hero-fade>Peace, Love & War is an intimate memoir of family, love, sacrifice, heartbreak, and the strength to keep moving forward.</p>
            <p className="book-byline" data-hero-fade>Rosemarie Hernandez Walsh · Memoir</p>
            <div className="hero-actions" data-hero-fade>
              <Link to="/contact" className="button button-gold" data-magnetic>Ask about purchasing <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="book-themes" aria-labelledby="reasons-title">
        <div className="section-shell">
          <div className="reasons-header" data-reveal>
            <p className="eyebrow">Why read this memoir</p>
            <h2 className="display-heading" id="reasons-title">An honest story.<br /><em>A familiar feeling.</em></h2>
          </div>
          <div className="reasons-grid" data-stagger>
            <article><span>01</span><h3>Find something familiar</h3><p>Family traditions, love, difficult chapters, and the experiences that shape who we become.</p></article>
            <article><span>02</span><h3>Witness resilience</h3><p>A reminder that challenges can test our strength without having the final word.</p></article>
            <article><span>03</span><h3>Move forward with hope</h3><p>Our past is part of our story, but it does not have to define our future.</p></article>
          </div>
        </div>
      </section>

      <section className="purchase-options" aria-labelledby="purchase-options-title">
        <div className="section-shell purchase-options-inner" data-reveal>
          <p className="eyebrow eyebrow-light">Availability</p>
          <h2 id="purchase-options-title">Purchasing links are coming soon.</h2>
          <p>No retailers or prices have been announced yet. For a purchasing question, send a private message through the contact page.</p>
          <Link to="/contact" className="button button-gold">Contact about the book <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
