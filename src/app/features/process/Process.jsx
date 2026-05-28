import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const spineFillRef = useRef(null);

  useEffect(() => {
    // ── Process spine animation (scroll-bound) ─────────────────
    const spineScroll = gsap.to(spineFillRef.current, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current,
        start: 'top 60%',
        end: 'bottom 60%',
        scrub: 1,
      }
    });

    // Activate process steps based on scroll
    const steps = timelineRef.current?.querySelectorAll('.process-step') || [];
    const triggers = [];

    steps.forEach((step) => {
      const trigger = ScrollTrigger.create({
        trigger: step,
        start: 'top 55%',
        onEnter: () => step.classList.add('is-active'),
        onLeaveBack: () => step.classList.remove('is-active'),
      });
      triggers.push(trigger);
    });

    return () => {
      spineScroll.kill();
      triggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} aria-labelledby="process-heading">
      <div className="process-bg"></div>

      <div className="section-header">
        <div>
          <div className="section-eyebrow t-label-mono reveal-up">
            <span className="section-eyebrow-line" aria-hidden="true"></span>
            Cómo trabajamos
          </div>
          <h2 className="t-display-section reveal-up text-[36px] md:text-[64px]" id="process-heading" style={{ transitionDelay: '0.08s' }}>
            Nuestro<br />Proceso
          </h2>
        </div>
        <p className="t-body-editorial section-desc reveal-up text-text-secondary" style={{ transitionDelay: '0.16s' }}>
          Un camino estructurado de cuatro fases diseñado para eliminar la incertidumbre, acelerar el desarrollo y garantizar resultados excepcionales desde el primer día.
        </p>
      </div>

      <div className="process-timeline" ref={timelineRef}>
        {/* Central timeline line */}
        <div className="process-spine">
          <div className="process-spine-fill" ref={spineFillRef}></div>
        </div>

        {/* Step 1 */}
        <div className="process-step" role="listitem">
          <div className="process-step-dot">
            <span className="process-step-number">01</span>
          </div>
          <div className="process-step-content">
            <h3 className="process-step-title">Descubrimiento y Estrategia</h3>
            <p className="process-step-desc">
              Analizamos a fondo tu producto, competidores y audiencias. Definimos los alcances arquitectónicos, diagramamos flujos de usuario iniciales y establecemos los KPIs de conversión y negocio.
            </p>
            <div className="process-step-deliverables">
              <span className="process-deliverable">Plan de Producto</span>
              <span className="process-deliverable">Arquitectura de Información</span>
              <span className="process-deliverable">Mapa de Flujos</span>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="process-step" role="listitem">
          <div className="process-step-dot">
            <span className="process-step-number">02</span>
          </div>
          <div className="process-step-content">
            <h3 className="process-step-title">Diseño de Experiencia (UX/UI)</h3>
            <p className="process-step-desc">
              Diseño visual y de movimiento de alta fidelidad. Construimos wireframes avanzados, iteramos sobre prototipos animados navegables y refinamos las interacciones críticas.
            </p>
            <div className="process-step-deliverables">
              <span className="process-deliverable">Prototipos en Figma</span>
              <span className="process-deliverable">UI de Alta Fidelidad</span>
              <span className="process-deliverable">Motion System</span>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="process-step" role="listitem">
          <div className="process-step-dot">
            <span className="process-step-number">03</span>
          </div>
          <div className="process-step-content">
            <h3 className="process-step-title">Sistemas de Diseño y Tokens</h3>
            <p className="process-step-desc">
              Diseño de la arquitectura del lenguaje visual. Traducimos la marca a tokens reutilizables, documentamos comportamientos interactivos y empaquetamos componentes de forma modular.
            </p>
            <div className="process-step-deliverables">
              <span className="process-deliverable">Biblioteca de Tokens</span>
              <span className="process-deliverable">Componentes Figma</span>
              <span className="process-deliverable">Guías de Estilo</span>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="process-step" role="listitem">
          <div className="process-step-dot">
            <span className="process-step-number">04</span>
          </div>
          <div className="process-step-content">
            <h3 className="process-step-title">Desarrollo y Lanzamiento</h3>
            <p className="process-step-desc">
              Traducción impecable del diseño a código de producción semántico, responsive y de alto rendimiento. Realizamos auditorías de performance, SEO y accesibilidad antes del despliegue final.
            </p>
            <div className="process-step-deliverables">
              <span className="process-deliverable">Código Limpio</span>
              <span className="process-deliverable">Auditoría SEO & WCAG</span>
              <span className="process-deliverable">Despliegue</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
