# Tour Virtual — UTFPR Guarapuava

Landing page multimídia sobre a cidade de **Guarapuava (PR)** e a **UTFPR Câmpus
Guarapuava**, desenvolvida como atividade da Pós-graduação em Desenvolvimento Web.

Funciona como um "cartão de visitas virtual": apresenta a cidade, a universidade
e o ecossistema de inovação **Vale do Genoma**, com vídeo, mapa e áudio-guia.

## ✨ Recursos

- Design moderno estilo Apple / Tesla / Notion, com *glassmorphism* leve
- Tema **claro/escuro** com preferência salva no navegador
- Layout **responsivo** (mobile-first)
- Vídeo (YouTube) e mapa (Google Maps) incorporados
- Trilha sonora com player nativo acessível
- Animações suaves, *lazy loading*, rolagem suave
- SEO, Open Graph, Twitter Card e favicon

## 🛠️ Tecnologias

- **HTML5** semântico — sem frameworks
- **CSS3** — variáveis, grid, `clamp()`, glassmorphism
- **JavaScript** puro — tema, animações de rolagem

## 📁 Estrutura do projeto

```
project-05/
├── index.html          Página principal
├── style.css           Estilos
├── script.js           Interatividade
├── README.md           Este arquivo
└── assets/
    ├── audio/          trilha-guarapuava.mp3   (a adicionar)
    ├── img/            og-image.jpg          (a adicionar)
    └── icons/          ícones SVG + favicon
```

## ▶️ Como executar

Basta abrir o arquivo `index.html` em um navegador moderno
(Chrome, Edge, Firefox ou Safari recentes).
Não é necessário servidor nem instalação.

## 📌 Arquivos a adicionar

Estes arquivos binários não acompanham o projeto e devem ser colocados
manualmente nas pastas indicadas (cada pasta tem um `LEIA-ME.txt` com detalhes):

| Arquivo                       | Pasta            | Uso                           |
|--------------------------------|------------------|-------------------------------|
| `trilha-guarapuava.mp3`        | `assets/audio/`  | Música de fundo da página     |
| `og-image.jpg` (1200×630 px)   | `assets/img/`    | Imagem de compartilhamento    |

## 🌐 Ao publicar online

Para SEO e compartilhamento corretos, troque o domínio de exemplo pelas
URLs reais nas tags `<link rel="canonical">` e `<meta property="og:url">`
do `index.html`.

## 👤 Autor

**Alexandre Bebici Couto Marcos**
Pós-graduação em Desenvolvimento Web — UTFPR Câmpus Guarapuava
