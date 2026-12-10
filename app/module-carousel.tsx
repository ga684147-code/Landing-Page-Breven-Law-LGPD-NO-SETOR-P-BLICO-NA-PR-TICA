"use client";

import { ArrowLeft, ArrowRight, CalendarDays, Eye, FileCheck2, ScanSearch, ScrollText, ShieldAlert, ShieldCheck, UsersRound } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { modules } from "./content";

export const moduleIcons = [UsersRound, ShieldCheck, Eye, ScanSearch, ScrollText, FileCheck2, ShieldAlert, CalendarDays];

const stickyTop = 76;

function getStickyTop(panel: HTMLElement) {
  const inset = Number.parseFloat(getComputedStyle(panel).top);
  return Number.isFinite(inset) ? inset : stickyTop;
}

export function ModuleCarousel({ footer }: { footer: ReactNode }) {
  const run = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = run.current;
    const panel = pin.current;
    const clip = viewport.current;
    const track = trackRef.current;
    const footerPanel = footerRef.current;
    if (!section || !panel || !clip || !track || !footerPanel) return;

    const mobile = matchMedia("(max-width: 760px)");
    let travel = 0;
    let top = stickyTop;
    let frame = 0;

    const syncPosition = () => {
      frame = 0;
      if (section.dataset.pinned !== "true") return;
      const distance = Math.max(0, Math.min(travel, top - section.getBoundingClientRect().top));
      track.style.setProperty("--module-offset", `${-distance}px`);
      setActive(Math.round(distance / travel * (modules.length - 1)));
    };

    const onPageScroll = () => {
      if (!frame && section.dataset.pinned === "true") frame = requestAnimationFrame(syncPosition);
    };

    const measure = () => {
      travel = track.scrollWidth - clip.clientWidth;
      if (mobile.matches && travel > 0) {
        const panelHeight = panel.offsetHeight;
        section.style.setProperty("--module-panel-height", `${panelHeight}px`);
        section.style.setProperty("--module-core-height", `${panelHeight - footerPanel.offsetHeight}px`);
        section.style.setProperty("--module-run-height", `${panelHeight + travel}px`);
        section.dataset.pinned = "true";
        top = getStickyTop(panel);
        onPageScroll();
      } else {
        section.dataset.pinned = "false";
        section.style.removeProperty("--module-run-height");
        section.style.removeProperty("--module-panel-height");
        section.style.removeProperty("--module-core-height");
        track.style.removeProperty("--module-offset");
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onPageScroll, { passive: true });
    mobile.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      mobile.removeEventListener("change", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function syncActive() {
    const clip = viewport.current;
    if (!clip || run.current?.dataset.pinned === "true") return;
    const travel = clip.scrollWidth - clip.clientWidth;
    if (travel > 0) setActive(Math.round(clip.scrollLeft / travel * (modules.length - 1)));
  }

  function move(index: number) {
    const section = run.current;
    const panel = pin.current;
    const clip = viewport.current;
    const track = trackRef.current;
    if (!section || !panel || !clip || !track) return;
    const travel = track.scrollWidth - clip.clientWidth;
    const left = travel * index / (modules.length - 1);
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (section.dataset.pinned === "true") {
      const start = window.scrollY + section.getBoundingClientRect().top - getStickyTop(panel);
      window.scrollTo({ top: start + left, behavior });
    } else {
      clip.scrollTo({ left, behavior });
    }
  }

  return (
    <div className="module-mobile-run" ref={run}>
      <div className="module-mobile-pin" ref={pin} role="region" aria-label="Carrossel dos módulos do curso">
        <div className="module-mobile-viewport" ref={viewport} onScroll={syncActive}>
          <ol className="module-mobile-track" ref={trackRef}>
            {modules.map((module, index) => {
              const Icon = moduleIcons[index];
              const number = String(index + 1).padStart(2, "0");
              return (
                <li className="module-mobile-card" key={module.title}>
                  <div className="module-mobile-surface">
                    <div className="module-mobile-heading">
                      <div className="module-mobile-card-top">
                        <Icon size={24} strokeWidth={1.5} aria-hidden />
                        <span>Módulo {number}</span>
                        <span className="module-mobile-number" aria-hidden>{number}</span>
                      </div>
                      <img src={`/modulos/${number}.webp`} alt="" width={225} height={207} decoding="async" />
                    </div>
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                    <ul className="module-mobile-topics">{module.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="module-mobile-controls">
          <button type="button" aria-label="Módulo anterior" disabled={active === 0} onClick={() => move(active - 1)}><ArrowLeft size={19} aria-hidden /></button>
          <span aria-live="polite">Módulo {active + 1} de {modules.length}</span>
          <button type="button" aria-label="Próximo módulo" disabled={active === modules.length - 1} onClick={() => move(active + 1)}><ArrowRight size={19} aria-hidden /></button>
        </div>
        <div className="module-mobile-footer" ref={footerRef}>{footer}</div>
      </div>
    </div>
  );
}
