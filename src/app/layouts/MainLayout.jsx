import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../features/navbar/Navbar';
import Hero from '../features/hero/Hero';
import CaseStudies from '../features/case-studies/CaseStudies';
import Capabilities from '../features/capabilities/Capabilities';
import Process from '../features/process/Process';
import Proof from '../features/proof/Proof';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MainLayout() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const contactHeadingRef = useRef(null);
  const submitBtnRef = useRef(null);
  const formRef = useRef(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    // ── Custom Cursor ──────────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Event delegation for cursor hover effect
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .case-card, .cap-item');
      if (target) {
        cursorDotRef.current?.classList.add('is-hovering');
        cursorRingRef.current?.classList.add('is-hovering');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], .case-card, .cap-item');
      if (target) {
        cursorDotRef.current?.classList.remove('is-hovering');
        cursorRingRef.current?.classList.remove('is-hovering');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    let rafId;
    const animateCursor = () => {
      dotX += (mouseX - dotX) * 0.2;
      dotY += (mouseY - dotY) * 0.2;
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${dotX}px`;
        cursorDotRef.current.style.top = `${dotY}px`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = `${ringX}px`;
        cursorRingRef.current.style.top = `${ringY}px`;
      }
      rafId = requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // ── Scroll-triggered reveal utility ───────────────────────
    const revealUps = gsap.utils.toArray('.reveal-up');
    revealUps.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    const revealLefts = gsap.utils.toArray('.reveal-left');
    revealLefts.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -48 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // ── Contact section text scramble effect ───────────────────
    let scrambleInterval = null;
    ScrollTrigger.create({
      trigger: '#contact',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        let iterations = 0;
        clearInterval(scrambleInterval);
        scrambleInterval = setInterval(() => {
          contactHeadingRef.current?.querySelectorAll('[data-char]') || null;
          iterations++;
          if (iterations > 12) clearInterval(scrambleInterval);
        }, 50);
      }
    });

    // Clean up
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(rafId);
      clearInterval(scrambleInterval);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;

    if (!name || !email || !message) {
      if (!name) { document.getElementById('contact-name').focus(); return; }
      if (!email) { document.getElementById('contact-email').focus(); return; }
      if (!message) { document.getElementById('contact-message').focus(); return; }
    }

    setIsSubmitting(true);

    // Simulate async send
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Spring entrance for success state
      if (submitBtnRef.current) {
        gsap.fromTo(submitBtnRef.current, { scale: 0.96 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      }

      // Reset after 4 seconds
      setTimeout(() => {
        setFormState({
          name: '',
          email: '',
          company: '',
          budget: '',
          message: ''
        });
        setSubmitSuccess(false);
      }, 4000);
    }, 1600);
  };

  return (
    <>
      {/* Custom Cursor */}
      <div id="cursor-dot" ref={cursorDotRef} aria-hidden="true"></div>
      <div id="cursor-ring" ref={cursorRingRef} aria-hidden="true"></div>

      {/* Skip Link (Accessibility) */}
      <a 
        href="#main" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-canvas focus:rounded"
        style={{
          background: 'var(--color-accent)',
          color: '#0e0e10',
          fontFamily: 'var(--sds-typography-family-mono)',
          fontWeight: 700,
          fontSize: '12px',
          letterSpacing: '0.04em',
          textTransform: 'uppercase'
        }}
      >
        Ir al contenido principal
      </a>

      {/* Navigation */}
      <Navbar />

      <main id="main">
        {/* Hero Section */}
        <Hero />

        {/* Case Studies Section */}
        <CaseStudies />

        {/* Capabilities Section */}
        <Capabilities />

        {/* Process Section */}
        <Process />

        {/* Testimonials & Proof */}
        <Proof />

        {/* Contact (Brutalist CTA) */}
        <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden py-24 px-6 md:px-12 bg-canvas">
          <div className="contact-bg-text select-none pointer-events-none absolute bottom-[-0.2em] left-1/2 -translate-x-1/2 font-sans font-bold uppercase text-transparent whitespace-nowrap tracking-hero text-[80px] md:text-[140px] lg:text-[200px]" style={{ WebkitTextStroke: '1px rgba(200,241,58,0.05)' }} aria-hidden="true">
            FORM
          </div>

          <div className="contact-inner relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-start max-w-[1200px] mx-auto">
            {/* Left: editorial statement */}
            <div className="flex flex-col gap-12">
              <div className="section-eyebrow t-label-mono reveal-left flex items-center gap-3 text-accent mb-8">
                <span className="section-eyebrow-line w-6 h-[1px] bg-accent" aria-hidden="true"></span>
                Iniciar proyecto
              </div>
              <h2 ref={contactHeadingRef} className="t-display-section reveal-left mb-4 text-[36px] md:text-[64px]" style={{ transitionDelay: '0.08s' }} id="contact-heading">
                ¿Listo para<br />lanzar algo<br /><span className="text-accent">excepcional?</span>
              </h2>
              <p className="t-body-editorial reveal-left text-text-secondary max-w-[380px]" style={{ transitionDelay: '0.16s' }}>
                Aceptamos un máximo de cuatro nuevos proyectos por trimestre. Si tu ventana está abierta, hablemos. Respondemos en un día hábil.
              </p>

              {/* Contact info block */}
              <div className="reveal-left flex flex-col gap-6 mt-4" style={{ transitionDelay: '0.24s' }}>
                <a href="mailto:hello@formstudio.io" className="btn-ghost flex items-center gap-4 text-text-secondary" aria-label="Escríbenos a hello@formstudio.io">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
                    <path d="M2 5L8 9.5L14 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
                  </svg>
                  hello@formstudio.io
                </a>
                <div className="t-body-technical text-text-muted flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
                    <path d="M7 3.5V7L9.5 9.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
                  </svg>
                  UTC−6 · Responde normalmente en 24h
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <form ref={formRef} onSubmit={handleFormSubmit} className="contact-form reveal-up flex flex-col gap-8" novalidate aria-label="Formulario de consulta de proyecto">
                <div className="form-field flex flex-col gap-2">
                  <label htmlFor="contact-name" className="form-label font-mono text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Tu nombre <span aria-label="requerido">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    className="form-input bg-surface1 border border-border-subtle rounded-lg px-6 py-4 text-text-primary transition-all duration-200 w-full min-h-[52px]"
                    placeholder="ej. Valeria Torres"
                    autoComplete="name"
                    required
                    aria-required="true"
                    disabled={isSubmitting || submitSuccess}
                  />
                </div>
                <div className="form-field flex flex-col gap-2">
                  <label htmlFor="contact-email" className="form-label font-mono text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Correo corporativo <span aria-label="requerido">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    className="form-input bg-surface1 border border-border-subtle rounded-lg px-6 py-4 text-text-primary transition-all duration-200 w-full min-h-[52px]"
                    placeholder="tu@empresa.com"
                    autoComplete="email"
                    required
                    aria-required="true"
                    disabled={isSubmitting || submitSuccess}
                  />
                </div>
                <div className="form-field flex flex-col gap-2">
                  <label htmlFor="contact-company" className="form-label font-mono text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Empresa / Producto
                  </label>
                  <input
                    type="text"
                    id="contact-company"
                    name="company"
                    value={formState.company}
                    onChange={handleInputChange}
                    className="form-input bg-surface1 border border-border-subtle rounded-lg px-6 py-4 text-text-primary transition-all duration-200 w-full min-h-[52px]"
                    placeholder="ej. Meridian Fintech"
                    autoComplete="organization"
                    disabled={isSubmitting || submitSuccess}
                  />
                </div>
                <div className="form-field flex flex-col gap-2">
                  <label htmlFor="contact-budget" className="form-label font-mono text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Rango de presupuesto estimado
                  </label>
                  <select 
                    id="contact-budget" 
                    name="budget" 
                    value={formState.budget}
                    onChange={handleInputChange}
                    className="form-input bg-surface1 border border-border-subtle rounded-lg px-6 py-4 text-text-primary transition-all duration-200 w-full min-h-[52px]" 
                    aria-label="Selecciona un rango de presupuesto"
                    disabled={isSubmitting || submitSuccess}
                  >
                    <option value="" disabled>Selecciona un rango</option>
                    <option value="25-50k">$25,000 – $50,000 USD</option>
                    <option value="50-100k">$50,000 – $100,000 USD</option>
                    <option value="100k+">Más de $100,000 USD</option>
                    <option value="ongoing">Soporte mensual continuo</option>
                  </select>
                </div>
                <div className="form-field flex flex-col gap-2">
                  <label htmlFor="contact-message" className="form-label font-mono text-[11px] font-bold tracking-widest uppercase text-text-muted">
                    Cuéntanos sobre tu proyecto <span aria-label="requerido">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formState.message}
                    onChange={handleInputChange}
                    className="form-textarea bg-surface1 border border-border-subtle rounded-lg px-6 py-4 text-text-primary transition-all duration-200 w-full min-h-[120px] resize-y"
                    placeholder="¿Qué estás construyendo? ¿Qué problema resuelves? ¿Cómo se ve el éxito en 6 meses?"
                    required
                    aria-required="true"
                    disabled={isSubmitting || submitSuccess}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  ref={submitBtnRef}
                  className="btn-submit w-full min-h-[52px] bg-accent border-2 border-accent text-canvas font-mono text-sm font-bold tracking-widest uppercase rounded-full inline-flex items-center justify-center gap-3 transition-all duration-200"
                  disabled={isSubmitting || submitSuccess}
                  style={submitSuccess ? {
                    background: 'transparent',
                    color: 'var(--color-accent)',
                    borderColor: 'var(--color-accent)'
                  } : {}}
                >
                  {isSubmitting && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ animation: 'spin 0.8s linear infinite' }}>
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="28" strokeDashoffset="10" vector-effect="non-scaling-stroke"/>
                      </svg>
                      Enviando…
                    </>
                  )}
                  {submitSuccess && (
                    <>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Resumen recibido — hablamos pronto
                    </>
                  )}
                  {!isSubmitting && !submitSuccess && (
                    <>
                      Enviar resumen del proyecto
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M3 11L11 3M11 3H5.5M11 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
                <p className="t-label-mono text-text-muted text-center">Sin compromiso. Respondemos en 24 horas.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer role="contentinfo" className="flex flex-col md:flex-row items-center justify-between border-t border-border-subtle px-6 md:px-12 py-8 bg-canvas gap-4">
        <p className="footer-copy font-mono text-[12px] text-text-muted">© 2026 FORM Studio. Todos los derechos reservados.</p>
        <nav aria-label="Navegación de pie de página">
          <ul className="footer-links flex gap-8 list-none" role="list">
            <li><a href="#case-studies" className="font-mono text-[12px] font-bold tracking-widest uppercase text-text-muted hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-all duration-200">Trabajo</a></li>
            <li><a href="#capabilities" className="font-mono text-[12px] font-bold tracking-widest uppercase text-text-muted hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-all duration-200">Capacidades</a></li>
            <li><a href="#proof" className="font-mono text-[12px] font-bold tracking-widest uppercase text-text-muted hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-all duration-200">Resultados</a></li>
            <li><a href="#contact" className="font-mono text-[12px] font-bold tracking-widest uppercase text-text-muted hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-all duration-200">Contacto</a></li>
            <li><a href="#" aria-label="Política de privacidad (próximamente)" className="font-mono text-[12px] font-bold tracking-widest uppercase text-text-muted hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-all duration-200">Privacidad</a></li>
          </ul>
        </nav>
      </footer>
    </>
  );
}
