import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const deadLayerRef = useRef(null);
  const illuminatedLayerRef = useRef(null);
  const orbSvgRef = useRef(null);
  
  // Parallax elements
  const outerCircleRef = useRef(null);
  const midCircleRef = useRef(null);
  const innerCircleRef = useRef(null);
  const polygonRef = useRef(null);

  // Entrance animation nodes
  const eyebrowRef = useRef(null);
  const htl1Ref = useRef(null);
  const htl2Ref = useRef(null);
  const htl3Ref = useRef(null);
  const subColRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const svgWrapRef = useRef(null);
  const titleWrapRef = useRef(null);

  useEffect(() => {
    // ── Hero Entrance animation ──────────────────────────────
    gsap.set(svgWrapRef.current, { xPercent: -50, yPercent: -50 });
    gsap.set(scrollIndicatorRef.current, { xPercent: -50, y: 20 });

    const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTL
      .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.3)
      .to(htl1Ref.current, { y: '0%', duration: 0.75 }, 0.5)
      .to(htl2Ref.current, { y: '0%', duration: 0.75 }, 0.62)
      .to(htl3Ref.current, { y: '0%', duration: 0.75 }, 0.74)
      .to(subColRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.9)
      .to(scrollIndicatorRef.current, { opacity: 1, y: 0, duration: 0.5 }, 1.1);

    // Parallax scroll animations
    const svgScrollTrigger = gsap.to(svgWrapRef.current, {
      yPercent: -75,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    });

    const titleScrollTrigger = gsap.to(titleWrapRef.current, {
      y: '8%',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
      }
    });

    // ── Infinite Grid Engine ─────────────────────────────────
    const CELL = 40;
    const SPEED = 0.5;
    let offsetX = 0;
    let offsetY = 0;
    let gridRafId = null;

    const tickGrid = () => {
      offsetX = (offsetX + SPEED) % CELL;
      offsetY = (offsetY + SPEED) % CELL;

      const pos = `${offsetX}px ${offsetY}px`;
      if (deadLayerRef.current) deadLayerRef.current.style.backgroundPosition = pos;
      if (illuminatedLayerRef.current) illuminatedLayerRef.current.style.backgroundPosition = pos;

      // Sync active card grids
      const cardGrids = document.querySelectorAll('.case-card-grid-scroll');
      cardGrids.forEach(grid => {
        grid.style.backgroundPosition = pos;
      });

      gridRafId = requestAnimationFrame(tickGrid);
    };
    gridRafId = requestAnimationFrame(tickGrid);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(gridRafId);
        gridRafId = null;
      } else {
        if (!gridRafId) gridRafId = requestAnimationFrame(tickGrid);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // ── Cursor Radial Mask Engine ────────────────────────────
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const RADIUS = 300;
    let pendingX = -999;
    let pendingY = -999;
    let maskFrameQueued = false;

    const writeMask = () => {
      if (illuminatedLayerRef.current) {
        const gradient = `radial-gradient(${RADIUS}px circle at ${pendingX}px ${pendingY}px, black 0%, transparent 100%)`;
        illuminatedLayerRef.current.style.webkitMaskImage = gradient;
        illuminatedLayerRef.current.style.maskImage = gradient;
      }
      maskFrameQueued = false;
    };

    const handleMouseMove = (e) => {
      if (reducedMotion.matches) return;
      const rect = heroRef.current.getBoundingClientRect();
      pendingX = e.clientX - rect.left;
      pendingY = e.clientY - rect.top;

      if (!maskFrameQueued) {
        maskFrameQueued = true;
        requestAnimationFrame(writeMask);
      }
    };

    const handleMouseLeave = () => {
      pendingX = -999;
      pendingY = -999;
      if (!maskFrameQueued) {
        maskFrameQueued = true;
        requestAnimationFrame(writeMask);
      }
    };

    if (!reducedMotion.matches) {
      heroRef.current.addEventListener('mousemove', handleMouseMove, { passive: true });
      heroRef.current.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    } else if (illuminatedLayerRef.current) {
      illuminatedLayerRef.current.style.display = 'none';
    }

    // ── Kinetic Geometry Motor ───────────────────────────────
    let orbRotationTween = null;
    let parallaxRafId = null;
    let heroActive = false;

    if (!reducedMotion.matches && orbSvgRef.current) {
      orbRotationTween = gsap.to(orbSvgRef.current, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 50,
        ease: 'none',
        repeat: -1,
      });

      const nodes = [
        { ref: outerCircleRef, depth: 14 },
        { ref: midCircleRef, depth: 9 },
        { ref: innerCircleRef, depth: 5 },
        { ref: polygonRef, depth: 7 },
      ];

      const state = nodes.map(() => ({ cx: 0, cy: 0, tx: 0, ty: 0 }));
      const LERP = 0.055;
      const lerp = (a, b, t) => a + (b - a) * t;

      const tickParallax = () => {
        let moving = false;
        nodes.forEach(({ ref, depth }, i) => {
          if (!ref.current) return;
          const s = state[i];
          s.cx = lerp(s.cx, s.tx, LERP);
          s.cy = lerp(s.cy, s.ty, LERP);
          ref.current.style.transform = `translate(${s.cx.toFixed(2)}px, ${s.cy.toFixed(2)}px)`;
          if (Math.abs(s.cx - s.tx) > 0.02 || Math.abs(s.cy - s.ty) > 0.02) moving = true;
        });
        parallaxRafId = (moving || heroActive) ? requestAnimationFrame(tickParallax) : null;
      };

      const startTick = () => {
        if (!parallaxRafId) parallaxRafId = requestAnimationFrame(tickParallax);
      };

      const handleHeroMouseMove = (e) => {
        const rect = heroRef.current.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        nodes.forEach(({ depth }, i) => {
          state[i].tx = nx * depth;
          state[i].ty = ny * depth;
        });
        startTick();
      };

      const handleHeroMouseEnter = () => {
        heroActive = true;
        startTick();
      };

      const handleHeroMouseLeave = () => {
        heroActive = false;
        nodes.forEach((_, i) => {
          state[i].tx = 0;
          state[i].ty = 0;
        });
        startTick();
      };

      heroRef.current.addEventListener('mousemove', handleHeroMouseMove, { passive: true });
      heroRef.current.addEventListener('mouseenter', handleHeroMouseEnter, { passive: true });
      heroRef.current.addEventListener('mouseleave', handleHeroMouseLeave, { passive: true });
    }

    // Clean up all triggers
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(gridRafId);
      cancelAnimationFrame(parallaxRafId);
      if (orbRotationTween) orbRotationTween.kill();
      svgScrollTrigger.kill();
      titleScrollTrigger.kill();
    };
  }, []);

  return (
    <>
      <section id="hero" ref={heroRef} aria-label="Inicio">
        {/* Infinite Grid Layers */}
        <div id="hero-grid-dead" ref={deadLayerRef} aria-hidden="true"></div>
        <div id="hero-grid-illuminated" ref={illuminatedLayerRef} aria-hidden="true"></div>
        
        {/* Ambient Lime Glow Orbs */}
        <div id="hero-glow-a" aria-hidden="true"></div>
        <div id="hero-glow-b" aria-hidden="true"></div>

        {/* Left: Main title */}
        <div className="hero-title-wrap" ref={titleWrapRef}>
          {/* SVG Geometric Ornament */}
          <div className="hero-svg-wrap" ref={svgWrapRef} aria-hidden="true">
            <svg id="hero-orb-svg" ref={orbSvgRef} viewBox="0 0 900 500" fill="none" xmlns="http://www.w3.org/2000/svg" vectorEffect="non-scaling-stroke" style={{ transformOrigin: '50% 50%' }}>
              <circle ref={outerCircleRef} cx="450" cy="250" r="220" stroke="#c8f13a" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
              <circle ref={midCircleRef} cx="450" cy="250" r="160" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <circle ref={innerCircleRef} cx="450" cy="250" r="100" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <line id="orb-line-h" x1="0" y1="250" x2="900" y2="250" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <line id="orb-line-v" x1="450" y1="0" x2="450" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <line id="orb-line-diag-a" x1="0" y1="0" x2="900" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <line id="orb-line-diag-b" x1="900" y1="0" x2="0" y2="500" stroke="#c8f13a" strokeWidth="0.5" vectorEffect="non-scaling-stroke"/>
              <polygon ref={polygonRef} points="450,30 870,470 30,470" stroke="#c8f13a" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke"/>
            </svg>
          </div>
          
          <div className="hero-eyebrow t-label-mono" ref={eyebrowRef}>
            <span className="hero-eyebrow-dot" aria-hidden="true"></span>
            <span>Agencia de Diseño UX/UI — Fund. 2019</span>
          </div>

          {/* Expanded mask padding fixes for Ñ diacritic tilde */}
          <h1 className="t-display-hero">
            <span className="hero-title-line pt-[0.15em] -mt-[0.15em]" aria-hidden="true" style={{ display: 'block' }}>
              <span className="hero-title-line-inner" ref={htl1Ref}>Diseño</span>
            </span>
            <span className="hero-title-line pt-[0.15em] -mt-[0.15em]" aria-hidden="true" style={{ display: 'block' }}>
              <span className="hero-title-line-inner" ref={htl2Ref}>Que</span>
            </span>
            <span className="hero-title-line pt-[0.15em] -mt-[0.15em]" aria-hidden="true" style={{ display: 'block' }}>
              <span className="hero-title-line-inner hero-title-accent" ref={htl3Ref}>Convierte</span>
            </span>
          </h1>
          <span className="sr-only">Diseño Que Convierte</span>
        </div>

        {/* Right: Descriptor + CTAs */}
        <div className="hero-sub-col" ref={subColRef}>
          <p className="t-body-editorial hero-desc">
            Diseñamos productos digitales en la intersección de forma y función — flujos FinTech, sistemas de incorporación y lenguajes de diseño que los usuarios aman y los negocios necesitan.
          </p>
          <div className="hero-cta-row">
            <a href="#case-studies" className="btn-primary">
              Explora nuestro trabajo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 11L11 3M11 3H5.5M11 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#process" className="btn-ghost">
              Nuestro proceso
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
          
          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">20+</div>
              <div className="hero-stat-label">Proyectos FinTech</div>
            </div>
            <div>
              <div className="hero-stat-value">Awwwards</div>
              <div className="hero-stat-label">4× Nominaciones</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator centered at bottom */}
        <div className="hero-scroll-indicator" id="hero-scroll" ref={scrollIndicatorRef}>
          <div className="t-label-mono text-text-muted select-none whitespace-nowrap tracking-widest text-[10px]">
            DESPLAZA
          </div>
          <div className="hero-scroll-line" aria-hidden="true"></div>
        </div>
      </section>

      {/* Infinite Horizontal Ticker */}
      <section className="ticker-section" aria-label="Tecnologías y enfoque">
        <div className="ticker-track">
          {/* Row 1 */}
          <span className="ticker-item">Sistemas de Diseño de Alta Fidelidad <span className="ticker-separator"></span></span>
          <span className="ticker-item">Optimizado para Conversión <span className="ticker-separator"></span></span>
          <span className="ticker-item">Diseño Accesible Primero <span className="ticker-separator"></span></span>
          <span className="ticker-item">Integración React & Tailwind <span className="ticker-separator"></span></span>
          {/* Row 2 (Duplicate for loop) */}
          <span className="ticker-item">Sistemas de Diseño de Alta Fidelidad <span className="ticker-separator"></span></span>
          <span className="ticker-item">Optimizado para Conversión <span className="ticker-separator"></span></span>
          <span className="ticker-item">Diseño Accesible Primero <span className="ticker-separator"></span></span>
          <span className="ticker-item">Integración React & Tailwind <span className="ticker-separator"></span></span>
        </div>
      </section>
    </>
  );
}
