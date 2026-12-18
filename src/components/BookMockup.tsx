import { assets } from "@/lib/content";

type BookMockupProps = {
  className?: string;
  eager?: boolean;
};

export function BookMockup({ className = "", eager = false }: BookMockupProps) {
  return (
    <div className={`book-scene ${className}`} data-hero-book={eager ? true : undefined}>
      <div className="book-object" data-book-float={eager ? true : undefined}>
        <div className="book-spine" aria-hidden="true" />
        <img
          className="book-front"
          src={assets.bookCover}
          alt="Peace, Love & War book cover by Rosemarie Walsh"
          width="1066"
          height="1600"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
        <div className="book-pages" aria-hidden="true" />
      </div>
      <div className="book-shadow" aria-hidden="true" />
    </div>
  );
}
