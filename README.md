# Jadson Cerqueira | Portfólio Profissional

Portfólio pessoal publicado em [jadsoncerqueira.github.io](https://jadsoncerqueira.github.io/), reconstruído com **React 18** e **Vite** para apresentar meus projetos públicos, áreas de atuação e stack técnica.

## Destaques

- **Tecla Enter 3D interativa de Deploy:** componente interativo no Hero em formato de tecla `ENTER` mecânica (padrão ISO), com inclinação 3D seguindo o mouse, som mecânico sintetizado via Web Audio API, carregamento ao clicar, segurar ou pressionar a tecla `Enter` do teclado e explosão em mini teclas `ENTER` com física de colisão e empilhamento em Canvas.
- **Modo claro e escuro completo:** alternância entre tema escuro e claro com persistência em `localStorage`, adaptando toda a interface, os cards de código e a tecla 3D.
- **Vitrine de projetos com filtros:** projetos públicos filtráveis por categoria (`Todos`, `Full Stack`, `Frontend`, `Algoritmos`), além de destaque para sistemas privados em produção.
- **Contato rápido:** cópia de e-mail com um clique e links diretos para GitHub e LinkedIn.
- **Deploy automatizado:** pipeline em `.github/workflows/main.yml` com build em Node 20 e publicação automática na branch `gh-pages`.

## Tecnologias utilizadas

- React 18
- Vite 6
- Lucide React
- HTML5 Canvas & Web Audio API
- CSS3 com variáveis de tema (Dark/Light)
- GitHub Actions & GitHub Pages

## Como executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```
