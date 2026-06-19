"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#top", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "solid" : ""}>
      <div className="wrap nav">
        <a href="#top" className="logo">
          <span className="mark">Adara</span>
          <span className="sub">Salón de Eventos</span>
        </a>
        <nav className={"links" + (menuOpen ? " open" : "")}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="btn" onClick={() => setMenuOpen(false)}>
            Cotizar
          </a>
        </nav>
        <div className="burger" onClick={() => setMenuOpen((o) => !o)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
