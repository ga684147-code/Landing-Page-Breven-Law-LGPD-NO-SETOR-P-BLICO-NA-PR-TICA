import type { CSSProperties } from "react";
import { deliverables, practiceBody, practiceEnd, practiceTitle } from "./content";
import { PurchaseLink } from "./interactive";

const icons = ["diagnostico", "canais", "documento", "riscos", "documento", "canais", "plano"];

export function Practice() {
  return (
    <section id="pratica" className="practice" aria-labelledby="practice-title">
      <div className="container practice-content">
        <div className="practice-layout">
          <div className="practice-intro">
            <p className="eyebrow"><span /> Prática e entregáveis</p>
            <h2 id="practice-title">{practiceTitle[0]}. <em>{practiceTitle[1]}</em></h2>
            {practiceBody.map(text => <p className="practice-description" key={text}>{text}</p>)}
            <div className="practice-cta">
              <PurchaseLink icon={<img src="/pratica/seta.svg" width="17" height="17" alt="" />} />
            </div>
          </div>

          <ul className="practice-cards" aria-label="Entregáveis do curso">
            {deliverables.map((item, index) => (
              <li className="practice-card" key={item.title} style={{ "--card-index": index } as CSSProperties}>
                <span className="icon-tile">
                  <img src={`/pratica/${icons[index]}.svg`} width="32" height="32" alt="" />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
            <li className="practice-card practice-outcome lgpd-stack" style={{ "--card-index": deliverables.length } as CSSProperties}>
              {practiceEnd.map(text => <p key={text}>{text}</p>)}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
