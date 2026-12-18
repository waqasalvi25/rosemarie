import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BookMockup } from "@/components/BookMockup";
import { assets, themes } from "@/lib/content";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Home() {
  usePageMeta({
    title: "Peace, Love & War | Rosemarie Hernandez Walsh",
    description: "Discover Peace, Love & War, Rosemarie Hernandez Walsh's memoir of family, love, sacrifice, and the strength to keep moving forward.",
  });

  const scope = useCinematicPage<HTMLElement>();

  return (
    <main ref={scope} data-page>
      <section className="home-hero" aria-labelledby="home-title">
        <img
          className="hero-background"
          data-hero-background
          src={assets.bookCover}
          alt=""
          width="1066"
          height="1600"
          fetchPriority="high"
        />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light" data-hero-fade>A memoir by Rosemarie Hernandez</p>
            <h1 className="hero-title" id="home-title" aria-label="Peace, Love and War">
              <span data-hero-line><span>Peace,</span></span>
              <span data-hero-line><span className="hero-love">Love</span></span>
              <span data-hero-line><span className="hero-war">& War</span></span>
            </h1>
            <p className="hero-summary" data-hero-fade>
              An intimate journey through family, love, sacrifice, and the strength to keep moving forward—even when life doesn’t turn out the way we imagined.
            </p>
            <div className="hero-actions" data-hero-fade>
              <Link to="/book" className="button button-gold" data-magnetic>
                Discover the book <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/about" className="text-link text-link-light">Meet the author <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <BookMockup eager />
        </div>
        <div className="hero-scroll"><ArrowDown size={13} aria-hidden="true" /> Scroll to begin</div>
        <p className="hero-edition">Stories of a life · A memoir</p>
      </section>

      <section className="intro-section" aria-labelledby="intro-title">
        <div className="section-shell intro-grid">
          <p className="section-index" data-reveal>01 · The memoir</p>
          <div>
            <h2 className="sr-only" id="intro-title">An introduction to Peace, Love & War</h2>
            <blockquote className="intro-quote" data-reveal>
              “My story is one of family, love, sacrifice, heartbreak, and learning to <em>keep moving forward</em>, even when life doesn’t turn out the way we imagined.”
            </blockquote>
            <p className="intro-attribution" data-reveal>Rosemarie Hernandez Walsh</p>
          </div>
        </div>
      </section>

      <section className="journey-section" aria-labelledby="journey-title">
        <div className="section-shell">
          <div className="journey-heading-row">
            <div data-reveal>
              <p className="eyebrow eyebrow-light">The chapters of a life</p>
              <h2 className="display-heading" id="journey-title">A journey through <em>life.</em></h2>
            </div>
            <p className="journey-intro" data-reveal>
              Every memory holds something: a lesson, a wound, a moment of grace. Together, they tell a story of where we come from and who we become.
            </p>
          </div>
          <div className="themes-grid" data-stagger>
            {themes.map((theme) => (
              <article className="theme-card" key={theme.title}>
                <span className="theme-number">{theme.number}</span>
                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cinematic-quote" aria-label="A reflection from the memoir">
        <div className="cinematic-media" data-clip-reveal>
          <img src={assets.bookCover} data-parallax alt="The evocative artwork from Peace, Love & War" width="1066" height="1600" loading="lazy" />
        </div>
        <div className="cinematic-shade" aria-hidden="true" />
        <div className="section-shell cinematic-content">
          <p className="eyebrow eyebrow-light" data-reveal>In her own words</p>
          <blockquote data-reveal>
            “Not every memory is easy to revisit, but each one is a part of my story.”
          </blockquote>
        </div>
      </section>

      <section className="author-preview" aria-labelledby="author-preview-title">
        <div className="section-shell author-preview-grid">
          <div className="portrait-wrap" data-reveal>
            <div className="portrait-frame" data-clip-reveal>
              <img src={assets.authorPortrait} data-parallax alt="Rosemarie Hernandez Walsh smiling" width="1000" height="1297" loading="lazy" />
            </div>
            <span className="portrait-caption">The woman behind the words</span>
          </div>
          <div className="author-copy" data-reveal>
            <p className="eyebrow">About the author</p>
            <h2 className="display-heading" id="author-preview-title">A life lived with <em>heart.</em></h2>
            <p className="body-large">
              Rosemarie grew up in Napa Valley as part of a Mexican American family, surrounded by traditions, family values, and memories that have stayed with her throughout her life.
            </p>
            <p>
              In these pages, she looks back on the moments that changed her, the people who left their mark, and the challenges that tested her strength.
            </p>
            <Link to="/about" className="text-link">Read her story <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="book-preview" aria-labelledby="book-preview-title">
        <div className="section-shell book-preview-grid">
          <div data-reveal><BookMockup /></div>
          <div className="book-preview-copy" data-reveal>
            <p className="eyebrow eyebrow-light">The book</p>
            <h2 className="display-heading" id="book-preview-title">Our past does not have to <em>define our future.</em></h2>
            <p className="body-large">
              Peace, Love & War is Rosemarie’s way of sharing the life she’s lived, the family and traditions that mean so much to her, and the lessons she’s learned along the way.
            </p>
            <div className="book-preview-actions">
              <Link to="/book" className="button button-gold" data-magnetic>Explore the memoir <ArrowUpRight aria-hidden="true" /></Link>
              <Link to="/stories" className="text-link text-link-light">Stories & excerpts <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
