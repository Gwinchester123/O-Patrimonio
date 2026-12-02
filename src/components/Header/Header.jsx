import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Header.css";

const manifestationPaths = new Set([
  "/boi-pai-do-campo",
  "/louceiras",
  "/fogosa",
  "/patrimonio-material",
]);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isHomeActive = pathname === "/" && hash !== "#manifestacoes";
  const isManifestationsActive =
    (pathname === "/" && hash === "#manifestacoes") ||
    manifestationPaths.has(pathname);

  function closeMenu() {
    setMenuOpen(false);
  }

  function getNavProps(isActive) {
    return {
      className: isActive ? "nav-current" : undefined,
      "aria-current": isActive ? "page" : undefined,
    };
  }

  return (
    <header className="topbar">
      <Link className="brand" to="/" onClick={closeMenu}>
        <img src="/patrimonio-logo.png" alt="O Patrimônio" />
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      <nav
        id="main-navigation"
        className={menuOpen ? "nav-open" : ""}
        aria-label="Navegação principal"
      >
        <Link to="/" {...getNavProps(isHomeActive)} onClick={closeMenu}>Início</Link>
        <Link to="/#manifestacoes" {...getNavProps(isManifestationsActive)} onClick={closeMenu}>Manifestações</Link>
        <Link to="/galeria" {...getNavProps(pathname === "/galeria")} onClick={closeMenu}>Galeria</Link>
        <Link to="/acervo" {...getNavProps(pathname === "/acervo")} onClick={closeMenu}>Acervo</Link>
        <Link to="/sobre" {...getNavProps(pathname === "/sobre")} onClick={closeMenu}>Sobre</Link>
      </nav>
    </header>
  );
}
