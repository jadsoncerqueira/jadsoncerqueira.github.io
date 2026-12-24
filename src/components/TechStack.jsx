import React from 'react';
import { Code2, Cpu, Database, Layout, Server } from 'lucide-react';
import { STACK_GROUPS } from '../data/portfolioData';

const STACK_ICONS = {
  cpu: Cpu,
  code: Code2,
  layout: Layout,
  database: Database,
  server: Server,
};

export default function TechStack() {
  return (
    <section id="stack" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Stack &amp; Ferramentas</span>
          <h2 className="section-title">Tecnologias utilizadas no dia a dia</h2>
          <p className="section-subtitle">
            Ecossistema completo para cobrir desde a modelagem de dados e APIs robustas até
            interfaces responsivas, automações com IA e infraestrutura em containers.
          </p>
        </div>

        <div className="stack-grid">
          {STACK_GROUPS.map((group) => {
            const Icon = STACK_ICONS[group.icon] || Code2;
            return (
              <div className="stack-card" key={group.id}>
                <div className="stack-card-head">
                  <div className="stack-card-icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <h3>{group.title}</h3>
                </div>

                <div className="stack-list">
                  {group.items.map((tech) => (
                    <span className="stack-item" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
