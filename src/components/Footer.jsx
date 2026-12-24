import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="footer-copy">
            © {year} {PROFILE.name}. Todos os direitos reservados.
          </span>
        </div>

        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`}>E-mail</a>
          <a href="#inicio" className="btn-ghost" aria-label="Voltar ao topo">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
