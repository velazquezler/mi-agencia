import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CaseStudies.css';

// Import mockup static assets
import meridianMockup from '../../assets/meridian-mockup.png';
import bentoMockup from '../../assets/bento-labs.png';
import atlasMockup from '../../assets/atlas.png';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudies() {
  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    // ── Case study cards stagger entrance ──────────────────────
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current];
    const cardsStagger = gsap.fromTo(cards,
      { opacity: 0, y: 56 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      }
    );

    // ── Continuous rotation of the card orbs (50s lineal infinito) ──
    const orbSvgs = cards.map(card => card?.querySelector('.case-card-orb-svg')).filter(Boolean);
    const orbRotationTweens = orbSvgs.map(orb => {
      return gsap.to(orb, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 50,
        ease: 'none',
        repeat: -1,
      });
    });

    // ── Case card hover interactive grid & kinetic geometry LERP parallax ──
    const activeRafIds = [];

    cards.forEach(card => {
      if (!card) return;
      const outer = card.querySelector('.card-orb-circle-outer');
      const mid = card.querySelector('.card-orb-circle-mid');
      const inner = card.querySelector('.card-orb-circle-inner');
      const poly = card.querySelector('.card-orb-polygon');

      const elements = [
        { el: outer, depth: 14 },
        { el: mid,   depth:  9 },
        { el: inner, depth:  5 },
        { el: poly,  depth:  7 }
      ];

      const state = elements.map(() => ({ cx: 0, cy: 0, tx: 0, ty: 0 }));
      const LERP = 0.055;
      let rafId = null;
      let active = false;

      const lerp = (a, b, t) => a + (b - a) * t;

      const tickParallax = () => {
        let moving = false;
        elements.forEach(({ el, depth }, i) => {
          if (!el) return;
          const s = state[i];
          s.cx = lerp(s.cx, s.tx, LERP);
          s.cy = lerp(s.cy, s.ty, LERP);
          el.style.transform = `translate(${s.cx.toFixed(2)}px, ${s.cy.toFixed(2)}px)`;
          if (Math.abs(s.cx - s.tx) > 0.02 || Math.abs(s.cy - s.ty) > 0.02) moving = true;
        });
        if (moving || active) {
          rafId = requestAnimationFrame(tickParallax);
        } else {
          rafId = null;
        }
      };

      const startTick = () => {
        if (!rafId) rafId = requestAnimationFrame(tickParallax);
      };

      const handleMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);

        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;

        elements.forEach(({ depth }, i) => {
          state[i].tx = nx * depth;
          state[i].ty = ny * depth;
        });
        startTick();
      };

      const handleMouseEnter = () => {
        active = true;
        startTick();
      };

      const handleMouseLeave = () => {
        active = false;
        elements.forEach((_, i) => {
          state[i].tx = 0;
          state[i].ty = 0;
        });
        startTick();
      };

      card.addEventListener('mousemove', handleMouseMove, { passive: true });
      card.addEventListener('mouseenter', handleMouseEnter, { passive: true });
      card.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      
      activeRafIds.push({
        cancel: () => {
          if (rafId) cancelAnimationFrame(rafId);
          card.removeEventListener('mousemove', handleMouseMove);
          card.removeEventListener('mouseenter', handleMouseEnter);
          card.removeEventListener('mouseleave', handleMouseLeave);
        }
      });
    });

    // Clean up ScrollTriggers, rotations, and raf frames
    return () => {
      cardsStagger.kill();
      orbRotationTweens.forEach(tween => tween.kill());
      activeRafIds.forEach(item => item.cancel());
    };
  }, []);

  return (
    <section id="case-studies" ref={sectionRef} aria-labelledby="case-studies-heading">
      <div className="section-header">
        <div>
          <div className="section-eyebrow t-label-mono reveal-up" id="cs-eyebrow">
            <span className="section-eyebrow-line" aria-hidden="true"></span>
            Casos de estudio
          </div>
          <h2 className="t-display-section reveal-up text-[36px] md:text-[64px]" id="case-studies-heading" style={{ transitionDelay: '0.08s' }}>
            Proyectos que<br />definen industrias
          </h2>
        </div>
        <p className="t-body-editorial section-desc reveal-up text-text-secondary" style={{ transitionDelay: '0.16s' }}>
          Una selección de trabajos recientes donde la meticulosidad técnica se une a una estética premium y brutalista para crear valor de negocio real.
        </p>
      </div>

      <div className="case-grid">
        {/* Primary card — Meridian */}
        <a href="#contact" ref={card1Ref} className="case-card case-card--primary reveal-up group relative overflow-hidden p-0" id="case-card-1" aria-label="Caso de estudio: Meridian Payments — Rediseño de remesas transfronterizas">
          <div className="case-card-grid" aria-hidden="true">
            <div className="case-card-grid-base case-card-grid-scroll"></div>
            <div className="case-card-grid-glow case-card-grid-scroll"></div>
            <div className="case-card-kinetic-wrap">
              <svg className="case-card-orb-svg" viewBox="0 0 900 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="card-orb-circle-outer" cx="450" cy="250" r="220" stroke="#c8f13a" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-mid"   cx="450" cy="250" r="160" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-inner" cx="450" cy="250" r="100" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-h"      x1="0" y1="250" x2="900" y2="250" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-v"      x1="450" y1="0" x2="450" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-a" x1="0" y1="0" x2="900" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-b" x1="900" y1="0" x2="0" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <polygon className="card-orb-polygon" points="450,30 870,470 30,470" stroke="#c8f13a" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke"/>
              </svg>
            </div>
          </div>
          <img src={meridianMockup} alt="Meridian Mockup" className="absolute top-0 right-0 h-full w-auto object-cover object-right-top pointer-events-none opacity-0 scale-95 transition-all duration-500 ease-out group-hover:opacity-30 group-hover:scale-100 z-[2]" style={{ objectFit: 'cover', objectPosition: 'right top' }} />
          <div className="case-card-inner z-10">
            <div>
              <span className="case-tag t-label-mono">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="4"/></svg>
                FinTech · Remesas B2C
              </span>
              <h3 className="case-card-title text-[22px] md:text-[32px]">Meridian Payments — Experiencia de<br />Remesas Transfronterizas</h3>
              <p className="case-card-description t-body-editorial">
                Rediseño completo de la experiencia móvil para una pasarela global. Optimizamos el flujo de envío reduciendo el tiempo de transacción en un 64%.
              </p>
            </div>
            <div className="case-card-footer">
              <div className="t-label-mono text-text-muted">2024 · SaaS B2B</div>
              <div className="case-card-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5.5M11 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </a>

        {/* Secondary card — Bento Labs */}
        <a href="#contact" ref={card2Ref} className="case-card case-card--secondary reveal-up group relative overflow-hidden p-0" id="case-card-2" style={{ transitionDelay: '0.1s' }} aria-label="Caso de estudio: Bento Labs — Incorporación financiera segura">
          <div className="case-card-grid" aria-hidden="true">
            <div className="case-card-grid-base case-card-grid-scroll"></div>
            <div className="case-card-grid-glow case-card-grid-scroll"></div>
            <div className="case-card-kinetic-wrap">
              <svg className="case-card-orb-svg" viewBox="0 0 900 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="card-orb-circle-outer" cx="450" cy="250" r="220" stroke="#c8f13a" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-mid"   cx="450" cy="250" r="160" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-inner" cx="450" cy="250" r="100" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-h"      x1="0" y1="250" x2="900" y2="250" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-v"      x1="450" y1="0" x2="450" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-a" x1="0" y1="0" x2="900" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-b" x1="900" y1="0" x2="0" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <polygon className="card-orb-polygon" points="450,30 870,470 30,470" stroke="#c8f13a" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke"/>
              </svg>
            </div>
          </div>
          <img src={bentoMockup} alt="Bento Labs Mockup" className="absolute top-0 right-0 h-full w-auto object-contain pointer-events-none opacity-0 scale-95 transition-all duration-500 ease-out group-hover:opacity-30 group-hover:scale-100 z-[2]" />
          <div className="case-card-inner z-10">
            <div>
              <span className="case-tag t-label-mono">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="4"/></svg>
                Finanzas B2B · Seguridad
              </span>
              <h3 className="case-card-title text-[20px]" style={{ fontSize: '20px' }}>Bento Labs — Flujo de<br />Incorporación Seguro</h3>
              <p className="case-card-description t-body-editorial">
                Diseño y desarrollo frontend de un proceso de onboarding de nivel empresarial con KYC dinámico integrado.
              </p>
            </div>
            <div className="case-card-footer">
              <div className="t-label-mono text-text-muted">2024 · SaaS B2B</div>
              <div className="case-card-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5.5M11 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </a>

        {/* Secondary card — Design System (Atlas) */}
        <a href="#contact" ref={card3Ref} className="case-card case-card--secondary reveal-up group relative overflow-hidden p-0" id="case-card-3" style={{ transitionDelay: '0.2s' }} aria-label="Caso de estudio: Atlas — Sistema de Diseño Empresarial">
          <div className="case-card-grid" aria-hidden="true">
            <div className="case-card-grid-base case-card-grid-scroll"></div>
            <div className="case-card-grid-glow case-card-grid-scroll"></div>
            <div className="case-card-kinetic-wrap">
              <svg className="case-card-orb-svg" viewBox="0 0 900 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="card-orb-circle-outer" cx="450" cy="250" r="220" stroke="#c8f13a" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-mid"   cx="450" cy="250" r="160" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <circle className="card-orb-circle-inner" cx="450" cy="250" r="100" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-h"      x1="0" y1="250" x2="900" y2="250" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-v"      x1="450" y1="0" x2="450" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-a" x1="0" y1="0" x2="900" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <line className="card-orb-line-diag-b" x1="900" y1="0" x2="0" y2="500" stroke="#c8f13a" stroke-width="0.5" vectorEffect="non-scaling-stroke"/>
                <polygon className="card-orb-polygon" points="450,30 870,470 30,470" stroke="#c8f13a" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke"/>
              </svg>
            </div>
          </div>
          <img src={atlasMockup} alt="Atlas Mockup" className="absolute top-0 right-0 h-full w-auto object-contain pointer-events-none opacity-0 scale-95 transition-all duration-500 ease-out group-hover:opacity-30 group-hover:scale-100 z-[2]" />
          <div className="case-card-inner z-10">
            <div>
              <span className="case-tag t-label-mono">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="4"/></svg>
                Sistema de Diseño · Empresarial
              </span>
              {/* Padding offset remains perfectly intact to keep Ñ unclipped */}
              <h3 className="case-card-title pt-[0.15em] -mt-[0.15em] overflow-visible text-[22px] md:text-[32px]">Atlas — Sistema de<br />Diseño Empresarial</h3>
              <p className="case-card-description t-body-editorial">
                Arquitectura y despliegue de un sistema de diseño multi-plataforma. Unificamos la consistencia visual y de marca en más de 200 componentes interactivos reutilizables.
              </p>
            </div>
            <div className="case-card-footer">
              <div className="t-label-mono text-text-muted">2023 · 200+ Componentes</div>
              <div className="case-card-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5.5M11 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
