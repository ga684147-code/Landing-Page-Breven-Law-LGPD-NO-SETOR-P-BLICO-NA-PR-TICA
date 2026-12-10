"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { courseTitle, heroBody, heroFormat, heroTitle, heroTopics, modules } from "./content";
import { ModuleCarousel, moduleIcons } from "./module-carousel";

const links = [
  { href: "#desafio", label: "O desafio" },
  { href: "#modulos", label: "Módulos" },
  { href: "#pratica", label: "Na prática" },
  { href: "#inscricao", label: "Inscrição" },
];

export function PurchaseLink({ href = "#inscricao", secondary = false, icon }: { href?: string; secondary?: boolean; icon?: ReactNode }) {
  return <a className={secondary ? "button button-outline" : "button"} href={href}>Adquirir o curso {icon ?? <ArrowUpRight size={17} aria-hidden />}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menu.current?.focus();
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="header" data-compact={compact}>
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="BrevenLaw — início" onClick={() => setOpen(false)}>
          {/* This local image is the original BrevenLaw wordmark. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brevenlaw.png" width="330" height="82" alt="BrevenLaw" />
        </a>
        <nav aria-label="Navegação principal" className="desktop-nav">
          {links.slice(0, 3).map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="#inscricao" onClick={() => setOpen(false)}>Adquirir o curso <ArrowUpRight size={15} aria-hidden /></a>
          <button ref={menu} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-principal" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
          </button>
        </div>
        <nav aria-label="Menu de seções" className="menu" id="menu-principal" hidden={!open}>
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowRight size={17} aria-hidden /></a>)}
        </nav>
      </div>
    </header>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ "--reveal": "1" }}
      viewport={{ once: true, amount: 0.18 }}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
      data-reveal=""
    >{children}</motion.div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="hero-stage" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero-art" aria-hidden>
          <div className="hero-underlay" />
          <div className="hero-accent hero-accent-yellow" />
          <div className="hero-photo" />
          <div className="hero-object" />
          <div className="hero-shade" />
          <div className="hero-pattern" />
          <div className="hero-accent hero-accent-violet" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> {courseTitle}</p>
            <h1 id="hero-title">
              <span>{heroTitle[0][0]} <em>{heroTitle[0][1]}</em></span>
              <span>{heroTitle[1][0]} <em>{heroTitle[1][1]}</em>?</span>
            </h1>
            {heroBody.map(text => {
              const [before, after] = text.split("LGPD");
              return <p className="hero-description" key={text}>{before}{after && <><strong>LGPD</strong>{after}</>}</p>;
            })}
            <div className="hero-actions">
              <PurchaseLink icon={<>
                <img src="/desafio/seta.svg" width="9" height="9" alt="" />
                <img src="/desafio/seta-ponta.svg" width="9" height="9" alt="" />
              </>} />
              <a className="text-link" href="#modulos">Ver os módulos <img src="/abertura/seta-modulos.svg" width="16" height="16" alt="" /></a>
            </div>
            <ul className="hero-format">{heroFormat.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
          <aside className="hero-note" aria-label="Aplicação prática do curso">
            <div className="hero-note-heading">
              <div className="hero-note-icon"><img src="/abertura/figma/livro.svg" width="32" height="32" alt="" /></div>
              <p><strong>Neste curso, você vai aprender a</strong></p>
            </div>
            <ul className="lgpd-goals">{heroTopics.map(text => <li key={text}>{text}</li>)}</ul>
          </aside>
        </div>
        <div className="hero-edge" aria-hidden />
        <a className="scroll-cue" href="#desafio">
          <span>Role para explorar</span>
          <span className="scroll-cue-icon"><img src="/abertura/figma/rolagem.svg" width="101" height="53" alt="" /></span>
        </a>
      </div>
    </section>
  );
}

export function ModuleTrail({ footer }: { footer: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const preferred = useRef<MediaQueryList | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start 88px", "end end"] });

  useEffect(() => {
    preferred.current = matchMedia("(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)");
  }, []);

  useMotionValueEvent(scrollYProgress, "change", value => {
    if (preferred.current?.matches) setActive(Math.max(0, Math.min(modules.length - 1, Math.round(value * (modules.length - 1)))));
  });

  function select(index: number) {
    setActive(index);
    const block = panel.current;
    if (!block || !preferred.current?.matches) return;
    const start = block.getBoundingClientRect().top + window.scrollY - 88;
    const span = block.offsetHeight - window.innerHeight + 88;
    window.scrollTo({ top: start + span * index / (modules.length - 1), behavior: "smooth" });
  }

  return (
    <>
      <div ref={panel} className="module-run">
        <div className="module-pinned">
          <ol className="module-list">
            {modules.map((module, index) => (
              <li key={module.title}>
                <button type="button" aria-pressed={active === index} aria-controls="module-visual" onClick={() => select(index)}>
                  <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{module.title}</span><ArrowRight size={17} aria-hidden />
                </button>
              </li>
            ))}
          </ol>
          <div className="module-visual" id="module-visual">
            {modules.map((module, index) => {
              const Icon = moduleIcons[index];
              const number = String(index + 1).padStart(2, "0");
              return (
                <div className="module-sheet" key={module.title} data-current={active === index} aria-hidden={active !== index}>
                  <div className="module-sheet-media">
                    <img src={`/modulos/${number}.webp`} alt="" decoding="async" />
                  </div>
                  <div className="module-sheet-copy">
                    <div className="module-sheet-top"><Icon size={18} aria-hidden /><span>Módulo {number}</span></div>
                    <div className="module-sheet-heading">
                      <span className="sheet-number" aria-hidden>{number}</span>
                      <h3>{module.title}</h3>
                    </div>
                    <p>{module.description}</p>
                    <ul>{module.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="module-desktop-footer">{footer}</div>
      <ModuleCarousel footer={footer} />
    </>
  );
}
