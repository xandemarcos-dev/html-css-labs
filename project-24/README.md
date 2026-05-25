# Lab 24 — Galeria Interativa · Transforms & Perspectiva 3D

> Galeria de fotografias com efeitos avançados de CSS: zoom no hover, perspectiva 3D e transformações encadeadas.

## O que foi praticado

**Transforms 3D:**
- `perspective` no container para criar profundidade
- `rotateX()`, `rotateY()`, `rotateZ()`
- `translateZ()` e `scale3d()` para efeito de aproximação
- `transform-style: preserve-3d` para manter contexto 3D

**Técnicas de performance:**
- `scale` no hover (sem `width`/`height`) — não gera reflow
- `will-change: transform` para otimização de compositing
- `overflow: hidden` no container para clip do zoom

**Galeria responsiva:**
- Grid com `auto-fill minmax()` para colunas adaptativas
- `aspect-ratio` para proporção consistente nos cards
- `object-fit: cover` para imagens sem distorção
- `aria-label` na galeria e `alt` descritivo em cada imagem

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Como visualizar

Abra o arquivo `index.html` no navegador e passe o mouse sobre os cards para ver os efeitos 3D.

---

> **Pós-graduação em Desenvolvimento Web — UTFPR Guarapuava**
