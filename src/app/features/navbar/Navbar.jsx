import React, { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header role="banner">
      <nav id="nav" className={isScrolled ? 'scrolled' : ''} aria-label="Navegación principal">
        <a href="#hero" className="nav-logo" aria-label="FORM Studio — Volver al inicio">
          <span className="nav-logo-mark" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="5" height="5" fill="#0e0e10"/>
              <rect x="8" y="1" width="5" height="5" fill="#0e0e10"/>
              <rect x="1" y="8" width="5" height="5" fill="#0e0e10"/>
              <rect x="8" y="8" width="5" height="2" fill="#0e0e10"/>
            </svg>
          </span>
          FORM
        </a>
        <ul className="nav-links" role="list">
          <li><a href="#case-studies">Trabajo</a></li>
          <li><a href="#capabilities">Capacidades</a></li>
          <li><a href="#process">Proceso</a></li>
          <li><a href="#proof">Resultados</a></li>
        </ul>
        <a href="#contact" className="nav-cta" id="nav-cta-btn">
          Iniciar proyecto
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </nav>
    </header>
  );
}
