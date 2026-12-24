import React from 'react';
import { Activity, Building2, Cpu, Layers, Rocket, Sparkles } from 'lucide-react';
import { COLLABORATION_FRONTS, SPECIALTIES } from '../data/portfolioData';

const ICON_MAP = {
  activity: Activity,
  building: Building2,
  cpu: Cpu,
  layers: Layers,
  sparkles: Sparkles,
  rocket: Rocket,
};

export default function About() {
  return (
    <section id="sobre" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Sobre &amp; Especialidades</span>
          <h2 className="section-title">
            Engenharia orientada a impacto real em produção
          </h2>
          <p className="section-subtitle">
            Estudante de Engenharia de Software e Desenvolvedor Full Stack com experiência prática
            em sistemas críticos, modelagem de dados de alta volumetria e fluxos de engenharia
            potencializados por Inteligência Artificial.
          </p>
        </div>

        <div className="specialties-grid">
          {SPECIALTIES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Cpu;
            return (
              <article className="card" key={item.id}>
                <div className="card-icon-row">
                  <div className="card-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <span className="pill-tag">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="card-tags">
                  {item.highlights.map((highlight) => (
                    <span className="mini-chip" key={highlight}>
                      {highlight}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="collab-panel">
          <div className="collab-header">
            <div>
              <h3>Para recrutadores, founders e parcerias técnicas</h3>
              <p>
                Como posso contribuir diretamente em times de produto ou projetos sob demanda.
              </p>
            </div>
            <a href="#contato" className="btn btn-secondary">
              Iniciar uma conversa
            </a>
          </div>

          <div className="collab-grid">
            {COLLABORATION_FRONTS.map((front) => {
              const Icon = ICON_MAP[front.icon] || Layers;
              return (
                <div className="collab-item" key={front.id}>
                  <div className="collab-item-head">
                    <Icon size={18} aria-hidden="true" />
                    <h4>{front.title}</h4>
                  </div>
                  <p>{front.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
