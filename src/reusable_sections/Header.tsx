import { useState } from "react";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import { BookCallLink } from "../components/CtaLinks";
import { WvcLogo } from "../components/WvcLogo";
import { headerNavLinks, siteInfo } from "../data/nav";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-white/15 bg-background text-foreground">
      <div className="px-6 sm:px-10">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6">
          <Link reloadDocument to="/" onClick={closeMenu} className={`flex items-center gap-3 rounded-full font-semibold ${focusRing}`}>
            <WvcLogo alt="" className="size-10 rounded-full" />
            <span>{siteInfo.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {headerNavLinks.map((link) => (
                <li key={link.to}>
                  <RouterNavLink
                    to={link.to}
                    reloadDocument
                    className={({ isActive }) =>
                      `rounded-sm py-2 transition-colors hover:text-primary ${focusRing} ${isActive ? "text-primary" : ""}`
                    }
                  >
                    {link.label}
                  </RouterNavLink>
                </li>
              ))}
            </ul>
          </nav>

          <BookCallLink
            placement="header"
            className={`hidden min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white lg:inline-flex ${focusRing}`}
          />

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/30 lg:hidden ${focusRing}`}
          >
            <span className={`h-0.5 w-5 bg-foreground transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-foreground transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/15 px-6 pt-3 pb-6 sm:px-10 lg:hidden">
          <ul>
            {headerNavLinks.map((link) => (
              <li key={link.to}>
                <RouterNavLink
                  to={link.to}
                    reloadDocument
                  onClick={closeMenu}
                  className={({ isActive }) => `block py-3 text-lg font-medium ${isActive ? "text-primary" : ""}`}
                >
                  {link.label}
                </RouterNavLink>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid">
            <BookCallLink placement="mobile_menu" />
          </div>
        </nav>
      )}
    </header>
  );
}
