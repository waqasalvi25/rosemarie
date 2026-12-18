import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { BookMockup } from "@/components/BookMockup";
import { assets, themes } from "@/lib/content";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

const chapters = [
  { number: "I", title: "Roots", text: "Childhood in Napa Valley, Mexican American traditions, and the family values that endured." },
  { number: "II", title: "Love", text: "Falling in love, marriage, motherhood, and the people who left their mark on a life." },
  { number: "III", title: "Trials", text: "Prejudice, the effects of war, addiction, loss, and the struggles behind closed doors." },
  { number: "IV", title: "Forward", text: "Looking back with honesty, finding strength, and refusing to let the past define the future." },
];

export default function Book() {
  usePageMeta({
    title: "Peace, Love & War | The Memoir",
    description: "Explore Peace, Love & War by Rosemarie Hernandez Walsh—a deeply personal memoir of childhood, family, love, war, loss, and resilience.",
  });

  const scope = useCinematicPage<HTMLElement>();

  return (
    <main ref={scope} data-page>
      <section className="book-page-hero" aria-labelledby="book-title">
        <div className="section-shell book-page-grid">
          <BookMockup eager />
          <div>
            <p className="eyebrow eyebrow-light" data-hero-fade>The memoir</p>
            <h1 className="book-page-title" id="book-title" aria-label="Peace, Love and War">
              <span data-hero-line><span>Peace,</span></span>
              <span data-hero-line><span><em>Love</em></span></span>
              <span data-hero-line><span>& War</span></span>
            </h1>
            <p className="book-page-copy" data-hero-fade>
              A deeply personal story of family, love, sacrifice, heartbreak, and learning to keep moving forward, even when life doesn’t turn out the way we imagined.
            </p>
            <p className="book-byline" data-hero-fade>Written by Rosemarie Hernandez</p>
            <div className="hero-actions" data-hero-fade>
              <a href="#book-overview" className="button button-gold" data-magnetic>Explore the story <ArrowDown aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section book-overview" id="book-overview" aria-labelledby="overview-title">
        <div className="section-shell editorial-grid">
          <div className="editorial-sticky" data-reveal>
            <p className="eyebrow">About the memoir</p>
            <h2 className="display-heading" id="overview-title">The past is part of us. <em>It is not all of us.</em></h2>
          </div>
          <div className="editorial-body" data-reveal>
            <p className="lead">
              “Peace, Love & War is my way of sharing the life I’ve lived, the family and traditions that mean so much to me, and the lessons I’ve learned along the way.”
            </p>
            <p>
              Growing up in Napa Valley as part of a Mexican American family, Rosemarie was surrounded by traditions, family values, and memories that have stayed with her throughout her life. In these pages, she takes readers back to her childhood and shares the experiences that shaped her.
            </p>
            <p>
              From the joys of growing up and falling in love to the challenges of marriage and raising a family, the memoir also confronts difficult realities that often remain hidden behind closed doors—including prejudice, the effects of war, and the struggles that can touch even the closest families.
            </p>
            <div className="editorial-rule" data-line-reveal />
            <p>
              As she shares stories of motherhood, relationships, addiction, and loss, Rosemarie looks back on the moments that changed her, the people who left their mark on her life, and the challenges that tested her strength.
            </p>
          </div>
        </div>
      </section>

      <section className="book-themes" aria-labelledby="themes-title">
        <div className="section-shell">
          <div className="book-themes-header" data-reveal>
            <div>
              <p className="eyebrow">Within the pages</p>
              <h2 className="display-heading" id="themes-title">Themes that echo <em>through a life.</em></h2>
            </div>
            <p>Not a perfect life. An honest one—held together by memory, meaning, and the decision to keep moving forward.</p>
          </div>
          <div className="book-theme-list" data-stagger>
            {themes.map((theme) => (
              <article className="book-theme-row" key={theme.title}>
                <span>{theme.number}</span>
                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chapters-section" aria-labelledby="chapters-title">
        <div className="section-shell">
          <div className="chapters-header" data-reveal>
            <p className="eyebrow eyebrow-light">A journey through life</p>
            <h2 className="display-heading" id="chapters-title">From where we begin to <em>what we become.</em></h2>
          </div>
          <div className="chapter-list" data-stagger>
            {chapters.map((chapter) => (
              <article className="chapter-card" key={chapter.number}>
                <span>{chapter.number}</span>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cover-spread" aria-labelledby="cover-title">
        <div className="section-shell">
          <div className="cover-spread-header" data-reveal>
            <p className="eyebrow eyebrow-light" id="cover-title">The complete cover</p>
            <p>Front · Spine · Back</p>
          </div>
          <div data-clip-reveal>
            <img src={assets.fullCover} alt="The full front, spine, and back cover of Peace, Love & War" width="1600" height="1187" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="purchase-section" aria-labelledby="purchase-title">
        <div className="section-shell" data-reveal>
          <p className="eyebrow eyebrow-light">Bring the story home</p>
          <h2 id="purchase-title">There is always strength to be found in moving forward.</h2>
          <p>Explore availability and purchasing options for Peace, Love & War.</p>
          <Link to="/get-the-book" className="button button-gold">Get the book <ArrowDown aria-hidden="true" /></Link>
          <span className="purchase-note">Memoir · Rosemarie Hernandez Walsh</span>
        </div>
      </section>
    </main>
  );
}
