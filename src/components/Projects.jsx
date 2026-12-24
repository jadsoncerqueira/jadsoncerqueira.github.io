import React, { useState } from 'react';
import {
  Database,
  ExternalLink,
  Film,
  Flame,
  Github,
  Globe,
  Lock,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import {
  PRIVATE_SYSTEMS,
  PROJECT_CATEGORIES,
  PROJECTS,
} from '../data/portfolioData';

const PREVIEW_ICONS = {
  database: Database,
  web: Globe,
  qrcode: QrCode,
  catalog: Film,
  canvas: Flame,
  cipher: Lock,
};

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="projects-top">
          <div className="section-header">
            <span className="eyebrow">Portfólio Selecionado</span>
            <h2 className="section-title">Projetos públicos em destaque</h2>
            <p className="section-subtitle">
              Aplicações com código aberto, documentação atualizada e foco em performance,
              arquitetura limpa e experiência do usuário.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filtrar projetos por categoria">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn${selectedCategory === category ? ' active' : ''}`}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const PreviewIcon = PREVIEW_ICONS[project.previewType] || Globe;

            return (
              <article className="project-card" key={project.id}>
                <div className="project-visual">
                  <div className="project-visual-top">
                    <div className="project-visual-icon" aria-hidden="true">
                      <PreviewIcon size={20} />
                    </div>
                    <span className="pill-tag">{project.badge}</span>
                  </div>

                  <div className="project-visual-meta">
                    {project.previewMeta.map((meta) => (
                      <span className="visual-pill" key={meta}>
                        {meta}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                    <span className="project-deploy">{project.deployLabel}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span className="stack-badge" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Github size={16} />
                      <span>Código no GitHub</span>
                    </a>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link project-link-primary"
                      >
                        <ExternalLink size={16} />
                        <span>Acessar Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="private-banner">
          <div className="private-banner-content">
            <div className="private-banner-title">
              <ShieldCheck size={20} aria-hidden="true" />
              <span>Sistemas privados em produção</span>
            </div>
            <p>
              Além dos repositórios públicos acima, mantenho sistemas corporativos privados em
              operação nas áreas de saúde suplementar, finanças médicas e indústria. Estudos de
              arquitetura e decisões técnicas podem ser apresentados em entrevistas ou reuniões de
              parceria.
            </p>
            <div className="private-pills">
              {PRIVATE_SYSTEMS.map((item) => (
                <span className="mini-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <a href="#contato" className="btn btn-secondary">
            Solicitar apresentação técnica
          </a>
        </div>
      </div>
    </section>
  );
}
