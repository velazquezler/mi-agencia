import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Proof.css';

gsap.registerPlugin(ScrollTrigger);

export default function Proof() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const numbersStripRef = useRef(null);

  useEffect(() => {
    // ── Testimonial cards entrance stagger ─────────────────────
    const cards = gridRef.current?.querySelectorAll('.proof-card') || [];
    const cardsStagger = gsap.fromTo(cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // ── Metrics count-up animation ─────────────────────────────
    let counterTweenInstances = [];
    let scrollTriggerInstance = null;

    if (numbersStripRef.current) {
      const counterEls = numbersStripRef.current.querySelectorAll('[data-target]');
      
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: numbersStripRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          counterEls.forEach(el => {
            const rawTarget = el.getAttribute('data-target');
            const targetVal = parseFloat(rawTarget);
            const isDecimal = rawTarget.includes('.');
            
            const obj = { val: 0 };
            const tween = gsap.to(obj, {
              val: targetVal,
              duration: 2.0,
              ease: 'power2.out',
              onUpdate: () => {
                if (el) {
                  if (isDecimal) {
                    el.textContent = obj.val.toFixed(1);
                  } else {
                    el.textContent = Math.floor(obj.val);
                  }
                }
              }
            });
            counterTweenInstances.push(tween);
          });
        }
      });
    }

    return () => {
      cardsStagger.kill();
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      counterTweenInstances.forEach(tween => tween.kill());
    };
  }, []);

  return (
    <section id="proof" ref={sectionRef} aria-labelledby="proof-heading">
      <div className="section-header">
        <div>
          <div className="section-eyebrow t-label-mono reveal-up">
            <span className="section-eyebrow-line" aria-hidden="true"></span>
            Resultados comprobados
          </div>
          <h2 className="t-display-section reveal-up text-[36px] md:text-[64px]" id="proof-heading" style={{ transitionDelay: '0.08s' }}>
            Impacto que<br />se mide en cifras
          </h2>
        </div>
        <p className="t-body-editorial section-desc reveal-up text-text-secondary" style={{ transitionDelay: '0.16s' }}>
          No creemos en el diseño como decoración. Creemos en la precisión estética aplicada metódicamente para desbloquear el crecimiento real de tu negocio.
        </p>
      </div>

      {/* Testimonials */}
      <div className="proof-grid" ref={gridRef} role="list" aria-label="Testimonios de clientes">
        <article className="proof-card reveal-up" role="listitem">
          <div className="proof-quote-mark" aria-hidden="true">"</div>
          <blockquote className="proof-quote">
            FORM Studio rediseñó todo nuestro flujo de envío de dinero en 8 semanas. El abandono de transacciones cayó un 38%. La atención a las microinteracciones — cómo cambia el estado del botón de confirmación — eso es lo que hace que el producto se sienta vivo.
          </blockquote>
          <footer className="proof-author">
            <div className="proof-avatar" aria-hidden="true">AM</div>
            <div>
              <div className="proof-name">Alejandro Morales</div>
              <div className="proof-title-role">Director de Producto, Meridian Fintech · Serie B</div>
            </div>
          </footer>
        </article>

        <article className="proof-card reveal-up" style={{ transitionDelay: '0.1s' }} role="listitem">
          <div className="proof-quote-mark" aria-hidden="true">"</div>
          <blockquote className="proof-quote">
            El sistema de diseño Atlas que construyeron para nosotros ahora impulsa 14 productos internos y un portal público de clientes. La arquitectura de tokens nos permitió cambiar el tema completo en menos de un día durante nuestro rebrand. ROI extraordinario.
          </blockquote>
          <footer className="proof-author">
            <div className="proof-avatar" aria-hidden="true">SK</div>
            <div>
              <div className="proof-name">Sarah Kim</div>
              <div className="proof-title-role">Vicepresidenta de Diseño, Tectonic Systems · SaaS Empresarial</div>
            </div>
          </footer>
        </article>
      </div>

      {/* Metric Cards Row */}
      <div className="numbers-strip reveal-up" ref={numbersStripRef} role="list" aria-label="Métricas clave">
        <div className="number-cell" role="listitem">
          <div className="number-cell-value">
            <span data-target="38">0</span>%
          </div>
          <div className="number-cell-label">REDUCCIÓN DE ABANDONO PROM.</div>
        </div>

        <div className="number-cell" role="listitem">
          <div className="number-cell-value">
            <span data-target="127">0</span>+
          </div>
          <div className="number-cell-label">PRODUCTOS LANZADOS</div>
        </div>

        <div className="number-cell" role="listitem">
          <div className="number-cell-value">
            <span data-target="4.2">0.0</span>×
          </div>
          <div className="number-cell-label">AUMENTO EN CONVERSIÓN</div>
        </div>

        <div className="number-cell" role="listitem">
          <div className="number-cell-value">
            <span data-target="98">0</span>%
          </div>
          <div className="number-cell-label">PUNTUACIÓN DE SATISFACCIÓN</div>
        </div>
      </div>
    </section>
  );
}
