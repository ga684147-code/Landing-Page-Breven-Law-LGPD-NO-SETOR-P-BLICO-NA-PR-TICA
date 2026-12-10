import { ClipboardList, FileCheck2, Layers3 } from "lucide-react";

export function PlanCard() {
  return (
    <div className="folio">
      <div className="folio-top">
        <Layers3 size={19} aria-hidden /> Guia de adequação
        <span>LGPD</span>
      </div>
      <div className="folio-title">
        <span>Proteção de dados</span>
        <h3>Plano de<br />90 dias<span aria-hidden>.</span></h3>
      </div>
      <ul className="folio-track">
        <li><ClipboardList size={17} aria-hidden />Diagnosticar</li>
        <li><Layers3 size={17} aria-hidden />Priorizar</li>
        <li><FileCheck2 size={17} aria-hidden />Implementar</li>
      </ul>
      <div className="folio-index" aria-hidden><i /><i /><i /><span>90 DIAS</span></div>
    </div>
  );
}
