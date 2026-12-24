import React, { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import {
  PRIVATE_SYSTEMS,
  PROJECT_CATEGORIES,
  PROJECTS,
} from '../data/portfolioData';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const featuredProjects = filteredProjects.filter((project) => project.featured);
  const regularProjects = filteredProjects.filter((project) => !project.featured);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="projects-head">
          <div>
            <span className="section-label">02 / Projetos</span>
            <h2 className="section-title">Trabalhos públicos selecionados</h2>
            <p className="section-lead">
              Repositórios com participação direta, documentação atualizada e foco em desempenho,
              estrutura e clareza técnica.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filtrar projetos por categoria">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab${selectedCategory === category ? ' active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {featuredProjects.length > 0 && (
          <div className="featured-stack">
            {featuredProjects.map((project) => (
              <article className="featured-card" key={project.id}>
                <div>
                  <div className="project-meta">
                    <span className="project-num">{project.number}</span>
                    <span className="project-cat">{project.category}</span>
                    <span className="project-status">· {project.status}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech-line">{project.stack.join(' · ')}</div>

                  <div className="project-actions">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="action-link"
                      >
                        <span>Acessar aplicação</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`action-link${project.demoUrl ? ' action-link-muted' : ''}`}
                    >
                      <span>Repositório no GitHub</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="featured-specs" aria-label={`Destaques técnicos de ${project.title}`}>
                  {project.specs.map((spec) => (
                    <div className="spec-item" key={spec.label}>
                      <div className="spec-item-label">{spec.label}</div>
                      <div className="spec-item-value">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {regularProjects.length > 0 && (
          <div className="projects-grid">
            {regularProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-meta">
                  <span className="project-num">{project.number}</span>
                  <span className="project-cat">{project.category}</span>
                  <span className="project-status">· {project.status}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech-line">{project.stack.join(' · ')}</div>

                <div className="project-actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="action-link"
                    >
                      <span>Demo</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`action-link${project.demoUrl ? ' action-link-muted' : ''}`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="private-note">
          <div className="private-note-body">
            <div className="private-note-title">
              <Lock size={16} aria-hidden="true" />
              <span>Projetos privados em operação</span>
            </div>
            <p>
              Além dos repositórios públicos, mantenho sistemas privados voltados a ambientes
              corporativos e de saúde suplementar. Estudos de arquitetura podem ser apresentados em
              entrevistas ou conversas técnicas.
            </p>
            <div className="private-domains">{PRIVATE_SYSTEMS.join(' · ')}</div>
          </div>

          <a href="#contato" className="btn btn-secondary">
            Conversar sobre arquitetura
          </a>
        </div>
      </div>
    </section>
  );
}
