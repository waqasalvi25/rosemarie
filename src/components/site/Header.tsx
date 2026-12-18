import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { assets, mainNavigation, type SitePath } from "@/lib/content";

function NavigationLink({ to, label, onClick }: { to: SitePath; label: string; onClick?: () => void }) {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
      className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}
    >
      <span>{label}</span>
    </NavLink>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${menuOpen ? "site-header-open" : scrolled ? "site-header-solid" : ""}`}>
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Rosemarie Hernandez Walsh, home">
          <img src={assets.rosemark} alt="" className="brand-mark" width="34" height="48" />
          <span className="brand-type">
            <span>Rosemarie</span>
            <span>Hernandez Walsh</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {mainNavigation.map((item) => (
            <NavigationLink key={item.to} {...item} />
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`} aria-hidden={!menuOpen}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {mainNavigation.map((item, index) => (
            <div className="mobile-nav-row" key={item.to} style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}>
              <span className="mobile-nav-number">0{index + 1}</span>
              <NavigationLink {...item} onClick={() => setMenuOpen(false)} />
            </div>
          ))}
        </nav>
        <p className="mobile-menu-note">A life remembered. A story shared.</p>
      </div>
    </header>
  );
}
