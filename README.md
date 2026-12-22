<p align="center">
  <img src="public/brand/logo-1.svg" alt="Ferrari Irrigation Inc." width="260" />
</p>

<h1 align="center">Ferrari Irrigation Inc.</h1>

<p align="center">
  Site institucional de uma empresa de irrigação em Cape Cod, Massachusetts.<br />
  O dono atende, inspeciona e executa o serviço. O site existe para transformar busca orgânica em ligação.
</p>

<p align="center">
  <a href="https://ferrari.escolats.com.br"><strong>ferrari.escolats.com.br</strong></a>
</p>

<p align="center">
  <img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-0f3a5f?style=flat-square&logo=astro&logoColor=white" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-3a84b4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="Site estático" src="https://img.shields.io/badge/output-estático-59a03e?style=flat-square" />
  <img alt="Hostinger" src="https://img.shields.io/badge/deploy-Hostinger-2f793c?style=flat-square&logo=hostinger&logoColor=white" />
  <img alt="WCAG 2.2 AA" src="https://img.shields.io/badge/WCAG-2.2_AA-124672?style=flat-square" />
</p>

---

## Visão geral

| | |
|---|---|
| **Cliente** | Ferrari Irrigation Inc. · Vinicios Ferrari Orlandelli |
| **Mercado** | Residencial, 11 cidades de Cape Cod, MA |
| **Idioma do site** | Inglês (EUA) |
| **Objetivo** | Ligação, mensagem ou pedido pelo formulário |
| **Stack** | Astro 7, Tailwind CSS 4, Poppins, Sharp |
| **Hospedagem** | Hostinger, Apache, PHP 8.1+ para o formulário |

## Páginas

| Rota | Arquivo | Indexada |
|---|---|:---:|
| `/` | `src/pages/index.astro` | ✅ |
| `/privacy-policy` | `src/pages/privacy-policy.astro` | ✅ |
| `/terms-of-use` | `src/pages/terms-of-use.astro` | ✅ |
| `/redirect` | `src/pages/redirect.astro` · cartão de visitas digital | ❌ |
| `/404` | `src/pages/404.astro` | ❌ |
| `/water-arc` | `src/pages/water-arc.astro` · hero alternativo para comparação | ❌ |

> Nenhuma URL mostra `.html` ou barra no final. O Astro gera `nome.html` (`build.format: 'file'`) e o `.htaccess` serve cada página em `/nome`, com 301 para qualquer endereço antigo.

## Seções da home

1. **Hero** com vídeo de fundo e o H1 aprovado
2. **Faixa** em loop com os diferenciais
3. **Serviços** em painéis que abrem no desktop e cards abertos no celular
4. **What is your lawn telling you?** · diagnóstico visual por sintoma
5. **Projetos** reais, tirados do Instagram do cliente
6. **A green lawn starts underground** · o aspersor por dentro do solo
7. **Avaliações** (aparece só quando houver avaliações reais)
8. **Sobre o dono** · 10+ anos em Cape Cod
9. **3 passos** com a água correndo pelo cano na rolagem
10. **Formulário** com telefone e e-mail
11. **Mapa** com as cidades atendidas

## Estrutura

```text
site/
├─ public/                 # vai direto para a raiz do servidor
│  ├─ .htaccess            # URLs limpas, HTTPS, cache, segurança, compressão
│  ├─ api/request.php      # recebe o formulário e envia por e-mail
│  ├─ clear-cache.php      # /clear-cache limpa o cache do navegador
│  ├─ brand/               # logos em SVG
│  ├─ media/hero.mp4       # vídeo do hero
│  ├─ robots.txt · humans.txt · llms.txt · site.webmanifest
│  ├─ favicon.svg · favicon.ico · apple-touch-icon.png · icon-*.png
│  └─ ferrari-irrigation.vcf
├─ src/
│  ├─ data/business.ts     # telefone, e-mail, cidades, serviços, redes
│  ├─ layouts/             # Base (SEO e schema) e Legal
│  ├─ components/          # Header, Footer, formulário, mapa, ícones
│  │  └─ home/             # uma seção da home por arquivo
│  ├─ pages/               # rotas
│  ├─ assets/              # fotos otimizadas no build
│  └─ styles/global.css    # cores, tipografia, botões
└─ astro.config.mjs
```

## Rodando local

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera a pasta dist/
npm run preview   # serve o build
```

No `localhost` o formulário não envia nada e avisa isso na tela. O envio funciona só no servidor com PHP.

## Deploy na Hostinger

1. `npm run build`
2. Envie **todo o conteúdo** de `dist/` para `public_html/`, incluindo o `.htaccess` (arquivo oculto)
3. Crie a caixa `website@ferrariirrigation.com` no painel, para o e-mail do formulário não ser recusado
4. Ative o SSL do domínio
5. Envie `https://ferrari.escolats.com.br/sitemap-index.xml` no Google Search Console

## Onde editar

| Quero mudar | Arquivo |
|---|---|
| Telefone, e-mail, horário, cidades, Instagram, Facebook | `src/data/business.ts` |
| Serviços e textos dos cards | `src/data/business.ts` |
| Avaliações do Google | `src/data/business.ts` · `reviews` |
| Cores, fontes e botões | `src/styles/global.css` |
| Título e descrição de cada página | atributos `title` e `description` do `<Base>` em `src/pages/` |
| Domínio | `astro.config.mjs` · `business.url` · `robots.txt` · `llms.txt` · `.vcf` |

## SEO e acessibilidade

- Schema `HomeAndConstructionBusiness` com serviços, cidades e horário
- Canonical, Open Graph e Twitter Card em todas as páginas
- Sitemap automático, sem as páginas `noindex`
- `llms.txt` com os fatos do negócio para buscas por IA
- Contraste mínimo 4.5:1, foco visível, link "Skip to content"
- Animações respeitam `prefers-reduced-motion`

## Formulário e anti-spam

O `public/api/request.php` envia o pedido para o e-mail do dono e bloqueia spam com:

- campo invisível (honeypot)
- tempo mínimo de 3 segundos na página
- envio aceito só a partir do próprio site
- descarte de mensagens com links
- limite de 5 pedidos por hora por IP

## Pendências

- [ ] Link da página do Facebook em `business.facebook`
- [ ] Link ou textos das avaliações do Google
- [ ] Fotos originais dos serviços em alta resolução
- [ ] Escolha final do hero e remoção de `/water-arc`
- [ ] Conteúdo das próximas páginas

## Regras de texto

Inglês dos EUA. Sem travessão, sem ponto e vírgula, sem texto genérico. Títulos e botões em *capitalize* via CSS. Nunca usar "licensed". "Insured" só com a apólice em mãos. As 11 cidades aparecem sempre juntas.

---

<p align="center">
  Desenvolvido por <a href="https://eusouts.com.br/"><strong>Eu Sou TS</strong></a>
</p>
