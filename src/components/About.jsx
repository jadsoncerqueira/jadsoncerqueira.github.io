import React from 'react';
import { COLLABORATION_FRONTS, SPECIALTIES } from '../data/portfolioData';

export default function About() {
  return (
    <section id="sobre" className="section section-subtle">
      <div className="container">
        <div className="about-split">
          <div className="about-sticky">
            <span className="section-label">01 / Sobre</span>
            <h2 className="section-title">
              Software pensado para durar em produção
            </h2>
            <p className="section-lead">
              Estudante de Engenharia de Software e Desenvolvedor Full Stack. Trabalho com foco em
              arquitetura clara, consultas rápidas em bases extensas e entrega contínua assistida
              por Inteligência Artificial.
            </p>
          </div>

          <div className="editorial-list">
            {SPECIALTIES.map((item) => (
              <article className="editorial-item" key={item.id}>
                <span className="editorial-index">{item.index}</span>
                <div>
                  <div className="editorial-domain">{item.domain}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="editorial-focus">{item.focus}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="collab-strip">
          <div className="collab-strip-head">
            <h3>Como posso contribuir</h3>
            <span>Para recrutadores, founders e parceiros técnicos</span>
          </div>

          <div className="collab-grid">
            {COLLABORATION_FRONTS.map((front) => (
              <div className="collab-col" key={front.id}>
                <h4>{front.title}</h4>
                <p>{front.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
