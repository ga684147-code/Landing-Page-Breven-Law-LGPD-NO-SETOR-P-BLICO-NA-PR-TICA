import { ArrowUp, Check } from "lucide-react";
import { certificate, challengeBody, challengeEnd, challenges, challengeTitle, courseTitle, moduleBody, moduleTitle, offer, offerBody, offerTitle } from "./content";
import { Header, Hero, ModuleTrail, PurchaseLink, Reveal } from "./interactive";
import { PlanCard } from "./plan-card";
import { Practice } from "./practice";

const challengeIcons = ["lacunas", "implantacao", "evidencias", "riscos", "riscos", "lacunas"];

function checkoutUrl() {
  try {
    const url = new URL(process.env.COURSE_CHECKOUT_URL ?? "");
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export default function Page() {
  const checkout = checkoutUrl();

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <section id="desafio" className="section challenge" aria-labelledby="challenge-title">
          <div className="container">
            <Reveal className="challenge-intro">
              <p className="eyebrow"><span /> O desafio</p>
              <h2 id="challenge-title">{challengeTitle}</h2>
              {challengeBody.map(text => <p className="challenge-description" key={text}>{text}</p>)}
            </Reveal>
            <div className="challenge-layout">
              <div className="challenge-grid">
                {challenges.map((item, index) => (
                  <Reveal className="challenge-card" key={item.title} delay={index * 0.08}>
                    <div className="icon-tile"><img src={`/desafio/${challengeIcons[index]}.svg`} width="23" height="23" alt="" /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="challenge-plan" delay={0.08}><PlanCard /></Reveal>
            </div>
            <Reveal className="challenge-bottom">
              {challengeEnd.map(text => <p key={text}>{text}</p>)}
              <PurchaseLink icon={<>
                <img src="/desafio/seta.svg" width="9" height="9" alt="" />
                <img src="/desafio/seta-ponta.svg" width="9" height="9" alt="" />
              </>} />
            </Reveal>
          </div>
        </section>

        <section id="modulos" className="section modules" aria-labelledby="modules-title">
          <div className="container">
            <Reveal className="modules-intro">
              <div><p className="eyebrow"><span /> Conteúdo do curso</p><h2 id="modules-title">{moduleTitle[0]}: <em>{moduleTitle[1]}</em></h2></div>
              <div className="lgpd-stack">{moduleBody.map(text => <p key={text}>{text}</p>)}</div>
            </Reveal>
            <ModuleTrail footer={
              <div className="section-bottom">
                <PurchaseLink />
              </div>
            } />
          </div>
        </section>

        <Practice />

        <section id="inscricao" className="section offer" aria-labelledby="offer-title">
          <div className="container offer-grid">
            <Reveal className="offer-copy">
              <p className="eyebrow"><span /> {courseTitle}</p>
              <h2 id="offer-title">{offerTitle}</h2>
              {offerBody.map(text => <p key={text}>{text}</p>)}
            </Reveal>
            <Reveal className="offer-card" delay={0.08}>
              <h3>O que está incluído</h3>
              <ul>{offer.map(item => <li key={item}><Check size={17} strokeWidth={2.2} aria-hidden /><span>{item}</span></li>)}</ul>
              {checkout ? <PurchaseLink href={checkout} /> : <div className="checkout-pending"><button className="button" disabled type="button">Adquirir o curso</button><p>Link de inscrição ainda indisponível.</p></div>}
              <p className="certificate">{certificate}</p>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-row">
          <a className="brand" href="#inicio" aria-label="BrevenLaw — início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brevenlaw.png" width="330" height="82" alt="BrevenLaw" />
          </a>
          <p>{courseTitle}</p>
          <a className="text-link" href="#inicio">Voltar ao topo <ArrowUp size={16} aria-hidden /></a>
        </div>
      </footer>
    </>
  );
}
