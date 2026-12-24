import React from 'react';
import { STACK_MATRIX } from '../data/portfolioData';

export default function TechStack() {
  return (
    <section id="stack" className="section section-subtle">
      <div className="container">
        <span className="section-label">03 / Stack</span>
        <h2 className="section-title">Tecnologias e ferramentas</h2>
        <p className="section-lead">
          Conjunto principal utilizado no desenho, implementação e operação de sistemas web, APIs e
          fluxos com IA.
        </p>

        <div className="stack-matrix">
          {STACK_MATRIX.map((row) => (
            <div className="stack-row" key={row.id}>
              <div className="stack-category">{row.category}</div>
              <div className="stack-items">
                {row.items.map((item) => (
                  <span className="stack-token" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
