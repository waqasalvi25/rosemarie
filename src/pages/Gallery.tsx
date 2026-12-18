import { MemoriesGallery } from "@/components/MemoriesGallery";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Gallery() {
  usePageMeta({
    title: "Gallery & Memories | Rosemarie Hernandez Walsh",
    description: "View authentic portraits of Rosemarie Hernandez Walsh and the artwork from her memoir, Peace, Love & War.",
  });

  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page>
      <section className="gallery-page-hero" aria-labelledby="gallery-title">
        <div className="section-shell gallery-page-hero-inner">
          <p className="eyebrow eyebrow-light" data-hero-fade>Gallery · Memories</p>
          <h1 id="gallery-title" className="gallery-page-title" aria-label="A life in frames.">
            <span data-hero-line><span>A life</span></span>
            <span data-hero-line><span><em>in frames.</em></span></span>
          </h1>
          <p data-hero-fade>Portraits of the author and the artwork that holds her story. Select any image to view it fullscreen.</p>
        </div>
      </section>
      <section className="memories-section" aria-label="Author and book image gallery">
        <div className="section-shell">
          <div className="memories-intro" data-reveal>
            <p className="eyebrow">The collection</p>
            <p>Authentic author portraits and book imagery.<br />No imagined memories. No invented moments.</p>
          </div>
          <MemoriesGallery />
        </div>
      </section>
    </main>
  );
}
