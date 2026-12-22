<p align="center">
  <img src="brand/logo-2.svg" alt="Ferrari Irrigation Inc." width="240" />
</p>

<h1 align="center">Ferrari Irrigation Inc.</h1>

<p align="center">
  Site pronto para publicar na Hostinger.<br />
  Tudo o que está aqui vai direto para o <code>public_html</code>.
</p>

<p align="center">
  <a href="https://ferrari.escolats.com.br"><strong>ferrari.escolats.com.br</strong></a>
  &nbsp;·&nbsp;
  <a href="https://ferrari.escolats.com.br/redirect">cartão de visitas</a>
</p>

<p align="center">
  <img alt="Site estático" src="https://img.shields.io/badge/site-estático-59a03e?style=flat-square" />
  <img alt="Apache" src="https://img.shields.io/badge/servidor-Apache-124672?style=flat-square&logo=apache&logoColor=white" />
  <img alt="PHP 8.1+" src="https://img.shields.io/badge/formulário-PHP_8.1+-3a84b4?style=flat-square&logo=php&logoColor=white" />
  <img alt="Hostinger" src="https://img.shields.io/badge/deploy-Hostinger-2f793c?style=flat-square&logo=hostinger&logoColor=white" />
</p>

---

## Como publicar

**Pelo Git da Hostinger (recomendado)**

1. hPanel › **Avançado › Git**
2. Repositório `https://github.com/PedroAgostini/FERRARI-IRRIGATION.git`, branch `main`
3. Diretório de instalação vazio, para publicar direto em `public_html`
4. Ative o **Auto Deployment** e cole o webhook em *GitHub › Settings › Webhooks*

**Pelo Gerenciador de Arquivos ou FTP**

Envie todos os arquivos desta pasta para `public_html`, inclusive o `.htaccess`, que é um arquivo oculto.

**Depois da primeira publicação**

- [ ] Ativar o SSL do domínio
- [ ] Criar a caixa `website@ferrariirrigation.com`, que envia os pedidos do formulário
- [ ] Enviar `/sitemap-index.xml` no Google Search Console
- [ ] Abrir `/clear-cache` uma vez para limpar o cache do navegador

## Endereços

| URL | Arquivo | No Google |
|---|---|:---:|
| `/` | `index.html` | ✅ |
| `/privacy-policy` | `privacy-policy.html` | ✅ |
| `/terms-of-use` | `terms-of-use.html` | ✅ |
| `/redirect` | `redirect.html` · cartão de visitas | ❌ |
| qualquer endereço inexistente | `404.html` | ❌ |

Nenhuma URL mostra `.html`. O `.htaccess` serve `/nome` a partir de `nome.html` e redireciona com 301 qualquer endereço com `.html` ou barra no final. `/card`, `/links` e `/vcard` levam para `/redirect`.

## O que tem aqui

```text
public_html/
├─ .htaccess               URLs limpas, HTTPS, sem www, cache, segurança, compressão
├─ index.html              home
├─ privacy-policy.html     política de privacidade
├─ terms-of-use.html       termos de uso
├─ redirect.html           cartão de visitas digital
├─ 404.html                página não encontrada
├─ _astro/                 CSS, JS e imagens otimizadas (nome com hash, cache de 1 ano)
├─ api/request.php         recebe o formulário e envia por e-mail
├─ clear-cache.php         /clear-cache limpa o cache do navegador
├─ brand/                  logos em SVG
├─ media/hero.mp4          vídeo do hero
├─ ferrari-irrigation.vcf  contato para salvar no celular
├─ favicon.svg · favicon.ico · apple-touch-icon.png · icon-*.png
├─ site.webmanifest
├─ robots.txt · sitemap-index.xml · sitemap-0.xml
└─ humans.txt · llms.txt
```

## Formulário

O `api/request.php` envia cada pedido para `vinicios@ferrariirrigation.com` e barra spam com:

| Proteção | Como funciona |
|---|---|
| Honeypot | campo invisível que só robôs preenchem |
| Tempo mínimo | pedidos feitos em menos de 3 segundos são recusados |
| Mesmo site | só aceita envios vindos do próprio domínio |
| Links | mensagens com mais de um link são descartadas |
| Limite | até 5 pedidos por hora por IP |

## Segurança e cache

- HTTPS obrigatório e HSTS
- `nosniff`, `SAMEORIGIN`, `Referrer-Policy` e `Permissions-Policy`
- Arquivos ocultos, a pasta `.git` e este README bloqueados no servidor
- Páginas sempre buscam a versão nova. CSS e JS ficam em cache por um ano.

## Atualizar o site

Este repositório recebe só o build. O código-fonte (Astro 7 e Tailwind 4) fica com a agência.

```bash
npm run release   # gera o build e copia para esta pasta
git add -A
git commit -m "Atualiza o site"
git push          # com o Auto Deployment ativo, a Hostinger publica sozinha
```

---

<p align="center">
  Desenvolvido por <a href="https://eusouts.com.br/"><strong>Eu Sou TS</strong></a>
</p>
