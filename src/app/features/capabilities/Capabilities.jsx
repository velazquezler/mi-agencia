import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Capabilities.css';

gsap.registerPlugin(ScrollTrigger);

export default function Capabilities() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const capItems = gridRef.current?.querySelectorAll('.cap-item') || [];

    // ── Stagger entrance ──────────────────────────────
    const capStagger = gsap.fromTo(capItems,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // ── Hover micro-interaction scale feedback ──────
    const hoverTweens = [];
    capItems.forEach((item) => {
      const enterHandler = () => {
        gsap.to(item, { scale: 1.01, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
      };
      const leaveHandler = () => {
        gsap.to(item, { scale: 1, duration: 0.2, ease: 'power2.in', overwrite: 'auto' });
      };

      item.addEventListener('mouseenter', enterHandler);
      item.addEventListener('mouseleave', leaveHandler);

      hoverTweens.push({
        clear: () => {
          item.removeEventListener('mouseenter', enterHandler);
          item.removeEventListener('mouseleave', leaveHandler);
        }
      });
    });

    return () => {
      capStagger.kill();
      hoverTweens.forEach(tween => tween.clear());
    };
  }, []);

  return (
    <section id="capabilities" ref={sectionRef} aria-labelledby="capabilities-heading">
      <div className="section-header">
        <div>
          <div className="section-eyebrow t-label-mono reveal-up">
            <span className="section-eyebrow-line" aria-hidden="true"></span>
            Lo que hacemos
          </div>
          <h2 className="t-display-section reveal-up text-[36px] md:text-[64px]" id="capabilities-heading" style={{ transitionDelay: '0.08s' }}>
            Nuestras<br />Capacidades
          </h2>
        </div>
        <p className="t-body-editorial section-desc reveal-up text-text-secondary" style={{ transitionDelay: '0.16s' }}>
          Uniendo el rigor analítico del diseño UX centrado en la conversión con una ejecución de desarrollo frontend impecable y de alto rendimiento.
        </p>
      </div>

      <div className="cap-grid" ref={gridRef} role="list" aria-label="Lista de capacidades">
        {/* Item 1 */}
        <div className="cap-item reveal-up" role="listitem">
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M12 6v6l4 2"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">01 / ESTRATEGIA</div>
            <h3 className="cap-title mt-2">Investigación de<br />Usuario y UX</h3>
          </div>
          <p className="cap-desc">
            Auditorías heurísticas completas, mapeo de historias de usuario, arquitectura de información y pruebas de usabilidad con métricas cualitativas para validar decisiones.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Pruebas A/B</span>
            <span className="cap-tag">User Journeys</span>
            <span className="cap-tag">KPIs de UX</span>
          </div>
        </div>

        {/* Item 2 */}
        <div className="cap-item reveal-up" role="listitem" style={{ transitionDelay: '0.05s' }}>
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12a10 10 0 0 1 10-10z"/>
              <path d="M12 6a6 6 0 0 1 6 6"/>
              <path d="M12 10a2 2 0 0 1 2 2"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">02 / ESTÉTICA</div>
            <h3 className="cap-title mt-2">Diseño de<br />Interacción</h3>
          </div>
          <p className="cap-desc">
            Interfaces de alta fidelidad, prototipado interactivo avanzado, micro-animaciones dinámicas y layouts adaptables con estética brutalista y contemporánea.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Figma Pro</span>
            <span className="cap-tag">Motion Design</span>
            <span className="cap-tag">UI Brutalista</span>
          </div>
        </div>

        {/* Item 3 */}
        <div className="cap-item reveal-up" role="listitem" style={{ transitionDelay: '0.1s' }}>
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/>
              <polyline points="2 17 12 22 22 17"/>
              <polyline points="2 12 12 17 22 12"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">03 / INGENIERÍA</div>
            <h3 className="cap-title mt-2">Ingeniería de<br />Sistemas de Diseño</h3>
          </div>
          <p className="cap-desc">
            Construcción de bibliotecas modulares, semántica de tokens de diseño para múltiples plataformas, documentación integral y componentes testeados bajo WCAG.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Tokens CSS</span>
            <span className="cap-tag">React / Vue</span>
            <span className="cap-tag">Storybook</span>
          </div>
        </div>

        {/* Item 4 */}
        <div className="cap-item reveal-up" role="listitem" style={{ transitionDelay: '0.15s' }}>
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">04 / CÓDIGO</div>
            <h3 className="cap-title mt-2">Desarrollo Web<br />Premium</h3>
          </div>
          <p className="cap-desc">
            Desarrollo frontend nativo con performance sobresaliente. Integración de animaciones ScrollTrigger aceleradas por hardware y carga diferida inteligente.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Vite & Next.js</span>
            <span className="cap-tag">GSAP Engine</span>
            <span className="cap-tag">Lighthouse 100</span>
          </div>
        </div>

        {/* Item 5 */}
        <div className="cap-item reveal-up" role="listitem" style={{ transitionDelay: '0.2s' }}>
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.9 12.9a9 9 0 1 0-8 8"/>
              <path d="M12 22a9 9 0 0 0 9-9"/>
              <path d="M22 22l-4.3-4.3"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">05 / ANALÍTICA</div>
            <h3 className="cap-title mt-2">Optimización de<br />Conversión (CRO)</h3>
          </div>
          <p className="cap-desc">
            Embudo de ventas analítico, configuración de eventos personalizados, optimización de velocidad crítica de carga y diseño persuasivo basado en comportamiento.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Analytics</span>
            <span className="cap-tag">Funnels</span>
            <span className="cap-tag">Metrics</span>
          </div>
        </div>

        {/* Item 6 */}
        <div className="cap-item reveal-up" role="listitem" style={{ transitionDelay: '0.25s' }}>
          <div className="cap-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </div>
          <div>
            <div className="cap-number">06 / CONSULTORÍA</div>
            <h3 className="cap-title mt-2">Consultoría y<br />Mentoría Técnica</h3>
          </div>
          <p className="cap-desc">
            Ayudamos a escalar equipos internos mediante flujos de trabajo optimizados (Git, Figma, tokens de diseño), revisiones de código y consultoría arquitectónica.
          </p>
          <div className="cap-tags">
            <span className="cap-tag">Agile / Git</span>
            <span className="cap-tag">Design Ops</span>
            <span className="cap-tag">Mentoría</span>
          </div>
        </div>
      </div>
    </section>
  );
}
