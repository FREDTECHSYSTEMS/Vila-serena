import { useEffect, useState } from "react";

const navLinks = [
  { href: "#essencia", label: "A Pousada" },
  { href: "#acomodacoes", label: "Acomodações" },
  { href: "#gastronomia", label: "Gastronomia" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#galeria", label: "Galeria" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="siteHeader">
      <a href="#inicio" className="brand" aria-label="Pousada Vila Serena - Início">
        <img
          src="/images/logo-vila-serena.png"
          alt="Pousada Vila Serena — Tradição, Conforto e Hospitalidade"
          className="brand__logo"
        />
      </a>

      <nav
        className={`nav${menuOpen ? " is-open" : ""}`}
        id="mainNav"
        aria-label="Navegação principal"
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href="#reservar" className="nav__cta" onClick={closeMenu}>
          Reservar
        </a>
      </nav>

      <button
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="mainNav"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
