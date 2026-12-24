import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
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
      <div className="container">
        <div className="contact-box">
          <div>
            <span className="eyebrow">Contato</span>
            <h2>Vamos construir algo sólido juntos?</h2>
            <p>
              Se você é recrutador(a), founder ou busca um parceiro técnico para sistemas web,
              APIs de alta performance ou soluções com Inteligência Artificial, será um prazer
              conversar.
            </p>

            <div className="contact-cta-row">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={17} />
                Enviar E-mail
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'E-mail copiado!' : 'Copiar E-mail'}
              </button>
            </div>
          </div>

          <div className="contact-channels">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="channel-card"
            >
              <div className="channel-left">
                <div className="channel-icon" aria-hidden="true">
                  <Linkedin size={19} />
                </div>
                <div>
                  <div className="channel-label">LinkedIn</div>
                  <div className="channel-value">/in/jadsoncerqueira</div>
                </div>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="channel-card"
            >
              <div className="channel-left">
                <div className="channel-icon" aria-hidden="true">
                  <Github size={19} />
                </div>
                <div>
                  <div className="channel-label">GitHub</div>
                  <div className="channel-value">github.com/jadsoncerqueira</div>
                </div>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <a href={`mailto:${PROFILE.email}`} className="channel-card">
              <div className="channel-left">
                <div className="channel-icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="channel-label">E-mail direto</div>
                  <div className="channel-value">{PROFILE.email}</div>
                </div>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
