"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="border-b border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-8">

        {/* TOP NAVBAR */}
        <div className="flex items-center justify-between py-6">

          {/* LOGO */}
          <a
  href="/"
  onClick={closeMenu}
  className="flex items-center"
>
  <img
    src="/images/logo-navbar.svg"
    alt="Frankyshots"
    className="h-11 w-auto object-contain sm:h-12"
  />
</a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 text-sm md:flex">

            <a href="/" className="transition hover:text-gray-400">
              Home
            </a>

            <a href="/wildlife" className="transition hover:text-gray-400">
              Wildlife
            </a>

            <a
              href="/documentaries"
              className="transition hover:text-gray-400"
            >
              Documentaries
            </a>

            <a
              href="/photography"
              className="transition hover:text-gray-400"
            >
              Photography
            </a>

            <a href="/projects" className="transition hover:text-gray-400">
              Projects
            </a>

            <a href="/about" className="transition hover:text-gray-400">
              About
            </a>

            <a href="/franky" className="transition hover:text-gray-400">
              Franky
            </a>

            <a href="/contact" className="transition hover:text-gray-400">
              Contact
            </a>

            <form action="/wildlife" method="get" className="flex">
              <input
                type="search"
                name="q"
                placeholder="Search species"
                aria-label="Search wildlife species"
                className="w-36 border border-white/20 bg-neutral-950 px-3 py-2 text-sm text-white placeholder:text-gray-500 outline-none transition focus:w-48 focus:border-white/60"
              />
            </form>

          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-xl md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

        </div>


        {/* MOBILE MENU */}
        {menuOpen && (
          <nav className="border-t border-white/10 py-5 md:hidden">

            <div className="flex flex-col">

              <a
                href="/"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Home
              </a>

              <a
                href="/wildlife"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Wildlife
              </a>

              <a
                href="/documentaries"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Documentaries
              </a>

              <a
                href="/photography"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Photography
              </a>

              <a
                href="/projects"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Projects
              </a>

              <a
                href="/about"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                About
              </a>

              <a
                href="/franky"
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Franky
              </a>

              <a
                href="/contact"
                onClick={closeMenu}
                className="py-4 text-sm uppercase tracking-widest transition hover:text-gray-400"
              >
                Contact
              </a>

              <form action="/wildlife" method="get" className="py-4">
                <input
                  type="search"
                  name="q"
                  placeholder="Search species... e.g. pitta"
                  aria-label="Search wildlife species"
                  className="w-full border border-white/20 bg-neutral-950 px-4 py-3 text-base text-white placeholder:text-gray-500 outline-none focus:border-white/60"
                />
              </form>

            </div>

          </nav>
        )}

      </div>
    </header>
  );
}