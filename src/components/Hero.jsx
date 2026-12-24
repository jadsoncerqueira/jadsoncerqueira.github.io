import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOSSIER_ROWS, PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">{PROFILE.kicker}</p>

          <h1 className="hero-title">{PROFILE.name}</h1>

          <p className="hero-headline">{PROFILE.headline}</p>
          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions">
            <a href="#projetos" className="btn btn-primary">
              Ver projetos
              <ArrowRight size={16} />
            </a>
            <a href="#contato" className="btn btn-secondary">
              Entrar em contato
            </a>
          </div>

          <div className="hero-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="text-link">
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <aside className="dossier" aria-label="Resumo técnico profissional">
          <div className="dossier-head">
            <span className="dossier-title">Perfil Técnico</span>
            <span className="dossier-loc">{PROFILE.location}</span>
          </div>
          <ul className="dossier-list">
            {DOSSIER_ROWS.map((row) => (
              <li className="dossier-row" key={row.label}>
                <span className="dossier-key">{row.label}</span>
                <span className="dossier-val">{row.value}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
