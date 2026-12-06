
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-gold"
    >
      <div className="w-10 h-10 border border-warm-gold rounded-sm flex items-center justify-center bg-surface-container">
        <span className="font-display text-headline-sm text-light-gold leading-none">
          M
        </span>
      </div>

      <div className="flex flex-col">
        <span className="font-display text-title-lg text-on-surface tracking-wider leading-none">
          MEALMATE
        </span>
        <span className="font-label text-label-sm text-light-gold uppercase tracking-widest mt-1">
          Modern Indian Kitchen
        </span>
      </div>
    </Link>
  );
}

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isMenu = location.pathname === "/menu";

  const contactLink = isHome ? "#contact" : "/#contact";

  const closeMobileMenu = () => setMenuOpen(false);

  const navClass = (active) =>
    `font-label text-label-lg uppercase transition-colors duration-state-change ${
      active
        ? "text-light-gold"
        : "text-on-surface hover:text-light-gold"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Logo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7"
        >
          <Link
            to="/"
            aria-current={isHome ? "page" : undefined}
            className={navClass(isHome)}
          >
            Home
          </Link>

          <Link
            to="/menu"
            aria-current={isMenu ? "page" : undefined}
            className={navClass(isMenu)}
          >
            Our Menu
          </Link>

          <Link
            to={contactLink}
            className={navClass(false)}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]">
              person
            </span>
            Login / Account
          </Link>

          <Link
            to="/cart"
            aria-label="View cart"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-surface-container text-on-surface hover:border-warm-gold hover:text-light-gold transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">
              shopping_bag
            </span>

            <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-secondary text-on-secondary font-mono text-[11px] flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-5 py-2.5 rounded-sm uppercase tracking-widest transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-lg uppercase">
              Order Online
            </span>
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            to="/cart"
            aria-label="View cart"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-surface-container text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">
              shopping_bag
            </span>

            <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-secondary text-on-secondary font-mono text-[11px] flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-surface-container text-on-surface hover:border-warm-gold"
          >
            <span className="material-symbols-outlined text-[22px]">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-surface-container border-t border-outline-variant px-6 py-6">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className={`font-label text-label-lg uppercase py-1 ${
                isHome ? "text-light-gold" : "text-on-surface"
              }`}
            >
              Home
            </Link>

            <Link
              to="/menu"
              onClick={closeMobileMenu}
              className={`font-label text-label-lg uppercase py-1 ${
                isMenu ? "text-light-gold" : "text-on-surface"
              }`}
            >
              Our Menu
            </Link>

            <Link
              to={contactLink}
              onClick={closeMobileMenu}
              className="font-label text-label-lg text-on-surface uppercase py-1"
            >
              Contact
            </Link>

            <Link
              to="/login"
              onClick={closeMobileMenu}
              className="font-body text-body-md text-on-surface-variant py-1"
            >
              Login / Account
            </Link>

            <Link
              to="/menu"
              onClick={closeMobileMenu}
              className="mt-2 inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3 rounded-sm font-label text-label-lg uppercase"
            >
              Order Online
            </Link>

            <Link
              to="/reservations"
              onClick={closeMobileMenu}
              className="inline-flex items-center justify-center border border-warm-gold text-warm-white px-6 py-3 rounded-sm font-label text-label-lg uppercase"
            >
              Book a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
