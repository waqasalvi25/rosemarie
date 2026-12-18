import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { assets } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p className="eyebrow eyebrow-light">The story continues</p>
        <Link to="/book" className="footer-book-link">
          <span>Discover the memoir</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-main">
        <Link to="/" className="footer-brand" aria-label="Rosemarie Hernandez Walsh, home">
          <img src={assets.rosemark} alt="" width="52" height="72" />
          <span>
            <strong>Rosemarie</strong>
            <span>Hernandez Walsh</span>
          </span>
        </Link>
        <div className="footer-nav-group">
          <p className="footer-label">Explore</p>
          <Link to="/about">About the author</Link>
          <Link to="/book">The book</Link>
          <Link to="/stories">My journey</Link>
          <Link to="/excerpts">Book excerpts</Link>
        </div>
        <div className="footer-nav-group">
          <p className="footer-label">More</p>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/get-the-book">Get the book</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© Rosemarie Hernandez Walsh. All rights reserved.</p>
        <p>Peace, Love & War · A memoir</p>
      </div>
    </footer>
  );
}
