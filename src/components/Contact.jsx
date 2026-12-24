import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contato" className="section">
      <div className="container contact-grid">
        <div>
          <span className="section-label">04 / Contato</span>
          <h2 className="section-title">Vamos conversar sobre seu próximo projeto</h2>
          <p className="section-lead">
            Aberto a oportunidades Full Stack, consultorias de arquitetura e parcerias técnicas
            envolvendo desenvolvimento web e automação com Inteligência Artificial.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
              <Mail size={16} />
              Enviar e-mail
            </a>
            <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'E-mail copiado' : 'Copiar e-mail'}
            </button>
          </div>
        </div>

        <div className="channel-list">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="channel-row"
          >
            <div className="channel-meta">
              <span className="channel-label">LinkedIn</span>
              <span className="channel-value">linkedin.com/in/jadsoncerqueira</span>
            </div>
            <ArrowUpRight size={18} className="channel-arrow" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="channel-row"
          >
            <div className="channel-meta">
              <span className="channel-label">GitHub</span>
              <span className="channel-value">github.com/jadsoncerqueira</span>
            </div>
            <ArrowUpRight size={18} className="channel-arrow" aria-hidden="true" />
          </a>

          <a href={`mailto:${PROFILE.email}`} className="channel-row">
            <div className="channel-meta">
              <span className="channel-label">E-mail direto</span>
              <span className="channel-value">{PROFILE.email}</span>
            </div>
            <ArrowUpRight size={18} className="channel-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
