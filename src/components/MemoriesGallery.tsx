import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { assets } from "@/lib/content";

const images = [
  { src: assets.authorPortrait, alt: "Rosemarie Hernandez Walsh seated in a softly lit room", caption: "Rosemarie Hernandez Walsh · Author portrait", className: "memory-tall" },
  { src: assets.bookCover, alt: "Front cover of Peace, Love & War", caption: "Peace, Love & War · Front cover", className: "memory-book" },
  { src: assets.authorSmile, alt: "Rosemarie Hernandez Walsh smiling in a black top and pearls", caption: "Rosemarie · A portrait", className: "memory-standard" },
  { src: assets.fullCover, alt: "Full front, spine, and back cover of Peace, Love & War", caption: "Peace, Love & War · The complete cover", className: "memory-wide" },
  { src: assets.authorTeatime, alt: "Rosemarie Hernandez Walsh holding a teacup by a window", caption: "Rosemarie · A quiet moment", className: "memory-standard" },
];

export function MemoriesGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((current) => current === null ? null : (current + 1) % images.length);
      if (event.key === "ArrowLeft") setSelected((current) => current === null ? null : (current - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setSelected(null);
  };

  const activeImage = selected === null ? undefined : images[selected];

  return (
    <>
      <div className="memories-grid" data-stagger>
        {images.map((image, index) => (
          <figure className={`memory-card ${image.className}`} key={image.caption}>
            <button type="button" onClick={() => setSelected(index)} aria-label={`View fullscreen: ${image.caption}`}>
              <span className="memory-image-wrap">
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span className="memory-expand"><Expand aria-hidden="true" /></span>
              </span>
              <figcaption><span>0{index + 1}</span>{image.caption}</figcaption>
            </button>
          </figure>
        ))}
      </div>

      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Fullscreen image viewer" onMouseDown={closeOnBackdrop}>
          <button ref={closeButton} type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close fullscreen image">
            <X aria-hidden="true" />
          </button>
          <button type="button" className="lightbox-arrow lightbox-previous" onClick={() => setSelected((selected - 1 + images.length) % images.length)} aria-label="Previous image">
            <ChevronLeft aria-hidden="true" />
          </button>
          <figure className="lightbox-figure">
            <img src={images[selected].src} alt={images[selected].alt} />
            <figcaption>{images[selected].caption}<span>{selected + 1} / {images.length}</span></figcaption>
          </figure>
          <button type="button" className="lightbox-arrow lightbox-next" onClick={() => setSelected((selected + 1) % images.length)} aria-label="Next image">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
