
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const navLinkStyle = ({ isActive }) => ({
    color: isActive
      ? "var(--color-terracotta)"
      : "var(--color-cream)",
    borderBottomColor: isActive
      ? "var(--color-terracotta)"
      : "transparent",
  });

  const mobileNavLinkStyle = ({ isActive }) => ({
    color: isActive
      ? "var(--color-terracotta)"
      : "var(--color-cream)",
    borderLeftColor: isActive
      ? "var(--color-terracotta)"
      : "transparent",
    backgroundColor: isActive
      ? "rgba(255,255,255,0.05)"
      : "transparent",
  });

  const navLinkClass =
    "font-bold text-xs sm:text-sm tracking-widest uppercase " +
    "transition-all duration-200 pb-1 border-b-2 " +
    "hover:text-[color:var(--color-mustard)] " +
    "hover:border-[color:var(--color-mustard)]";

  const mobileNavLinkClass =
    "block w-full py-3 px-4 text-sm font-bold tracking-widest uppercase " +
    "transition-all duration-200 border-l-4 " +
    "hover:text-[color:var(--color-mustard)] " +
    "hover:border-[color:var(--color-mustard)] " +
    "hover:bg-white/5";

  return (
    <nav
      className="sticky top-0 z-50 isolate shadow-md"
      style={{
        backgroundColor: "var(--color-charcoal)",
        borderBottom: "3px solid var(--color-terracotta)",
        fontFamily: "var(--font-main)",
      }}
    >
      {/* Grain Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
          opacity: 0.5,
        }}
      />

      {/* Main Navbar */}
      <div
        className="
          relative z-10
          max-w-7xl mx-auto
          h-16
          px-4 sm:px-6 lg:px-8
          flex items-center justify-between min-w-0
        "
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="
            flex items-center gap-2
            min-w-0
            hover:opacity-80
            transition-opacity
          "
          style={{ textDecoration: "none" }}
        >
          {/* Clapperboard */}
          <svg
            className="w-8 h-7 sm:w-8 sm:h-7 shrink-0"
            viewBox="0 0 32 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="0"
              y="8"
              width="32"
              height="20"
              rx="2"
              fill="#d95030"
            />

            <rect
              x="0"
              y="8"
              width="32"
              height="4"
              fill="#2c2a27"
            />

            <rect x="2" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />
            <rect x="7" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />
            <rect x="12" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />
            <rect x="17" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />
            <rect x="22" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />
            <rect x="27" y="8.5" width="3" height="3" rx="0.5" fill="#fcf9f8" />

            <polygon
              points="0,0 32,0 32,8 0,8"
              fill="#e8a825"
            />

            <polygon
              points="3,0 7,0 2,8 0,8 0,5"
              fill="#2c2a27"
              opacity="0.5"
            />

            <polygon
              points="9,0 13,0 8,8 4,8"
              fill="#2c2a27"
              opacity="0.5"
            />

            <polygon
              points="15,0 19,0 14,8 10,8"
              fill="#2c2a27"
              opacity="0.5"
            />

            <polygon
              points="21,0 25,0 20,8 16,8"
              fill="#2c2a27"
              opacity="0.5"
            />

            <polygon
              points="27,0 32,0 32,3 26,8 22,8"
              fill="#2c2a27"
              opacity="0.5"
            />

            <circle
              cx="10"
              cy="20"
              r="4"
              fill="none"
              stroke="#fcf9f8"
              strokeWidth="1.5"
              opacity="0.5"
            />

            <circle
              cx="22"
              cy="20"
              r="4"
              fill="none"
              stroke="#fcf9f8"
              strokeWidth="1.5"
              opacity="0.5"
            />

            <line
              x1="10"
              y1="16"
              x2="22"
              y2="16"
              stroke="#fcf9f8"
              strokeWidth="1"
              opacity="0.3"
            />

            <line
              x1="10"
              y1="24"
              x2="22"
              y2="24"
              stroke="#fcf9f8"
              strokeWidth="1"
              opacity="0.3"
            />
          </svg>

          <span
            className="
              truncate
              text-sm sm:text-base md:text-lg
            "
            style={{
              fontFamily: "var(--font-main)",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-cream)",
            }}
          >
            MovieGallery
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <NavLink
            to="/"
            end
            className={navLinkClass}
            style={navLinkStyle}
          >
            Home
          </NavLink>

          <NavLink
            to="/gallery"
            className={navLinkClass}
            style={navLinkStyle}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/favorites"
            className={navLinkClass}
            style={navLinkStyle}
          >
            Favorites
          </NavLink>

           <NavLink
            to="/login"
            className={navLinkClass}
            style={navLinkStyle}
          >
            Blog
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="
            md:hidden
            flex items-center justify-center
            w-10 h-10
            shrink-0
            rounded-md
            transition-colors
            hover:bg-white/10
            focus:outline-none
          "
          style={{
            color: "var(--color-cream)",
          }}
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <FaTimes className="text-xl" />
          ) : (
            <FaBars className="text-xl" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-[max-height,opacity]
          duration-300
          ease-in-out
          ${isOpen
            ? "max-h-64 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
          }
        `}
        style={{
          backgroundColor: "var(--color-charcoal)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="px-4 py-3">
          <NavLink
            to="/"
            end
            className={mobileNavLinkClass}
            style={mobileNavLinkStyle}
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/gallery"
            className={mobileNavLinkClass}
            style={mobileNavLinkStyle}
            onClick={closeMenu}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/favorites"
            className={mobileNavLinkClass}
            style={mobileNavLinkStyle}
            onClick={closeMenu}
          >
            Favorites
          </NavLink>

          <NavLink
            to="/login"
            className={mobileNavLinkClass}
            style={mobileNavLinkStyle}
            onClick={closeMenu}
          >
            Blog
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
