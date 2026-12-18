import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { assets } from "@/lib/content";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Stories() {
  usePageMeta({
    title: "My Journey | Rosemarie Hernandez Walsh",
    description: "Step into Rosemarie Hernandez Walsh's journey through family, love, challenges, motherhood, and personal growth.",
  });

  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page>
      <section className="story-hero" aria-labelledby="stories-title">
        <img className="story-hero-background" data-hero-background src={assets.bookCover} alt="" width="1066" height="1600" fetchPriority="high" />
        <div className="story-hero-shade" aria-hidden="true" />
        <div className="section-shell story-hero-content">
          <p className="eyebrow eyebrow-light" data-hero-fade>Life stories · My journey</p>
          <h1 id="stories-title" className="story-hero-title" aria-label="Where I began. What I carry forward.">
            <span data-hero-line><span>Where I began.</span></span>
            <span data-hero-line><span><em>What I carry forward.</em></span></span>
          </h1>
          <p data-hero-fade>A journey through the memories, relationships, and moments that shaped a life.</p>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="roots-title">
        <div className="section-shell editorial-grid">
          <div data-reveal>
            <p className="eyebrow">Chapter one · Roots</p>
            <h2 className="display-heading story-chapter-title" id="roots-title">Childhood & <em>family.</em></h2>
          </div>
          <div className="editorial-body" data-reveal>
            <p className="lead">Our families, our roots, and the experiences we go through shape the people we become.</p>
            <p>Growing up in Napa Valley as part of a Mexican American family, Rosemarie was surrounded by traditions, family values, and memories that have stayed with her throughout her life.</p>
            <p>Her story begins by returning to childhood: to the places, people, and early experiences that formed the foundation for everything that followed.</p>
          </div>
        </div>
      </section>

      <section className="story-image-chapter" aria-labelledby="love-title">
        <div className="section-shell story-image-grid">
          <div className="story-image-frame" data-clip-reveal>
            <img src={assets.authorSmile} data-parallax alt="Rosemarie Hernandez Walsh smiling" width="438" height="518" loading="lazy" />
          </div>
          <div className="story-image-copy" data-reveal>
            <p className="eyebrow eyebrow-light">Chapter two · Love</p>
            <h2 className="display-heading" id="love-title">The people who <em>leave their mark.</em></h2>
            <p>The joys of falling in love. The challenges of marriage and raising a family. The relationships that change us and the people whose presence remains part of our story.</p>
            <p>Rosemarie reflects on these experiences with honesty, making space for both their beauty and their difficulty.</p>
          </div>
        </div>
      </section>

      <section className="cinematic-quote story-reflection" aria-label="A reflection on difficult memories">
        <div className="cinematic-media" data-clip-reveal>
          <img src={assets.bookCover} data-parallax alt="Artwork from Peace, Love & War" width="1066" height="1600" loading="lazy" />
        </div>
        <div className="cinematic-shade" aria-hidden="true" />
        <div className="section-shell cinematic-content">
          <p className="eyebrow eyebrow-light" data-reveal>Chapter three · The difficult chapters</p>
          <blockquote data-reveal>“Not every memory is easy to revisit, but each one is a part of my story.”</blockquote>
          <p className="story-reflection-copy" data-reveal>Prejudice. The effects of war. Addiction and loss. The struggles that can remain hidden behind closed doors and touch even the closest families.</p>
        </div>
      </section>

      <section className="family-section" aria-labelledby="growth-title">
        <div className="section-shell family-grid">
          <div className="family-copy" data-reveal>
            <p className="eyebrow">Chapter four · Growth</p>
            <h2 className="display-heading" id="growth-title">Motherhood, memory & <em>moving forward.</em></h2>
            <p className="body-large">Through stories of motherhood, relationships, and personal challenges, Rosemarie looks back on the moments that changed her and the challenges that tested her strength.</p>
            <p>Her hope is that readers find something familiar in these stories—and remember that the past does not have to define the future.</p>
            <Link to="/excerpts" className="text-link">Read the excerpts <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="family-image" data-clip-reveal>
            <img src={assets.authorTeatime} data-parallax alt="Rosemarie holding a teacup in quiet reflection" width="438" height="518" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="next-chapter">
        <div className="section-shell" data-reveal>
          <p className="eyebrow">The complete story</p>
          <h2>These are the themes.<br /><em>The memoir is the journey.</em></h2>
          <Link to="/book" className="button button-primary" data-magnetic>Explore Peace, Love & War <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
