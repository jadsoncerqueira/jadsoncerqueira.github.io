import React, { useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { HERO_TABS, PROFILE } from '../data/portfolioData';
import DeployButton3D from './DeployButton3D';

export default function Hero({ theme = 'dark' }) {
  const [activeTabId, setActiveTabId] = useState('deploy3d');
  const currentTab = HERO_TABS.find((tab) => tab.id === activeTabId) || HERO_TABS[0];

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Jadson <span>Cerqueira</span>
          </h1>

          <p className="hero-role">
            <span className="hero-role-primary">{PROFILE.role}</span>
            <span className="hero-role-sub">
              {PROFILE.specialty} · {PROFILE.education}
            </span>
          </p>

          <p className="hero-description">{PROFILE.summary}</p>

          <div className="hero-actions">
            <a href="#projetos" className="btn btn-primary">
              Explorar Projetos
              <ArrowRight size={17} />
            </a>
            <a href="#contato" className="btn btn-secondary">
              Entrar em Contato
            </a>
          </div>

          <div className="hero-meta-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hero-social"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hero-social">
              <Mail size={17} />
              <span>{PROFILE.email}</span>
            </a>
            <span className="hero-social" aria-label="Localização">
              <MapPin size={16} />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>

        <aside className="spec-card" aria-label="Botão 3D interativo de Deploy e resumo técnico">
          <div className="spec-card-header">
            <div className="spec-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="spec-tabs" role="tablist" aria-label="Visões técnicas">
              <button
                type="button"
                role="tab"
                aria-selected={activeTabId === 'deploy3d'}
                className={`spec-tab${activeTabId === 'deploy3d' ? ' active' : ''}`}
                onClick={() => setActiveTabId('deploy3d')}
              >
                Deploy 3D
              </button>
              {HERO_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === activeTabId}
                  className={`spec-tab${tab.id === activeTabId ? ' active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeTabId === 'deploy3d' ? (
            <div role="tabpanel">
              <DeployButton3D theme={theme} />
            </div>
          ) : (
            <>
              <div className="spec-body" role="tabpanel">
                {currentTab.lines.map((line, index) => (
                  <div className="spec-line" key={line.key}>
                    <span className="spec-lineno">{String(index + 1).padStart(2, '0')}</span>
                    <span className="spec-key">{line.key}:</span>
                    <span className="spec-val">{line.value}</span>
                  </div>
                ))}
              </div>

              <div className="spec-metrics">
                {currentTab.metrics.map((metric) => (
                  <div className="spec-metric" key={metric.label}>
                    <div className="spec-metric-value">{metric.value}</div>
                    <div className="spec-metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
