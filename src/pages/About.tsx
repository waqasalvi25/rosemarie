import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { assets } from "@/lib/content";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function About() {
  usePageMeta({
    title: "About Rosemarie Hernandez Walsh | Author",
    description: "Meet Rosemarie Hernandez Walsh, the author of Peace, Love & War, and discover the family, traditions, and life experiences behind her memoir.",
  });

  const scope = useCinematicPage<HTMLElement>();

  return (
    <main ref={scope} data-page>
      <section className="inner-hero" aria-labelledby="about-title">
        <div className="section-shell inner-hero-grid">
          <div>
            <p className="eyebrow eyebrow-light" data-hero-fade>About the author</p>
            <h1 className="inner-hero-title" id="about-title" aria-label="A life remembered. A story shared.">
              <span data-hero-line><span>A life</span></span>
              <span data-hero-line><span><em>remembered.</em></span></span>
              <span data-hero-line><span>A story shared.</span></span>
            </h1>
            <p className="inner-hero-copy" data-hero-fade>
              Rosemarie Hernandez Walsh opens the door to her past—not to live there, but to honor the people, places, and experiences that shaped her.
            </p>
          </div>
          <div className="author-hero-portrait" data-hero-book>
            <img src={assets.authorPortrait} alt="Portrait of Rosemarie Hernandez Walsh" width="1000" height="1297" fetchPriority="high" />
            <p>Author · Memoirist</p>
          </div>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="biography-title">
        <div className="section-shell editorial-grid">
          <div className="editorial-sticky" data-reveal>
            <p className="eyebrow">In her own words</p>
            <h2 className="display-heading" id="biography-title">The story behind <em>the story.</em></h2>
          </div>
          <div className="editorial-body" data-reveal>
            <p className="lead">
              “When I look back on my life, I realize just how much our families, our roots, and the experiences we go through shape the people we become.”
            </p>
            <p>
              For Rosemarie, writing Peace, Love & War is a way of sharing the life she has lived—the family and traditions that mean so much to her, and the lessons she has learned along the way.
            </p>
            <div className="editorial-rule" data-line-reveal />
            <p>
              Her memoir moves through childhood, falling in love, marriage, and raising a family. It also makes room for the difficult realities that often remain hidden behind closed doors, including prejudice, the effects of war, and the struggles that can touch even the closest families.
            </p>
            <p>
              Her hope is that readers will find something familiar in these stories and be reminded that, no matter what life brings, our past does not have to define our future.
            </p>
          </div>
        </div>
      </section>

      <section className="family-section" aria-labelledby="family-title">
        <div className="section-shell">
          <div className="family-grid">
            <div className="family-copy" data-reveal>
              <p className="eyebrow">Roots & beginnings</p>
              <h2 className="display-heading" id="family-title">Napa Valley. <em>Family. Tradition.</em></h2>
              <p className="body-large">
                Growing up in Napa Valley as part of a Mexican American family, Rosemarie was surrounded by traditions, family values, and memories that have stayed with her throughout her life.
              </p>
              <p>
                Those beginnings are where she takes readers first: back to her childhood and the experiences that shaped her, before following the joys and challenges of the life that followed.
              </p>
            </div>
            <div className="family-image" data-clip-reveal>
              <img src={assets.authorSmile} data-parallax alt="Rosemarie Hernandez Walsh in a black top and pearls" width="438" height="518" loading="lazy" />
            </div>
          </div>
          <div className="values-row" data-stagger>
            <div className="value-item"><span>01</span><h3>Family & roots</h3></div>
            <div className="value-item"><span>02</span><h3>Love & sacrifice</h3></div>
            <div className="value-item"><span>03</span><h3>Strength & hope</h3></div>
          </div>
        </div>
      </section>

      <section className="author-gallery" aria-labelledby="portraits-title">
        <div className="section-shell">
          <div className="gallery-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-light">Portraits of the author</p>
              <h2 className="display-heading" id="portraits-title">Grace in every <em>chapter.</em></h2>
            </div>
            <p>Three portraits. One life filled with memories, meaning, and the courage to tell the story.</p>
          </div>
          <div className="gallery-grid" data-stagger>
            <figure className="gallery-item">
              <img src={assets.authorPortrait} alt="Rosemarie seated in a softly lit room" width="1000" height="1297" loading="lazy" />
              <figcaption>Rosemarie Hernandez Walsh · Author</figcaption>
            </figure>
            <figure className="gallery-item">
              <img src={assets.authorSmile} alt="Rosemarie smiling with her hand beneath her chin" width="438" height="518" loading="lazy" />
              <figcaption>Warmth & resilience</figcaption>
            </figure>
            <figure className="gallery-item">
              <img src={assets.authorTeatime} alt="Rosemarie holding a teacup by a window" width="438" height="518" loading="lazy" />
              <figcaption>A moment of reflection</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="next-chapter">
        <div className="section-shell" data-reveal>
          <p className="eyebrow">Turn the page</p>
          <h2>The life behind the memoir.<br /><em>The memoir itself.</em></h2>
          <Link to="/book" className="button button-primary" data-magnetic>Discover Peace, Love & War <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
